using Microsoft.AspNetCore.Mvc;

namespace ASF.Application.DTO;

/// <summary>版本更新查询参数。</summary>
public class AppSettingRequestDto
{
  /// <summary>当前客户端版本。</summary>
  [FromQuery(Name = "versionNo")]
  public string VersionNo { get; set; }

  /// <summary>客户端操作系统。</summary>
  [FromQuery(Name = "osType")]
  public int? OsType { get; set; }

  /// <summary>指定应用设置记录。</summary>
  [FromRoute(Name = "id")]
  public long? Id { get; set; }
}
