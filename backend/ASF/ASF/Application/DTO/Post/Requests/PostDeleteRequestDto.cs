using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using ASF.Resources;
using ASF.Domain.Values;

namespace ASF.Application.DTO;
/// <summary>Parameters for Post.Delete.</summary>
public class PostDeleteRequestDto
{
  /// <summary>Id.</summary>
  [FromRoute(Name = "id")]
  public long Id { get; set; }
}
