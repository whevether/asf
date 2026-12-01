using System.Linq;
using System.Threading.Tasks;
using ASF.Domain.Entities;
using ASF.Infrastructure.Repositories;
using ASF.Internal.Results;
using ASF.Internal.Security;

namespace ASF.Domain.Services;

/// <summary>查询应用版本更新。</summary>
public class AppSettingService
{
  private readonly IAppSettingRepository _settings;

  /// <summary>初始化应用设置查询服务。</summary>
  public AppSettingService(IAppSettingRepository settings)
  {
    _settings = settings;
  }

  /// <summary>查找平台可用的最新版本，或按记录 ID 查询。</summary>
  public async Task<Result<AsfAppSetting>> GetAppSetting(string versionNo, int? osType, long? id)
  {
    if (!string.IsNullOrEmpty(versionNo) && osType.HasValue)
    {
      var current = versionNo.ParseVersion();
      var candidates = await _settings.GetEntities(setting => setting.OsType == osType && setting.UpdateStatus == 1);
      var latest = candidates?.Where(setting => setting.VersionNo.ParseVersion() > current)
        .OrderByDescending(setting => setting.VersionNo.ParseVersion()).FirstOrDefault();
      return Result<AsfAppSetting>.ReSuccess(latest);
    }

    if (!id.HasValue)
      return Result<AsfAppSetting>.ReSuccess(null);
    var setting = await _settings.GetEntity(item => item.Id == id);
    return setting == null
      ? Result<AsfAppSetting>.ReFailure("没有找到数据", 1008)
      : Result<AsfAppSetting>.ReSuccess(setting);
  }
}
