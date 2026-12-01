using System;
using System.Text.Json.Serialization;
namespace ASF.Application.DTO;
/// <summary>RoleDepartmentResponse API contract.</summary>
public class RoleDepartmentResponseDto
{
  /// <summary>Id.</summary>
  [JsonPropertyName("id")]
  public long Id { get; set; }

  /// <summary>Name.</summary>
  [JsonPropertyName("name")]
  public string Name { get; set; }

  /// <summary>Enable.</summary>
  [JsonPropertyName("enable")]
  public uint? Enable { get; set; }

  /// <summary>CreateTime.</summary>
  [JsonPropertyName("createTime")]
  public DateTime CreateTime { get; set; }
}
