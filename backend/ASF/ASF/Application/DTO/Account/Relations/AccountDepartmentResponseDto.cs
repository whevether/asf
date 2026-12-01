using System;
using System.Text.Json.Serialization;
namespace ASF.Application.DTO;
/// <summary>AccountDepartmentResponse API contract.</summary>
public class AccountDepartmentResponseDto
{
  /// <summary>Id.</summary>
  [JsonPropertyName("id")]
  public string Id { get; set; }

  /// <summary>Pid.</summary>
  [JsonPropertyName("pid")]
  public string Pid { get; set; }

  /// <summary>TenancyId.</summary>
  [JsonPropertyName("tenancyId")]
  public string TenancyId { get; set; }

  /// <summary>Name.</summary>
  [JsonPropertyName("name")]
  public string Name { get; set; }

  /// <summary>Enable.</summary>
  [JsonPropertyName("enable")]
  public uint? Enable { get; set; }

  /// <summary>Sort.</summary>
  [JsonPropertyName("sort")]
  public int? Sort { get; set; }

  /// <summary>CreateTime.</summary>
  [JsonPropertyName("createTime")]
  public DateTime CreateTime { get; set; }
}
