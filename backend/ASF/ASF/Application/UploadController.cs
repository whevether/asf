using System.Linq;
using ASF.Application.DTO;
using Microsoft.Extensions.Localization;
using ASF.Resources;
﻿using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using ASF.Domain.Services;
using ASF.Domain.Values;
using ASF.Internal.Results;
using ASF.Internal.Utils;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ASF.Application;

/// <summary>
/// </summary>
[Route("[controller]/[action]")]
public class UploadController : ControllerBase
{
  private static readonly Dictionary<string, string> AllowedTypes = new(StringComparer.OrdinalIgnoreCase)
  {
    [".jpg"] = "image/jpeg", [".jpeg"] = "image/jpeg", [".png"] = "image/png", [".gif"] = "image/gif",
    [".webp"] = "image/webp", [".heic"] = "image/heic", [".heif"] = "image/heif",
    [".mp4"] = "video/mp4", [".mov"] = "video/quicktime", [".m4v"] = "video/x-m4v",
    [".mp3"] = "audio/mpeg", [".m4a"] = "audio/mp4", [".aac"] = "audio/aac", [".wav"] = "audio/wav",
    [".apk"] = "application/vnd.android.package-archive", [".ipa"] = "application/octet-stream",
  };

  private readonly UploadService _uploadService;
  private readonly IStringLocalizer<SharedResource> _stringLocalizer;

  /// <summary>
  /// </summary>
  public UploadController(UploadService uploadService, IStringLocalizer<SharedResource> stringLocalizer)
  {
    _uploadService = uploadService;
    _stringLocalizer = stringLocalizer;
  }

  /// <summary>
  /// </summary>
  /// <param name="request">Multipart fields.</param>
  /// <param name="query">Optional query category.</param>
  /// <returns>Uploaded file URLs.</returns>
  [HttpPost]
  public async Task<ResultList<string>> Index([FromForm] UploadRequestDto request, [FromQuery] UploadQueryRequestDto query)
  {
    var type = string.IsNullOrWhiteSpace(query.Type) ? request.Type : query.Type;
    if (!Enum.TryParse<UploadType>(type, true, out var uploadType) || !Enum.IsDefined(uploadType))
      return ResultList<string>.ReFailure(_stringLocalizer["Val_InvalidValue"], 1006);
    var fileList = new List<string>();
    var files = request.Files.Concat(request.Images).ToList();
    if (files.Count == 0 || files.Count > 9)
      return ResultList<string>.ReFailure(_stringLocalizer["Val_InvalidValue"], 1006);
    // 注册流程上传头像时尚未登录：匿名只允许图片（≤10MB）；安装包仅后台管理员可传。
    // 白名单 + 大小上限 + 文件头校验 + 服务端决定 ContentType，防止上传 html/svg/js 到公开桶。
    var authenticated = User?.Identity?.IsAuthenticated == true;
    var isAdmin = authenticated && !User.IsMember();
    foreach (var formFile in files)
    {
      var ext = System.IO.Path.GetExtension(formFile.FileName ?? string.Empty).ToLowerInvariant();
      if (!AllowedTypes.TryGetValue(ext, out var contentType))
        return ResultList<string>.ReFailure(_stringLocalizer["Val_InvalidValue"], 20004);
      var isImage = contentType.StartsWith("image/");
      var isPackage = ext is ".apk" or ".ipa";
      if ((!authenticated && !isImage) || (isPackage && !isAdmin))
        return ResultList<string>.ReFailure(_stringLocalizer["Val_InvalidValue"], 403);
      var limitMb = isImage ? 10 : isPackage ? 500 : 200;
      if (formFile.Length <= 0 || formFile.Length > limitMb * 1024L * 1024L)
        return ResultList<string>.ReFailure(_stringLocalizer["uploadImageTooLarge"], 20002);
      if (!await MatchesSignature(formFile, ext))
        return ResultList<string>.ReFailure(_stringLocalizer["Val_InvalidValue"], 20004);
    }
    foreach (var formFile in files)
    {
      var ext = System.IO.Path.GetExtension(formFile.FileName).ToLowerInvariant();
      using var stream = formFile.OpenReadStream();
      var file = await _uploadService.UploadFile(uploadType.ToString(), ext,
        stream, AllowedTypes[ext], formFile.Length);
      if (file != null) fileList.Add(file);
    }
    return fileList.Count == 0
      ? ResultList<string>.ReFailure(_stringLocalizer["uploadFailed"], 20003)
      : ResultList<string>.ReSuccess(fileList);
  }

  /// <summary>按文件头校验真实类型，扩展名只是声明。</summary>
  private static async Task<bool> MatchesSignature(IFormFile file, string ext)
  {
    var head = new byte[16];
    int read;
    await using (var stream = file.OpenReadStream())
    {
      read = 0;
      while (read < head.Length)
      {
        var n = await stream.ReadAsync(head.AsMemory(read, head.Length - read));
        if (n == 0) break;
        read += n;
      }
    }
    bool At(int offset, params byte[] sig) => read >= offset + sig.Length && head.AsSpan(offset, sig.Length).SequenceEqual(sig);
    bool Ascii(int offset, string s) => At(offset, System.Text.Encoding.ASCII.GetBytes(s));
    var isoMedia = Ascii(4, "ftyp");
    return ext switch
    {
      ".jpg" or ".jpeg" => At(0, 0xFF, 0xD8, 0xFF),
      ".png" => At(0, 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A),
      ".gif" => Ascii(0, "GIF87a") || Ascii(0, "GIF89a"),
      ".webp" => Ascii(0, "RIFF") && Ascii(8, "WEBP"),
      ".wav" => Ascii(0, "RIFF") && Ascii(8, "WAVE"),
      ".heic" or ".heif" or ".mp4" or ".mov" or ".m4v" or ".m4a" => isoMedia
        || (ext == ".mov" && (Ascii(4, "moov") || Ascii(4, "wide") || Ascii(4, "mdat") || Ascii(4, "free"))),
      ".mp3" => Ascii(0, "ID3") || (read >= 2 && head[0] == 0xFF && (head[1] & 0xE0) == 0xE0),
      ".aac" => (read >= 2 && head[0] == 0xFF && (head[1] & 0xF6) == 0xF0) || Ascii(0, "ADIF"),
      ".apk" or ".ipa" => At(0, 0x50, 0x4B, 0x03, 0x04),
      _ => false,
    };
  }
}
