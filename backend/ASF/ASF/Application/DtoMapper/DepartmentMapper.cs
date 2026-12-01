using ASF.Application.DTO.Department;
using ASF.Domain.Entities;
using AutoMapper;

namespace ASF.Application.DtoMapper;

/// <summary>
///   部门映射
/// </summary>
public class DepartmentMapper : Profile
{
	/// <summary>
	///   部门映射
	/// </summary>
	public DepartmentMapper()
  {
    //创建
    CreateMap<DepartmentCreateRequestDto, Department>();
    //修改
    CreateMap<DepartmentModifyRequestDto, Department>();
    //响应
    CreateMap<Department, DepartmentResponseDto>()
      .ForMember(f => f.Key, s => s.MapFrom(o => o.Id))
      .ForMember(f => f.Roles, s => { s.AllowNull(); s.MapFrom(o => o.Role.Count != 0 ? o.Role : null); })
      .ForMember(f => f.Accounts, s => { s.AllowNull(); s.MapFrom(o => o.Accounts.Count != 0 ? o.Accounts : null); });
  }
}
