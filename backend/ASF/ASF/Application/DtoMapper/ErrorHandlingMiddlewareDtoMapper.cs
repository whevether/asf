using AutoMapper;
using ASF.Internal.Results;
using System;
using System.Linq;
using System.Collections.Generic;
using ASF.Application.DTO;
using ASF.Domain.Entities;
using ASF.Internal.Json;
using ASF.Internal.Utils;

namespace ASF.Application.DtoMapper;

/// <summary>Explicit request and response mappings.</summary>
public sealed class ErrorHandlingMiddlewareDtoMapper : Profile
{
  /// <summary>Registers the mappings with the application AutoMapper configuration.</summary>
  public ErrorHandlingMiddlewareDtoMapper()
  {
    CreateMap<ToMiddlewareSource1, MiddlewareResponseDto>(MemberList.None)
      .ForMember(d => d.Status, o => o.MapFrom((source, destination, destinationMember, context) => { var statusCode = source.statusCode; return statusCode; }))
      .ForMember(d => d.Result, o => o.MapFrom((source, destination, destinationMember, context) => {  return (string)null; }))
      .ForMember(d => d.Message, o => o.MapFrom((source, destination, destinationMember, context) => { var msg = source.msg; return msg; }));
  }

  /// <summary>Mapping inputs for ToMiddleware.</summary>
  public sealed record ToMiddlewareSource1(int statusCode, string msg);

  /// <summary>Maps the MiddlewareResponseDto contract.</summary>
  public static MiddlewareResponseDto ToMiddleware(IMapper mapper, int statusCode, string msg) => mapper.Map<MiddlewareResponseDto>(new ToMiddlewareSource1(statusCode, msg));
}
