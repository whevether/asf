using ASF.Application.DTO;
using ASF.Domain.Entities;
using AutoMapper;

namespace ASF.Application.DtoMapper;

/// <summary>Entity mappings for related administration objects.</summary>
public class RelatedObjectMapper : Profile
{
  /// <summary>Registers response mappings and preserves identifier types.</summary>
  public RelatedObjectMapper()
  {
    CreateMap<Role, AccountRoleDetailResponseDto>()
      .ForMember(dto => dto.Key, option => option.MapFrom(value => value.Id));
    CreateMap<Role, AccountRoleSummaryResponseDto>()
      .ForMember(dto => dto.Key, option => option.MapFrom(ss => ss.Id.ToString()))
      .ForMember(dto => dto.Id, option => option.MapFrom(ss => ss.Id.ToString()))
      .ForMember(dto => dto.TenancyId, option => option.MapFrom(ss => ss.TenancyId.HasValue ? ss.TenancyId.Value.ToString() : string.Empty))
      .ForMember(dto => dto.CreateId, option => option.MapFrom(ss => ss.CreateId.ToString()));
    CreateMap<Department, AccountDepartmentResponseDto>()
      .ForMember(dto => dto.Id, option => option.MapFrom(o => o.Id.ToString()))
      .ForMember(dto => dto.Pid, option => option.MapFrom(o => o.Pid.ToString()))
      .ForMember(dto => dto.TenancyId, option => option.MapFrom(o => o.TenancyId.HasValue ? o.TenancyId.Value.ToString() : string.Empty));
    CreateMap<Post, AccountPostResponseDto>()
      .ForMember(dto => dto.Key, option => option.MapFrom(a => a.Id.ToString()))
      .ForMember(dto => dto.Id, option => option.MapFrom(a => a.Id.ToString()))
      .ForMember(dto => dto.TenancyId, option => option.MapFrom(a => a.TenancyId.HasValue ? a.TenancyId.Value.ToString() : string.Empty))
      .ForMember(dto => dto.CreateId, option => option.MapFrom(a => a.CreateId.HasValue ? a.CreateId.Value.ToString() : string.Empty));
    CreateMap<Tenancy, AccountTenancyResponseDto>()
      .ForMember(dto => dto.Id, option => option.MapFrom(o => o.Id.ToString()))
      .ForMember(dto => dto.CreateId, option => option.MapFrom(o => o.CreateId.HasValue ? o.CreateId.Value.ToString() : string.Empty));
    CreateMap<Role, DepartmentRoleResponseDto>()
      .ForMember(dto => dto.Id, option => option.MapFrom(a => a.Id.ToString()))
      .ForMember(dto => dto.CreateId, option => option.MapFrom(a => a.CreateId.ToString()));
    CreateMap<Account, RelatedAccountResponseDto>()
      .ForMember(dto => dto.Id, option => option.MapFrom(a => a.Id.ToString()))
      .ForMember(dto => dto.CreateId, option => option.MapFrom(a => a.CreateId.HasValue ? a.CreateId.Value.ToString() : string.Empty));
    CreateMap<Department, RoleDepartmentResponseDto>();
    CreateMap<Permission, PermissionSummaryResponseDto>()
      .ForMember(dto => dto.Key, option => option.MapFrom(o => o.Id.ToString()))
      .ForMember(dto => dto.Id, option => option.MapFrom(o => o.Id.ToString()))
      .ForMember(dto => dto.ParentId, option => option.MapFrom(o => o.ParentId.HasValue ? o.ParentId.Value.ToString() : string.Empty))
      .ForMember(dto => dto.TenancyId, option => option.MapFrom(o => o.TenancyId.HasValue ? o.TenancyId.Value.ToString() : string.Empty));
    CreateMap<Role, AccountRoleResponseDto>().As<AccountRoleSummaryResponseDto>();
  }
}
