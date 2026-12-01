using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ASF.Application.DTO;
using ASF.Domain;
using ASF.Domain.Entities;
using ASF.Domain.Services;
using ASF.Domain.Values;
using ASF.Internal.Results;
using ASF.Internal.Utils;
using Microsoft.Extensions.Localization;
using ASF.Resources;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace ASF.Application.DtoMapper;

/// <summary>Maps tree nodes while preserving the existing response fields.</summary>
public sealed class PermissionControllerTreeMapper : Profile
{
  /// <summary>Tree node and recursively calculated children.</summary>
  public sealed record PermissionControllerTreeSource(PermissionResponseDto item, IEnumerable<PermissionResponseDto> children);
  /// <summary>Registers tree node mapping.</summary>
  public PermissionControllerTreeMapper()
  {
    CreateMap<PermissionControllerTreeSource, PermissionResponseDto>(MemberList.None)
      .ForMember(d => d.Key, o => o.MapFrom((source, destination) => { var item = source.item; return item.Id; }))
      .ForMember(d => d.Id, o => o.MapFrom((source, destination) => { var item = source.item; return item.Id; }))
      .ForMember(d => d.Value, o => o.MapFrom((source, destination) => { var item = source.item; return item.Id; }))
      .ForMember(d => d.Label, o => o.MapFrom((source, destination) => { var item = source.item; return item.Name; }))
      .ForMember(d => d.Name, o => o.MapFrom((source, destination) => { var item = source.item; return item.Name; }))
      .ForMember(d => d.TenancyId, o => o.MapFrom((source, destination) => { var item = source.item; return item.TenancyId; }))
      .ForMember(d => d.Code, o => o.MapFrom((source, destination) => { var item = source.item; return item.Code; }))
      .ForMember(d => d.ParentId, o => o.MapFrom((source, destination) => { var item = source.item; return item.ParentId; }))
      .ForMember(d => d.Type, o => o.MapFrom((source, destination) => { var item = source.item; return item.Type; }))
      .ForMember(d => d.IsSystem, o => o.MapFrom((source, destination) => { var item = source.item; return item.IsSystem; }))
      .ForMember(d => d.Description, o => o.MapFrom((source, destination) => { var item = source.item; return item.Description; }))
      .ForMember(d => d.Sort, o => o.MapFrom((source, destination) => { var item = source.item; return item.Sort; }))
      .ForMember(d => d.Enable, o => o.MapFrom((source, destination) => { var item = source.item; return item.Enable; }))
      .ForMember(d => d.CreateTime, o => o.MapFrom((source, destination) => { var item = source.item; return item.CreateTime; }))
      .ForMember(d => d.Children, o => o.MapFrom((source, destination) => { var item = source.item; return source.children; }));
  }
}
