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
public sealed class ValidationActionFilterDtoMapper : Profile
{
  /// <summary>Registers the mappings with the application AutoMapper configuration.</summary>
  public ValidationActionFilterDtoMapper()
  {
    CreateMap<ToValidationSource1, ValidationResponseDto>(MemberList.None)
      .ForMember(d => d.Data, o => o.MapFrom((source, destination, destinationMember, context) => { var result = source.result; return result; }))
      .ForMember(d => d.Status, o => o.MapFrom((source, destination, destinationMember, context) => {  return HttpStatusCode.BadRequest; }))
      .ForMember(d => d.Message, o => o.MapFrom((source, destination, destinationMember, context) => { var message = source.message; return message; }));
  }

  /// <summary>Mapping inputs for ToValidation.</summary>
  public sealed record ToValidationSource1(string result, string message);

  /// <summary>Maps the ValidationResponseDto contract.</summary>
  public static ValidationResponseDto ToValidation(IMapper mapper, string result, string message) => mapper.Map<ValidationResponseDto>(new ToValidationSource1(result, message));
}
