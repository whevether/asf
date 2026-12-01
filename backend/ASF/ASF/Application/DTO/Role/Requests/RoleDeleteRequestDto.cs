using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Role.Delete.</summary>
public class RoleDeleteRequestDto
{
  /// <summary>Id.</summary>
  [FromRoute(Name = "id")]
  public long Id { get; set; }
}
