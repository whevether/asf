using System;
using System.Text.Json.Serialization;
namespace ASF.Application.DTO;
/// <summary>RelatedAccountResponse API contract.</summary>
public class RelatedAccountResponseDto
{
  /// <summary>Id.</summary>
  [JsonPropertyName("id")]
  public string Id { get; set; }

  /// <summary>Name.</summary>
  [JsonPropertyName("name")]
  public string Name { get; set; }

  /// <summary>Username.</summary>
  [JsonPropertyName("username")]
  public string Username { get; set; }

  /// <summary>TelPhone.</summary>
  [JsonPropertyName("telPhone")]
  public string TelPhone { get; set; }

  /// <summary>Email.</summary>
  [JsonPropertyName("email")]
  public string Email { get; set; }

  /// <summary>Avatar.</summary>
  [JsonPropertyName("avatar")]
  public string Avatar { get; set; }

  /// <summary>Status.</summary>
  [JsonPropertyName("status")]
  public uint? Status { get; set; }

  /// <summary>IsDeleted.</summary>
  [JsonPropertyName("isDeleted")]
  public uint? IsDeleted { get; set; }

  /// <summary>LoginIp.</summary>
  [JsonPropertyName("loginIp")]
  public string LoginIp { get; set; }

  /// <summary>LoginTime.</summary>
  [JsonPropertyName("loginTime")]
  public DateTime? LoginTime { get; set; }

  /// <summary>LoginLocation.</summary>
  [JsonPropertyName("loginLocation")]
  public string LoginLocation { get; set; }

  /// <summary>CreateId.</summary>
  [JsonPropertyName("createId")]
  public string CreateId { get; set; }

  /// <summary>Sex.</summary>
  [JsonPropertyName("sex")]
  public uint? Sex { get; set; }

  /// <summary>CreateTime.</summary>
  [JsonPropertyName("createTime")]
  public DateTime CreateTime { get; set; }
}
