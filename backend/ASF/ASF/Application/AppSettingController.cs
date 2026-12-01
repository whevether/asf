using System.Threading.Tasks;
using ASF.Application.DTO;
using ASF.Domain.Services;
using ASF.Internal.Results;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ASF.Application;

/// <summary>
///  app设置
/// </summary>
[Authorize]
[Route("[controller]/[action]")]
public class AppSettingController : ControllerBase
{
  private readonly IMapper _mapper;
  private readonly AppSettingService _appSettingService;

  /// <summary>
  ///   app设置
  /// </summary>
  public AppSettingController(AppSettingService appSettingService, IMapper mapper)
  {
    _appSettingService = appSettingService;
    _mapper = mapper;
  }

  /// <summary>
  ///   获取app设置
  /// </summary>
  [AllowAnonymous]
  [HttpGet("{id?}")]
  public async Task<Result<AppSettingResponseDto>> GetAppSetting([FromQuery] AppSettingRequestDto request)
  {
    var result = await _appSettingService.GetAppSetting(request.VersionNo, request.OsType, request.Id);
    if (!result.Success)
      return Result<AppSettingResponseDto>.ReFailure(result.Message, result.Status);
    return Result<AppSettingResponseDto>.ReSuccess(_mapper.Map<AppSettingResponseDto>(result.Data));
  }
}