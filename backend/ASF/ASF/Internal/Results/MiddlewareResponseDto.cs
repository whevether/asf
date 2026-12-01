using System.Text.Json.Serialization;
namespace ASF.Internal.Results;
/// <summary>MiddlewareResponse API contract.</summary>
public class MiddlewareResponseDto
{
  /// <summary>Status.</summary>
  [JsonPropertyName("status")]
  public int Status { get; set; }

  /// <summary>Result.</summary>
  [JsonPropertyName("result")]
  public string Result { get; set; }

  /// <summary>Message.</summary>
  [JsonPropertyName("message")]
  public string Message { get; set; }
}
