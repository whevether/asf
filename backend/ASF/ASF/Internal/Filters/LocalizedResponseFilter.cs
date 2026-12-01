using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Reflection;
using System.Threading.Tasks;
using ASF.Application.DTO;
using ASF.Domain.Entities;
using ASF.Infrastructure.Repositories;
using ASF.Internal.Results;
using ASF.Resources;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.Extensions.DependencyInjection;

namespace ASF.Internal.Filters;
/// <summary>Localizes explicitly marked server text using one repository query per response.</summary>
public sealed class LocalizedResponseFilter : IAsyncResultFilter
{
  /// <inheritdoc/>
  public async Task OnResultExecutionAsync(ResultExecutingContext context, ResultExecutionDelegate next)
  {
    var value = context.Result switch
    {
      ObjectResult result => result.Value,
      JsonResult json => json.Value,
      _ => null
    };
    var fields = new List<(object Target, PropertyInfo Property, string Key, string Fallback)>();
    Collect(value, fields, new HashSet<object>(ReferenceEqualityComparer.Instance));
    var keys = fields.Select(field => field.Key).Distinct().ToArray();
    var translations = new List<Translate>();
    var repository = context.HttpContext.RequestServices.GetService<ITranslateRepositories>();
    if (keys.Length > 0 && repository != null)
    {
      long? tenant = long.TryParse(context.HttpContext.User.FindFirst("tenancy_id")?.Value, out var id) ? id : null;
      translations = (await repository.GetEntities(row => keys.Contains(row.Key) && row.IsAdmin == 0 && (row.TenancyId == null || (tenant != null && row.TenancyId == tenant)))).ToList();
    }

    var languages = LanguagePreferences(CultureInfo.CurrentUICulture);
    foreach (var field in fields)
    {
      var translated = translations.Where(row => row.Key == field.Key && !string.IsNullOrWhiteSpace(row.Value)).Select(row => (Row: row, Rank: Array.FindIndex(languages, language => string.Equals(language, row.CountryCode, StringComparison.OrdinalIgnoreCase)))).Where(item => item.Rank >= 0).OrderBy(item => item.Rank).ThenByDescending(item => item.Row.TenancyId.HasValue).ThenBy(item => item.Row.Id).Select(item => item.Row.Value).FirstOrDefault();
      translated ??= SharedResource.ValidationMessage(field.Key);
      field.Property.SetValue(field.Target, translated == field.Key ? field.Fallback : translated);
    }

    await next();
  }

  private static void Collect(object value, List<(object Target, PropertyInfo Property, string Key, string Fallback)> fields, HashSet<object> visited)
  {
    if (value == null || value is string || value.GetType().IsValueType || !visited.Add(value))
      return;
    if (value is IEnumerable sequence)
    {
      foreach (var item in sequence)
        Collect(item, fields, visited);
      return;
    }

    var type = value.GetType();
    if (!(type.Namespace?.StartsWith("ASF.Application.DTO", StringComparison.Ordinal) ?? false) && value is not Result)
      return;
    foreach (var property in type.GetProperties(BindingFlags.Instance | BindingFlags.Public).Where(p => p.GetIndexParameters().Length == 0))
    {
      var content = property.GetValue(value);
      var annotation = property.GetCustomAttribute<LocalizedTextAttribute>();
      if (annotation != null && property.CanWrite && property.PropertyType == typeof(string))
      {
        var key = annotation.KeyProperty == null ? content as string : type.GetProperty(annotation.KeyProperty)?.GetValue(value) as string;
        if (!string.IsNullOrWhiteSpace(key))
          fields.Add((value, property, key, content as string));
      }
      else
        Collect(content, fields, visited);
    }
  }

  private static string[] LanguagePreferences(CultureInfo culture)
  {
    var aliases = culture.Name switch
    {
      "zh-HK" => new[]
      {
        "HK",
        "zh-Hant",
        "zh-TW"
      },
      "zh-CN" => new[]
      {
        "CN",
        "cn"
      },
      "en-US" => new[]
      {
        "EN",
        "US"
      },
      "vi-VN" => new[]
      {
        "VN",
        "vn"
      },
      "id-ID" => new[]
      {
        "ID",
        "idn"
      },
      "th-TH" => new[]
      {
        "TH",
        "tb"
      },
      "hi-IN" => new[]
      {
        "IN",
        "ind"
      },
      "ms-MY" => new[]
      {
        "MY",
        "mys"
      },
      _ => Array.Empty<string>()};
    return new[]
    {
      culture.Name
    }.Concat(aliases).Concat(new[] { culture.TwoLetterISOLanguageName }).ToArray();
  }
}
