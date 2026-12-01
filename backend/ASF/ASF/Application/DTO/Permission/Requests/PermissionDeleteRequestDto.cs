using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Permission.Delete.</summary>
public class PermissionDeleteRequestDto
{
  /// <summary>Id.</summary>
  [FromRoute(Name = "id")]
  public long Id { get; set; }
}
