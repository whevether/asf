using System;
using System.Text.Json.Serialization;
namespace ASF.Application.DTO;
/// <summary>DepartmentRoleResponse API contract.</summary>
public class DepartmentRoleResponseDto
{
  /// <summary>Id.</summary>
  [JsonPropertyName("id")]
  public string Id { get; set; }

  /// <summary>Name.</summary>
  [JsonPropertyName("name")]
  public string Name { get; set; }

  /// <summary>Enable.</summary>
  [JsonPropertyName("enable")]
  public uint? Enable { get; set; }

  /// <summary>CreateId.</summary>
  [JsonPropertyName("createId")]
  public string CreateId { get; set; }

  /// <summary>Description.</summary>
  [JsonPropertyName("description")]
  public string Description { get; set; }

  /// <summary>CreateTime.</summary>
  [JsonPropertyName("createTime")]
  public DateTime CreateTime { get; set; }
}
