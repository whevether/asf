using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Dictionary.Details.</summary>
public class DictionaryDetailsRequestDto
{
  /// <summary>Id.</summary>
  [FromQuery(Name = "id")]
  public long Id { get; set; }
}
