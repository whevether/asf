using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Account.Delete.</summary>
public class AccountDeleteRequestDto
{
  /// <summary>Id.</summary>
  [FromRoute(Name = "id")]
  public long Id { get; set; }
}
