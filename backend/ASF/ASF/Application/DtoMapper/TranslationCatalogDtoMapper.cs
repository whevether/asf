using ASF.Application.DTO.Translate;
using System.Collections.Generic;
using System.Linq;
using ASF.Application.DTO;

namespace ASF.Application.DtoMapper;

/// <summary>Maps translation catalogs without changing the client language codes.</summary>
public sealed class TranslationCatalogDtoMapper : AutoMapper.Profile
{
  /// <summary>Inputs for a language catalog.</summary>
  public sealed record CatalogSource(IEnumerable<TranslateResponseDto> Entries, bool IsAdmin, bool IsList);
  /// <summary>Inputs for one language.</summary>
  public sealed record LanguageSource(List<TranslateResponseDto> Items, bool IsList);

  /// <summary>Registers the translation mappings.</summary>
  public TranslationCatalogDtoMapper()
  {
    CreateMap<LanguageSource, TranslationLanguageResponseDto>();
    CreateMap<CatalogSource, TranslationCatalogResponseDto>().ConvertUsing((source, destination, context) =>
    {
      var catalog = destination ?? new TranslationCatalogResponseDto();
      catalog.Clear();
      foreach (var language in source.Entries.GroupBy(item => item.CountryCode))
        catalog.Add(LanguageCode(language.Key), context.Mapper.Map<TranslationLanguageResponseDto>(
          new LanguageSource(language.ToList(), !source.IsAdmin && source.IsList)));
      return catalog;
    });
  }

  /// <summary>Maps the catalog using the application AutoMapper instance.</summary>
  public static TranslationCatalogResponseDto Map(AutoMapper.IMapper mapper, IEnumerable<TranslateResponseDto> entries, bool isAdmin, bool isList)
    => mapper.Map<TranslationCatalogResponseDto>(new CatalogSource(entries, isAdmin, isList));

  private static string LanguageCode(string countryCode) => countryCode?.ToUpperInvariant() switch
  {
    "CN" => "cn",
    "ID" => "idn",
    "MY" => "mys",
    "VN" => "vn",
    "TH" => "tb",
    "IN" => "ind",
    "PH" => "phl",
    "EN" => "en",
    _ => countryCode?.ToLowerInvariant() ?? "cn"
  };
}
