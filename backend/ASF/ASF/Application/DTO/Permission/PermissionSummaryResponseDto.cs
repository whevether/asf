using System;
using System.Text.Json.Serialization;
namespace ASF.Application.DTO;
/// <summary>PermissionSummaryResponse API contract.</summary>
public class PermissionSummaryResponseDto
{
  /// <summary>Key.</summary>
  [JsonPropertyName("key")]
  public string Key { get; set; }

  /// <summary>Id.</summary>
  [JsonPropertyName("id")]
  public string Id { get; set; }

  /// <summary>Code.</summary>
  [JsonPropertyName("code")]
  public string Code { get; set; }

  /// <summary>ParentId.</summary>
  [JsonPropertyName("parentId")]
  public string ParentId { get; set; }

  /// <summary>Name.</summary>
  [JsonPropertyName("name")]
  public string Name { get; set; }

  /// <summary>Type.</summary>
  [JsonPropertyName("type")]
  public uint Type { get; set; }

  /// <summary>IsSystem.</summary>
  [JsonPropertyName("isSystem")]
  public uint? IsSystem { get; set; }

  /// <summary>Description.</summary>
  [JsonPropertyName("description")]
  public string Description { get; set; }

  /// <summary>Sort.</summary>
  [JsonPropertyName("sort")]
  public int? Sort { get; set; }

  /// <summary>Enable.</summary>
  [JsonPropertyName("enable")]
  public uint? Enable { get; set; }

  /// <summary>TenancyId.</summary>
  [JsonPropertyName("tenancyId")]
  public string TenancyId { get; set; }

  /// <summary>CreateTime.</summary>
  [JsonPropertyName("createTime")]
  public DateTime CreateTime { get; set; }
}
