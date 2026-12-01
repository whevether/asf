using System.ComponentModel.DataAnnotations;
using System.Linq;
using Microsoft.AspNetCore.Mvc.ModelBinding.Metadata;

namespace ASF.Internal.DataAnnotations;

/// <summary>Uses shared resource keys for attributes without an explicit error message.</summary>
public sealed class LocalizedValidationMetadataProvider : IValidationMetadataProvider
{
  /// <summary>Sets resource keys before MVC runs the cached validation attributes.</summary>
  public void CreateValidationMetadata(ValidationMetadataProviderContext context)
  {
    foreach (var attribute in context.Attributes.OfType<ValidationAttribute>()
      .Concat(context.ValidationMetadata.ValidatorMetadata.OfType<ValidationAttribute>()).Distinct())
      LocalizeDefault(attribute);
  }

  private static void LocalizeDefault(ValidationAttribute attribute)
  {
    if (attribute.ErrorMessage == null && attribute.ErrorMessageResourceName == null &&
        attribute.ErrorMessageResourceType == null)
    {
      var key = attribute switch
      {
        RequiredAttribute => "Val_FieldRequired",
        MaxLengthAttribute => "Val_MaxLength",
        MinLengthAttribute => "Val_MinLength",
        RangeAttribute => "Val_Range",
        StringLengthAttribute => "Val_StringLength",
        EmailAddressAttribute => "Val_EmailInvalid",
        RegularExpressionAttribute => "Val_InvalidFormat",
        UrlAttribute => "Val_InvalidFormat",
        PhoneAttribute => "Val_InvalidFormat",
        CreditCardAttribute => "Val_InvalidFormat",
        FileExtensionsAttribute => "Val_InvalidFormat",
        CompareAttribute => "Val_ValuesMustMatch",
        _ => null
      };
      if (key != null) attribute.ErrorMessage = key;
    }
  }
}
