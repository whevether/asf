using System.Net;
using System.Text.Json.Serialization;
namespace ASF.Internal.Results;
/// <summary>ValidationResponse API contract.</summary>
public class ValidationResponseDto
{
  /// <summary>Data.</summary>
  [JsonPropertyName("data")]
  public string Data { get; set; }

  /// <summary>Status.</summary>
  [JsonPropertyName("status")]
  public HttpStatusCode Status { get; set; }

  /// <summary>Message.</summary>
  [JsonPropertyName("message")]
  public string Message { get; set; }
}
