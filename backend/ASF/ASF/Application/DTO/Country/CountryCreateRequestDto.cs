using ASF.Resources;
using System.ComponentModel.DataAnnotations;

namespace ASF.Application.DTO.Country;

/// <summary>
///   创建 国家请求dot
/// </summary>
public class CountryCreateRequestDto
{
  /// <summary>
  ///   国家名称
  /// </summary>
  [Required(ErrorMessageResourceName = "Val_CountryNameRequired", ErrorMessageResourceType = typeof(SharedResource))]
  public string Name { get; set; }

  /// <summary>
  ///   国家代码 code
  /// </summary>
  [Required(ErrorMessageResourceName = "Val_CountryCodeRequired", ErrorMessageResourceType = typeof(SharedResource))]
  public string LanguageCode { get; set; }

  /// <summary>
  ///   状态 0 禁用， 1 启用
  /// </summary>
  [Range(0, 1, ErrorMessageResourceName = "Val_StatusRange01Num", ErrorMessageResourceType = typeof(SharedResource))]
  public int? Status { get; set; }
}
