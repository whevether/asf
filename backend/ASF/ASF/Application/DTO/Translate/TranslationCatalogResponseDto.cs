using ASF.Application.DTO.Translate;
using System.Collections.Generic;
using System.Text.Json.Serialization;
using ASF.Internal.Json;

namespace ASF.Application.DTO;
/// <summary>Language codes mapped to the requested dictionary or list representation.</summary>
public class TranslationCatalogResponseDto : Dictionary<string, TranslationLanguageResponseDto>
{
}

/// <summary>One language, preserving the existing isList response format.</summary>
[JsonConverter(typeof(TranslationLanguageResponseConverter))]
public class TranslationLanguageResponseDto
{
  /// <summary>Whether this language is rendered as an array.</summary>
  public bool IsList { get; set; }
  /// <summary>Translation records for this language.</summary>
  public List<TranslateResponseDto> Items { get; set; } = new();
}
