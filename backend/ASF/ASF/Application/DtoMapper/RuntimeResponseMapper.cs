using System;
using ASF.Application.DTO;
using ASF.Domain.Entities;
using AutoMapper;

namespace ASF.Application.DtoMapper;

/// <summary>Maps calculated authentication results to API contracts.</summary>
public sealed class RuntimeResponseMapper : Profile
{
  /// <summary>Authentication result values; defaults preserve registration and binding responses.</summary>
  public sealed record TokenSource(string Token = null, string RefreshToken = null, DateTime Expired = default,
    string EmailToken = null, bool IsBindEmail = false, string Account = null, string Email = null);
  /// <summary>被新会话替换的旧授权。</summary>
  public sealed record TokenRevocationSource(long AccountId, string Token, DateTime? TokenExpired);

  /// <summary>Registers result mappings.</summary>
  public RuntimeResponseMapper()
  {
    CreateMap<TokenSource, AccessTokenResponseDto>(MemberList.None);
    CreateMap<TokenRevocationSource, SecurityToken>(MemberList.None)
      .ForMember(d => d.Id, o => o.Ignore()).ForMember(d => d.CreateTime, o => o.Ignore());
  }
}
