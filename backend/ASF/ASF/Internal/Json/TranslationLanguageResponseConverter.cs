using ASF.Application.DTO.Translate;
using System;
using System.Linq;
using System.Text.Json;
using System.Text.Json.Serialization;
using ASF.Application.DTO;

namespace ASF.Internal.Json;
/// <summary>Preserves the public translation endpoint's array/dictionary alternatives.</summary>
public sealed class TranslationLanguageResponseConverter : JsonConverter<TranslationLanguageResponseDto>
{
  /// <inheritdoc/>
  public override TranslationLanguageResponseDto Read(ref Utf8JsonReader reader, Type type, JsonSerializerOptions options) => throw new NotSupportedException("Translation catalogs are response-only contracts.");
  /// <inheritdoc/>
  public override void Write(Utf8JsonWriter writer, TranslationLanguageResponseDto value, JsonSerializerOptions options)
  {
    if (value.IsList)
    {
      JsonSerializer.Serialize(writer, value.Items, options);
      return;
    }

    writer.WriteStartObject();
    writer.WritePropertyName("translation");
    JsonSerializer.Serialize(writer, value.Items.ToDictionary(item => item.Keys, item => item.Value), options);
    writer.WriteEndObject();
  }
}
