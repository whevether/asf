using System;
using System.Text.Json.Serialization;
namespace ASF.Application.DTO;
/// <summary>A role attached to an account list item.</summary>
public class AccountRoleSummaryResponseDto : AccountRoleResponseDto
{
  /// <summary>Key.</summary>
  [JsonPropertyName("key")]
  public string Key { get; set; }

  /// <summary>Id.</summary>
  [JsonPropertyName("id")]
  public string Id { get; set; }

  /// <summary>TenancyId.</summary>
  [JsonPropertyName("tenancyId")]
  public string TenancyId { get; set; }

  /// <summary>Name.</summary>
  [JsonPropertyName("name")]
  public string Name { get; set; }

  /// <summary>Description.</summary>
  [JsonPropertyName("description")]
  public string Description { get; set; }

  /// <summary>Enable.</summary>
  [JsonPropertyName("enable")]
  public uint? Enable { get; set; }

  /// <summary>CreateId.</summary>
  [JsonPropertyName("createId")]
  public string CreateId { get; set; }

  /// <summary>CreateTime.</summary>
  [JsonPropertyName("createTime")]
  public DateTime CreateTime { get; set; }
}
