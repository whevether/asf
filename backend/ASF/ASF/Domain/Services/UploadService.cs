using ASF.Application.DtoMapper;
using AutoMapper;
using System.IO;
using System.Text.Json;
using System.Threading.Tasks;
using ASF.DependencyInjection;
using ASF.Internal;
using Microsoft.Extensions.Options;
using Minio;
using Minio.DataModel.Args;

namespace ASF.Domain.Services;

/// <summary>
///   上传服务
/// </summary>
public class UploadService
{
  private readonly IMapper _mapper;
  private readonly IMinioClient _client;
  private readonly IIdGenerator _idGenerator;
  private readonly MinioOp _minio;

  /// <summary>
  /// </summary>
  public UploadService(IMinioClient client, IIdGenerator idGenerator, IOptions<MinioOp> minio, IMapper mapper)
  {
    _mapper = mapper;
    _client = client;
    _minio = minio?.Value;
    _idGenerator = idGenerator;
  }

  /// <summary>
  /// </summary>
  /// <param name="preFix"></param>
  /// <param name="fileName"></param>
  /// <param name="st"></param>
  /// <param name="fileType"></param>
  /// <param name="fileLength"></param>
  /// <returns></returns>
  public async Task<string> UploadFile(string preFix, string fileName, Stream st, string fileType, long fileLength)
  {
    await CreateBucket(preFix);
    // 文件名只用服务端生成的 Id + 扩展名，不拼接客户端原始文件名（防路径/特殊字符注入）。
    var ext = Path.GetExtension(fileName?.Trim() ?? string.Empty).ToLowerInvariant();
    var newFileName = $"{_idGenerator.GenId()}{preFix}{ext}";
    var args = new PutObjectArgs()
      .WithBucket(preFix)
      .WithObject(newFileName)
      .WithStreamData(st)
      .WithObjectSize(fileLength)
      .WithContentType(fileType);
    await _client.PutObjectAsync(args);
    return await Task.FromResult($"{_minio.Endpoint}{_minio.MinioUrl}/{preFix}/{newFileName}");
  }

  /// <summary>
  ///   创建桶
  /// </summary>
  /// <param name="bucketName"></param>
  private async Task CreateBucket(string bucketName)
  {
    var existBucket = new BucketExistsArgs();
    existBucket.WithBucket(bucketName);
    var found = await _client.BucketExistsAsync(existBucket);
    if (!found)
    {
      var bucket = new MakeBucketArgs()
        .WithBucket(bucketName)
        .WithLocation("us-east-1");

      await _client.MakeBucketAsync(bucket);
      var policyJson = JsonSerializer.Serialize(BucketPolicyDtoMapper.ForBucket(_mapper, bucketName));
      var policy = new SetPolicyArgs()
        .WithBucket(bucketName)
        .WithPolicy(policyJson);
      await _client.SetPolicyAsync(policy);
    }
  }
}
