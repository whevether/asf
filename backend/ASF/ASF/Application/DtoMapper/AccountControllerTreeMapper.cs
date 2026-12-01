using ASF.Application.DtoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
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
public sealed class AccountControllerTreeMapper : Profile
{
  /// <summary>Tree node and recursively calculated children.</summary>
  public sealed record AccountControllerTreeSource(PermissionMenuInfoResponseDto item, IEnumerable<PermissionMenuTreeItem<PermissionMenuInfoResponseDto>> children);
  /// <summary>Registers tree node mapping.</summary>
  public AccountControllerTreeMapper()
  {
    CreateMap<AccountControllerTreeSource, PermissionMenuTreeItem<PermissionMenuInfoResponseDto>>(MemberList.None)
      .ForMember(d => d.Id, o => o.MapFrom((source, destination) => { var item = source.item; return item.Id; }))
      .ForMember(d => d.Name, o => o.MapFrom((source, destination) => { var item = source.item; return item.Name; }))
      .ForMember(d => d.Code, o => o.MapFrom((source, destination) => { var item = source.item; return item.Code; }))
      .ForMember(d => d.ParentId, o => o.MapFrom((source, destination) => { var item = source.item; return item.ParentId; }))
      .ForMember(d => d.Type, o => o.MapFrom((source, destination) => { var item = source.item; return item.Type; }))
      .ForMember(d => d.IsSystem, o => o.MapFrom((source, destination) => { var item = source.item; return item.IsSystem; }))
      .ForMember(d => d.Description, o => o.MapFrom((source, destination) => { var item = source.item; return item.Description; }))
      .ForMember(d => d.Sort, o => o.MapFrom((source, destination) => { var item = source.item; return item.Sort; }))
      .ForMember(d => d.Enable, o => o.MapFrom((source, destination) => { var item = source.item; return item.Enable; }))
      .ForMember(d => d.CreateTime, o => o.MapFrom((source, destination) => { var item = source.item; return item.CreateTime; }))
      .ForMember(d => d.Title, o => o.MapFrom((source, destination) => { var item = source.item; return item.Title; }))
      .ForMember(d => d.Subtitle, o => o.MapFrom((source, destination) => { var item = source.item; return item.Subtitle; }))
      .ForMember(d => d.Icon, o => o.MapFrom((source, destination) => { var item = source.item; return item.Icon; }))
      .ForMember(d => d.MenuHidden, o => o.MapFrom((source, destination) => { var item = source.item; return item.MenuHidden; }))
      .ForMember(d => d.MenuUrl, o => o.MapFrom((source, destination) => { var item = source.item; return item.MenuUrl; }))
      .ForMember(d => d.MenuRedirect, o => o.MapFrom((source, destination) => { var item = source.item; return item.MenuRedirect; }))
      .ForMember(d => d.ExternalLink, o => o.MapFrom((source, destination) => { var item = source.item; return item.ExternalLink; }))
      .ForMember(d => d.PermissionDescription, o => o.MapFrom((source, destination) => { var item = source.item; return item.PermissionDescription; }))
      .ForMember(d => d.Translate, o => o.MapFrom((source, destination) => { var item = source.item; return item.Translate; }))
      .ForMember(d => d.Children, o => o.MapFrom((source, destination) => { var item = source.item; return source.children; }));
  }
}
