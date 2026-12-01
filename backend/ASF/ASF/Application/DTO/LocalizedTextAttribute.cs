using System;

namespace ASF.Application.DTO;
/// <summary>Identifies server-owned display text and its translation key property.</summary>
[AttributeUsage(AttributeTargets.Property)]
public sealed class LocalizedTextAttribute : Attribute
{
  /// <summary>The key property is optional when the text itself is a resource key.</summary>
  public LocalizedTextAttribute(string keyProperty = null) => KeyProperty = keyProperty;
  /// <summary>Property containing the translation key.</summary>
  public string KeyProperty { get; }
}
