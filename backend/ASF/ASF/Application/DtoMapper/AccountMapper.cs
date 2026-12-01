using ASF.Application.DTO;
using ASF.Domain.Entities;
using ASF.Domain.Values;
using AutoMapper;

namespace ASF.Application.DtoMapper;

/// <summary>
///   账户映射
/// </summary>
public class AccountMapper : Profile
{
    /// <summary>
    ///   账户映射
    /// </summary>
    public AccountMapper()
  {
    // 账户权限菜单等响应
    CreateMap<Account, AccountInfoResponseDto>()
      .ForMember(dto => dto.Department, o => o.Ignore())
      .ForMember(dto => dto.Tenancys, o => o.Ignore())
      .ForMember(dto => dto.Posts, o => o.Ignore())
      .ForMember(dto => dto.Roles, o => o.Ignore());
    //创建账户
    CreateMap<AccountCreateRequestDto, Account>()
      .ForMember(f => f.TelPhone, s => s.MapFrom(o => new PhoneNumber(o.TelPhone, o.Area)));
    // 修改账户
    CreateMap<AccountModifyRequestDto, Account>()
      .ForMember(f => f.TelPhone, s => s.MapFrom(o => new PhoneNumber(o.TelPhone, o.Area)));
    // 账户响应数据
    CreateMap<Account, AccountResponseDto>()
      .ForMember(f => f.Key, s => s.MapFrom(o => o.Id))
      .ForMember(f => f.Roles, s => { s.AllowNull(); s.MapFrom(o => o.Role.Count > 0 ? o.Role : null); })
      .ForMember(f => f.Department, s => s.MapFrom(o => o.Department))
      .ForMember(f => f.Posts, s => { s.AllowNull(); s.MapFrom(o => o.Post.Count > 0 ? o.Post : null); })
      .ForMember(f => f.Tenancys, s => s.MapFrom(o => o.Tenancys));
  }
}
