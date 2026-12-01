using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Translate.GetLists.</summary>
public class TranslateGetListsRequestDto
{
  /// <summary>Keyword.</summary>
  [FromQuery(Name = "keyword")]
  public string Keyword { get; set; }

  /// <summary>IsAdmin.</summary>
  [FromQuery(Name = "isAdmin")]
  public bool IsAdmin { get; set; } = false;

  /// <summary>IsList.</summary>
  [FromQuery(Name = "isList")]
  public bool IsList { get; set; } = false;
}
