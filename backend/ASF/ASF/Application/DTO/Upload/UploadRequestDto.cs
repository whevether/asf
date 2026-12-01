using System.Collections.Generic;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ASF.Application.DTO;
/// <summary>Multipart upload fields; file and img retain their existing wire names.</summary>
public class UploadRequestDto
{
  /// <summary>Upload category, when supplied in the form.</summary>
  public string Type { get; set; }

  /// <summary>Ordinary files.</summary>
  [FromForm(Name = "file")]
  public List<IFormFile> Files { get; set; } = new();

  /// <summary>Images subject to the image size limit.</summary>
  [FromForm(Name = "img")]
  public List<IFormFile> Images { get; set; } = new();
}

/// <summary>The query category takes precedence over the form category.</summary>
public class UploadQueryRequestDto
{
  /// <summary>Upload category.</summary>
  public string Type { get; set; }
}
