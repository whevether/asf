using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Account.Details.</summary>
public class AccountDetailsRequestDto
{
  /// <summary>Id.</summary>
  [FromQuery(Name = "id")]
  public long Id { get; set; }
}
