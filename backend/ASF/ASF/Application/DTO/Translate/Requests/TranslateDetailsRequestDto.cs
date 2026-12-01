using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Translate.Details.</summary>
public class TranslateDetailsRequestDto
{
  /// <summary>Id.</summary>
  [FromQuery(Name = "id")]
  public long Id { get; set; }
}
