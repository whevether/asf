using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ASF.Application.DTO;
using ASF.Application.DTO.Department;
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


namespace ASF.Application.DtoMapper;

/// <summary>Maps tree nodes while preserving the existing response fields.</summary>
public sealed class DepartmentControllerTreeMapper : Profile
{
  /// <summary>Tree node and recursively calculated children.</summary>
  public sealed record DepartmentControllerTreeSource(DepartmentResponseDto item, IEnumerable<DepartmentResponseDto> children);
  /// <summary>Registers tree node mapping.</summary>
  public DepartmentControllerTreeMapper()
  {
    CreateMap<DepartmentControllerTreeSource, DepartmentResponseDto>(MemberList.None)
      .ForMember(d => d.Key, o => o.MapFrom((source, destination) => { var item = source.item; return item.Id; }))
      .ForMember(d => d.Id, o => o.MapFrom((source, destination) => { var item = source.item; return item.Id; }))
      .ForMember(d => d.Value, o => o.MapFrom((source, destination) => { var item = source.item; return item.Id; }))
      .ForMember(d => d.Label, o => o.MapFrom((source, destination) => { var item = source.item; return item.Name; }))
      .ForMember(d => d.Enable, o => o.MapFrom((source, destination) => { var item = source.item; return item.Enable; }))
      .ForMember(d => d.TenancyId, o => o.MapFrom((source, destination) => { var item = source.item; return item.TenancyId; }))
      .ForMember(d => d.Name, o => o.MapFrom((source, destination) => { var item = source.item; return item.Name; }))
      .ForMember(d => d.CreateTime, o => o.MapFrom((source, destination) => { var item = source.item; return item.CreateTime; }))
      .ForMember(d => d.Children, o => o.MapFrom((source, destination) => { var item = source.item; return source.children; }));
  }
}
