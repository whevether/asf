using System.Text.Json.Serialization;

namespace ASF.Application.DTO;

/// <summary>Storage policy document using the provider's required property names.</summary>
public class BucketPolicyRequestDto
{
  /// <summary>Policy language version.</summary>
  [JsonPropertyName("Version")]
  public string Version { get; set; }
  /// <summary>Permission statements.</summary>
  [JsonPropertyName("Statement")]
  public BucketPolicyStatementDto[] Statement { get; set; }
}

/// <summary>A public object-read policy statement.</summary>
public class BucketPolicyStatementDto
{
  /// <summary>Allow or deny.</summary>
  [JsonPropertyName("Effect")]
  public string Effect { get; set; }
  /// <summary>Policy principal.</summary>
  [JsonPropertyName("Principal")]
  public BucketPolicyPrincipalDto Principal { get; set; }
  /// <summary>Permitted actions.</summary>
  [JsonPropertyName("Action")]
  public string[] Action { get; set; }
  /// <summary>Target resources.</summary>
  [JsonPropertyName("Resource")]
  public string[] Resource { get; set; }
}

/// <summary>Storage provider principal.</summary>
public class BucketPolicyPrincipalDto
{
  /// <summary>Principal identifiers.</summary>
  [JsonPropertyName("AWS")]
  public string[] Aws { get; set; }
}
