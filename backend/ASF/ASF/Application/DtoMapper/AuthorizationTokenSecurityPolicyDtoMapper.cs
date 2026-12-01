using AutoMapper;
using System.Net;
using ASF.Internal.Results;
using ASF.Domain.Services;
using System;
using System.Linq;
using System.Collections.Generic;
using ASF.Application.DTO;
using ASF.Domain.Entities;
using ASF.Internal.Json;
using ASF.Internal.Utils;

namespace ASF.Application.DtoMapper;

/// <summary>Explicit request and response mappings.</summary>
public sealed class AuthorizationTokenSecurityPolicyDtoMapper : Profile
{
  /// <summary>Registers the mappings with the application AutoMapper configuration.</summary>
  public AuthorizationTokenSecurityPolicyDtoMapper()
  {
    CreateMap<ToMiddlewareSource1, MiddlewareResponseDto>(MemberList.None)
      .ForMember(d => d.Status, o => o.MapFrom((source, destination, destinationMember, context) => {  return 403; }))
      .ForMember(d => d.Result, o => o.MapFrom((source, destination, destinationMember, context) => {  return string.Empty; }))
      .ForMember(d => d.Message, o => o.MapFrom((source, destination, destinationMember, context) => {  return ResultMessage.Localize("invalidToken"); }));
  }

  /// <summary>Mapping inputs for ToMiddleware.</summary>
  public sealed record ToMiddlewareSource1();

  /// <summary>Maps the MiddlewareResponseDto contract.</summary>
  public static MiddlewareResponseDto ToMiddleware(IMapper mapper) => mapper.Map<MiddlewareResponseDto>(new ToMiddlewareSource1());
}
