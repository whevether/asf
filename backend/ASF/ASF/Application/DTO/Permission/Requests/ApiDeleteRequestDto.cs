using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Api.Delete.</summary>
public class ApiDeleteRequestDto
{
  /// <summary>Id.</summary>
  [FromRoute(Name = "id")]
  public string Id { get; set; }
}
