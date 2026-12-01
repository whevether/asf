using System;
using System.Text.Json.Serialization;
namespace ASF.Application.DTO;
/// <summary>AccountTenancyResponse API contract.</summary>
public class AccountTenancyResponseDto
{
  /// <summary>Id.</summary>
  [JsonPropertyName("id")]
  public string Id { get; set; }

  /// <summary>Name.</summary>
  [JsonPropertyName("name")]
  public string Name { get; set; }

  /// <summary>Status.</summary>
  [JsonPropertyName("status")]
  public uint? Status { get; set; }

  /// <summary>Sort.</summary>
  [JsonPropertyName("sort")]
  public int? Sort { get; set; }

  /// <summary>CreateTime.</summary>
  [JsonPropertyName("createTime")]
  public DateTime CreateTime { get; set; }

  /// <summary>CreateId.</summary>
  [JsonPropertyName("createId")]
  public string CreateId { get; set; }

  /// <summary>IsDeleted.</summary>
  [JsonPropertyName("isDeleted")]
  public uint? IsDeleted { get; set; }
}
