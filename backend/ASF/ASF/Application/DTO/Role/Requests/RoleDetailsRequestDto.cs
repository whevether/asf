using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Role.Details.</summary>
public class RoleDetailsRequestDto
{
  /// <summary>Id.</summary>
  [FromQuery(Name = "id")]
  public long Id { get; set; }
}
