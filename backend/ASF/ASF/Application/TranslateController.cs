using ASF.Application.DtoMapper;
using ASF.Application.DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ASF.Application.DTO.Translate;
using ASF.Domain;
using ASF.Domain.Entities;
using ASF.Domain.Services;
using ASF.Internal.Results;
using ASF.Internal.Utils;
using Microsoft.Extensions.Localization;
using ASF.Resources;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ASF.Application;

/// <summary>
///   多语言控制器
/// </summary>
[Authorize]
[Route("[controller]/[action]")]
public class TranslateController : ControllerBase
{
  private readonly IMapper _mapper;
  private readonly IStringLocalizer<SharedResource> _stringLocalizer;
  private readonly TranslateService _translateService;

  /// <summary>
  ///   多语言控制器
  /// </summary>
  public TranslateController(TranslateService translateService, IMapper mapper, IStringLocalizer<SharedResource> stringLocalizer)
  {
    _translateService = translateService;
    _mapper = mapper;
    _stringLocalizer = stringLocalizer;
  }

  /// <summary>总租户（Id=1）的超级管理员可跨租户操作，返回 null；其余返回当前租户。</summary>
  private long? ResolveTenancy()
  {
    var current = Convert.ToInt64(HttpContext.User.TenancyId());
    return HttpContext.User.IsSuperRole() && current == 1 ? null : current;
  }

  /// <summary>
  ///   获取多语言分页
  /// </summary>
  /// <param name="dto"></param>
  /// <returns></returns>
  [HttpGet]
  public async Task<ResultPagedList<TranslateResponseDto>> GetList([FromQuery] TranslateListRequestDto dto)
  {
    var tenancyId = ResolveTenancy();
    var (list, total) = await _translateService
      .GetList(dto.PageNo, dto.PageSize, dto.Name, tenancyId);
    return ResultPagedList<TranslateResponseDto>.ReSuccess(_mapper.Map<List<TranslateResponseDto>>(list),
      total);
  }

  /// <summary>
  ///   获取多语言列表
  /// </summary>
  /// <returns></returns>
  [HttpGet]
  [AllowAnonymous]
  public async Task<Result<TranslationCatalogResponseDto>> GetLists([FromQuery] TranslateGetListsRequestDto request)
  {
    var data = await _translateService.GetList(request.Keyword, request.IsAdmin);
    if (!data.Success)
      return Result<TranslationCatalogResponseDto>.ReFailure(data.Message, data.Status);
    var entries = _mapper.Map<List<TranslateResponseDto>>(data.Data);
    return Result<TranslationCatalogResponseDto>.ReSuccess(
      TranslationCatalogDtoMapper.Map(_mapper, entries, request.IsAdmin, request.IsList));
  }

  /// <summary>
  ///   获取多语言详情
  /// </summary>
  /// <returns></returns>
  [HttpGet]
  public async Task<Result<TranslateResponseDto>> Details([FromQuery] TranslateDetailsRequestDto request)
  {
    var tenancyId = ResolveTenancy();
    var data = await _translateService.Get(request.Id, tenancyId);
    if (!data.Success)
      return Result<TranslateResponseDto>.ReFailure(data.Message, data.Status);
    return Result<TranslateResponseDto>.ReSuccess(_mapper.Map<TranslateResponseDto>(data.Data));
  }

  /// <summary>
  ///   创建多语言
  /// </summary>
  /// <param name="dto"></param>
  /// <returns></returns>
  [HttpPost]
  public async Task<Result> Create([FromBody] TranslateCreateRequestDto dto)
  {
    if (!HttpContext.User.IsSuperRole())
      return Result.ReFailure(_stringLocalizer["onlySuperAdmin"], 3100);
    // 只有超级管理员才能选择租户创建
    long tenancyId;
    if (ResolveTenancy() is { } own) tenancyId = own;
    else if (!long.TryParse(dto.TenancyId, out tenancyId))
      return Result.ReFailure(_stringLocalizer["Val_InvalidValue", "TenancyId"], 1006);
    var translate = _mapper.Map<Translate>(dto);
    translate.TenancyId = tenancyId;
    translate.AddUser = HttpContext.User.Name();
    return await _translateService.Create(translate);
  }

  /// <summary>
  ///   修改多语言
  /// </summary>
  /// <param name="dto"></param>
  /// <returns></returns>
  [HttpPut]
  public async Task<Result> Modify([FromBody] TranslateModifyRequestDto dto)
  {
    if (!HttpContext.User.IsSuperRole())
      return Result.ReFailure(_stringLocalizer["onlySuperAdmin"], 3100);
    var server = _translateService;
    var tenancyId = ResolveTenancy();
    var result = await server.Get(long.Parse(dto.Id), tenancyId);
    if (!result.Success)
      return Result.ReFailure(result.Message, result.Status);
    // 除总超级管理员之外其他不允许操作其他租户信息
    if (tenancyId != null && result.Data.TenancyId != tenancyId)
      return Result.ReFailure(ResultCodes.TenancyMatchExist);
    result.Data.AddUser = HttpContext.User.Name();
    return await _translateService.Modify(_mapper.Map(dto, result.Data));
  }

  /// <summary>
  ///   删除多语言
  /// </summary>
  /// <returns></returns>
  [HttpPost("{id}")]
  public async Task<Result> Delete([FromRoute] TranslateDeleteRequestDto request)
  {
    if (!HttpContext.User.IsSuperRole())
      return Result.ReFailure(_stringLocalizer["onlySuperAdmin"], 3100);
    var server = _translateService;
    var tenancyId = ResolveTenancy();
    var result = await server.Get(request.Id, tenancyId);
    if (!result.Success)
      return Result.ReFailure(result.Message, result.Status);
    // 除总超级管理员之外其他不允许操作其他租户信息
    if (tenancyId != null && result.Data.TenancyId != tenancyId)
      return Result.ReFailure(ResultCodes.TenancyMatchExist);
    return await server.Delete(result.Data);
  }
}