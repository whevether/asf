// ResourceName annotations resolve these properties at validation time.
using System.Globalization;
using System.Resources;
namespace ASF.Resources;

public partial class SharedResource
{
  private static readonly ResourceManager ValidationResources = new("ASF.Resources.SharedResource", typeof(SharedResource).Assembly);
  internal static string ValidationMessage(string key) =>
    ValidationResources.GetString(key, CultureInfo.CurrentUICulture)
    ?? ValidationResources.GetString(key, CultureInfo.GetCultureInfo("en-US")) ?? key;
  /// <summary>Localized validation resource: Val_AccountIdRequired.</summary>
  public static string Val_AccountIdRequired => ValidationMessage("Val_AccountIdRequired");
  /// <summary>Localized validation resource: Val_AccountNameMaxLength.</summary>
  public static string Val_AccountNameMaxLength => ValidationMessage("Val_AccountNameMaxLength");
  /// <summary>Localized validation resource: Val_AccountNameMinLength.</summary>
  public static string Val_AccountNameMinLength => ValidationMessage("Val_AccountNameMinLength");
  /// <summary>Localized validation resource: Val_AccountNameRequired.</summary>
  public static string Val_AccountNameRequired => ValidationMessage("Val_AccountNameRequired");
  /// <summary>Localized validation resource: Val_AccountNickNameMaxLength.</summary>
  public static string Val_AccountNickNameMaxLength => ValidationMessage("Val_AccountNickNameMaxLength");
  /// <summary>Localized validation resource: Val_AccountNickNameMinLength.</summary>
  public static string Val_AccountNickNameMinLength => ValidationMessage("Val_AccountNickNameMinLength");
  /// <summary>Localized validation resource: Val_AccountPasswordMaxLength.</summary>
  public static string Val_AccountPasswordMaxLength => ValidationMessage("Val_AccountPasswordMaxLength");
  /// <summary>Localized validation resource: Val_AccountPasswordMinLength.</summary>
  public static string Val_AccountPasswordMinLength => ValidationMessage("Val_AccountPasswordMinLength");
  /// <summary>Localized validation resource: Val_AccountPasswordRequired.</summary>
  public static string Val_AccountPasswordRequired => ValidationMessage("Val_AccountPasswordRequired");
  /// <summary>Localized validation resource: Val_AccountStatusRange.</summary>
  public static string Val_AccountStatusRange => ValidationMessage("Val_AccountStatusRange");
  /// <summary>Localized validation resource: Val_ActionInvalid.</summary>
  public static string Val_ActionInvalid => ValidationMessage("Val_ActionInvalid");
  /// <summary>Localized validation resource: Val_AdornItemIdRequired.</summary>
  public static string Val_AdornItemIdRequired => ValidationMessage("Val_AdornItemIdRequired");
  /// <summary>Localized validation resource: Val_AmountRequired.</summary>
  public static string Val_AmountRequired => ValidationMessage("Val_AmountRequired");
  /// <summary>Localized validation resource: Val_ApiLogRange.</summary>
  public static string Val_ApiLogRange => ValidationMessage("Val_ApiLogRange");
  /// <summary>Localized validation resource: Val_ApiNameMaxLength.</summary>
  public static string Val_ApiNameMaxLength => ValidationMessage("Val_ApiNameMaxLength");
  /// <summary>Localized validation resource: Val_ApiNameMaxLength50.</summary>
  public static string Val_ApiNameMaxLength50 => ValidationMessage("Val_ApiNameMaxLength50");
  /// <summary>Localized validation resource: Val_ApiNameMinLength.</summary>
  public static string Val_ApiNameMinLength => ValidationMessage("Val_ApiNameMinLength");
  /// <summary>Localized validation resource: Val_ApiNameMinLength1.</summary>
  public static string Val_ApiNameMinLength1 => ValidationMessage("Val_ApiNameMinLength1");
  /// <summary>Localized validation resource: Val_ApiNameRequired.</summary>
  public static string Val_ApiNameRequired => ValidationMessage("Val_ApiNameRequired");
  /// <summary>Localized validation resource: Val_ApiPathMaxLength.</summary>
  public static string Val_ApiPathMaxLength => ValidationMessage("Val_ApiPathMaxLength");
  /// <summary>Localized validation resource: Val_ApiPathMaxLength100.</summary>
  public static string Val_ApiPathMaxLength100 => ValidationMessage("Val_ApiPathMaxLength100");
  /// <summary>Localized validation resource: Val_ApiPathMinLength1.</summary>
  public static string Val_ApiPathMinLength1 => ValidationMessage("Val_ApiPathMinLength1");
  /// <summary>Localized validation resource: Val_ApiPathRequired.</summary>
  public static string Val_ApiPathRequired => ValidationMessage("Val_ApiPathRequired");
  /// <summary>Localized validation resource: Val_ApiStatus01.</summary>
  public static string Val_ApiStatus01 => ValidationMessage("Val_ApiStatus01");
  /// <summary>Localized validation resource: Val_ApiStatusRange.</summary>
  public static string Val_ApiStatusRange => ValidationMessage("Val_ApiStatusRange");
  /// <summary>Localized validation resource: Val_ApiTypeRange.</summary>
  public static string Val_ApiTypeRange => ValidationMessage("Val_ApiTypeRange");
  /// <summary>Localized validation resource: Val_ApiTypeRange12.</summary>
  public static string Val_ApiTypeRange12 => ValidationMessage("Val_ApiTypeRange12");
  /// <summary>Localized validation resource: Val_AuthorizeApiIdRequired.</summary>
  public static string Val_AuthorizeApiIdRequired => ValidationMessage("Val_AuthorizeApiIdRequired");
  /// <summary>Localized validation resource: Val_AvatarMaxLength.</summary>
  public static string Val_AvatarMaxLength => ValidationMessage("Val_AvatarMaxLength");
  /// <summary>Localized validation resource: Val_CodeMaxLength.</summary>
  public static string Val_CodeMaxLength => ValidationMessage("Val_CodeMaxLength");
  /// <summary>Localized validation resource: Val_ContentRequired.</summary>
  public static string Val_ContentRequired => ValidationMessage("Val_ContentRequired");
  /// <summary>Localized validation resource: Val_CountryCodeRequired.</summary>
  public static string Val_CountryCodeRequired => ValidationMessage("Val_CountryCodeRequired");
  /// <summary>Localized validation resource: Val_CountryIdRequired.</summary>
  public static string Val_CountryIdRequired => ValidationMessage("Val_CountryIdRequired");
  /// <summary>Localized validation resource: Val_CountryNameRequired.</summary>
  public static string Val_CountryNameRequired => ValidationMessage("Val_CountryNameRequired");
  /// <summary>Localized validation resource: Val_DepartmentIdRequired.</summary>
  public static string Val_DepartmentIdRequired => ValidationMessage("Val_DepartmentIdRequired");
  /// <summary>Localized validation resource: Val_DepartmentNameMaxLength.</summary>
  public static string Val_DepartmentNameMaxLength => ValidationMessage("Val_DepartmentNameMaxLength");
  /// <summary>Localized validation resource: Val_DepartmentNameMinLength.</summary>
  public static string Val_DepartmentNameMinLength => ValidationMessage("Val_DepartmentNameMinLength");
  /// <summary>Localized validation resource: Val_DepartmentNameRequired.</summary>
  public static string Val_DepartmentNameRequired => ValidationMessage("Val_DepartmentNameRequired");
  /// <summary>Localized validation resource: Val_DepartmentStatusRange.</summary>
  public static string Val_DepartmentStatusRange => ValidationMessage("Val_DepartmentStatusRange");
  /// <summary>Localized validation resource: Val_DescriptionMaxLength500.</summary>
  public static string Val_DescriptionMaxLength500 => ValidationMessage("Val_DescriptionMaxLength500");
  /// <summary>Localized validation resource: Val_DictionaryCodeRequired.</summary>
  public static string Val_DictionaryCodeRequired => ValidationMessage("Val_DictionaryCodeRequired");
  /// <summary>Localized validation resource: Val_DictionaryKeyRequired.</summary>
  public static string Val_DictionaryKeyRequired => ValidationMessage("Val_DictionaryKeyRequired");
  /// <summary>Localized validation resource: Val_DictionaryValueRequired.</summary>
  public static string Val_DictionaryValueRequired => ValidationMessage("Val_DictionaryValueRequired");
  /// <summary>Localized validation resource: Val_DynamicIdRequired.</summary>
  public static string Val_DynamicIdRequired => ValidationMessage("Val_DynamicIdRequired");
  /// <summary>Localized validation resource: Val_EmailInvalid.</summary>
  public static string Val_EmailInvalid => ValidationMessage("Val_EmailInvalid");
  /// <summary>Localized validation resource: Val_EmailRequired.</summary>
  public static string Val_EmailRequired => ValidationMessage("Val_EmailRequired");
  /// <summary>Localized validation resource: Val_EmailVerifyTokenRequired.</summary>
  public static string Val_EmailVerifyTokenRequired => ValidationMessage("Val_EmailVerifyTokenRequired");
  /// <summary>Localized validation resource: Val_EnabledRange.</summary>
  public static string Val_EnabledRange => ValidationMessage("Val_EnabledRange");
  /// <summary>Localized validation resource: Val_FieldRequired.</summary>
  public static string Val_FieldRequired => ValidationMessage("Val_FieldRequired");
  /// <summary>Localized validation resource: Val_GenderRange.</summary>
  public static string Val_GenderRange => ValidationMessage("Val_GenderRange");
  /// <summary>Localized validation resource: Val_HarvestAccountRequired.</summary>
  public static string Val_HarvestAccountRequired => ValidationMessage("Val_HarvestAccountRequired");
  /// <summary>Localized validation resource: Val_HttpMethodMaxLength.</summary>
  public static string Val_HttpMethodMaxLength => ValidationMessage("Val_HttpMethodMaxLength");
  /// <summary>Localized validation resource: Val_HttpMethodMaxLength5.</summary>
  public static string Val_HttpMethodMaxLength5 => ValidationMessage("Val_HttpMethodMaxLength5");
  /// <summary>Localized validation resource: Val_HttpMethodMinLength1.</summary>
  public static string Val_HttpMethodMinLength1 => ValidationMessage("Val_HttpMethodMinLength1");
  /// <summary>Localized validation resource: Val_HttpMethodRequired.</summary>
  public static string Val_HttpMethodRequired => ValidationMessage("Val_HttpMethodRequired");
  /// <summary>Localized validation resource: Val_IdRequired.</summary>
  public static string Val_IdRequired => ValidationMessage("Val_IdRequired");
  /// <summary>Localized validation resource: Val_InvalidEmail.</summary>
  public static string Val_InvalidEmail => ValidationMessage("Val_InvalidEmail");
  /// <summary>Localized validation resource: Val_InvalidFormat.</summary>
  public static string Val_InvalidFormat => ValidationMessage("Val_InvalidFormat");
  /// <summary>Localized validation resource: Val_InvalidPhone.</summary>
  public static string Val_InvalidPhone => ValidationMessage("Val_InvalidPhone");
  /// <summary>Localized validation resource: Val_InvalidValue.</summary>
  public static string Val_InvalidValue => ValidationMessage("Val_InvalidValue");
  /// <summary>Localized validation resource: Val_InviteCodeRequired.</summary>
  public static string Val_InviteCodeRequired => ValidationMessage("Val_InviteCodeRequired");
  /// <summary>Localized validation resource: Val_IsSystemPermission01.</summary>
  public static string Val_IsSystemPermission01 => ValidationMessage("Val_IsSystemPermission01");
  /// <summary>Localized validation resource: Val_IsSystemPermissionRange.</summary>
  public static string Val_IsSystemPermissionRange => ValidationMessage("Val_IsSystemPermissionRange");
  /// <summary>Localized validation resource: Val_KeyMaxLength.</summary>
  public static string Val_KeyMaxLength => ValidationMessage("Val_KeyMaxLength");
  /// <summary>Localized validation resource: Val_LevelRange.</summary>
  public static string Val_LevelRange => ValidationMessage("Val_LevelRange");
  /// <summary>Localized validation resource: Val_LoginPasswordRequired.</summary>
  public static string Val_LoginPasswordRequired => ValidationMessage("Val_LoginPasswordRequired");
  /// <summary>Localized validation resource: Val_LoginTypeRequired.</summary>
  public static string Val_LoginTypeRequired => ValidationMessage("Val_LoginTypeRequired");
  /// <summary>Localized validation resource: Val_MaxLength.</summary>
  public static string Val_MaxLength => ValidationMessage("Val_MaxLength");
  /// <summary>Localized validation resource: Val_MediaTypeInvalid.</summary>
  public static string Val_MediaTypeInvalid => ValidationMessage("Val_MediaTypeInvalid");
  /// <summary>Localized validation resource: Val_MemberAgeRange.</summary>
  public static string Val_MemberAgeRange => ValidationMessage("Val_MemberAgeRange");
  /// <summary>Localized validation resource: Val_MemberAgeRequired.</summary>
  public static string Val_MemberAgeRequired => ValidationMessage("Val_MemberAgeRequired");
  /// <summary>Localized validation resource: Val_MemberBirthdayRequired.</summary>
  public static string Val_MemberBirthdayRequired => ValidationMessage("Val_MemberBirthdayRequired");
  /// <summary>Localized validation resource: Val_MemberCountryIdRequired.</summary>
  public static string Val_MemberCountryIdRequired => ValidationMessage("Val_MemberCountryIdRequired");
  /// <summary>Localized validation resource: Val_MemberEmailRequired.</summary>
  public static string Val_MemberEmailRequired => ValidationMessage("Val_MemberEmailRequired");
  /// <summary>Localized validation resource: Val_MemberIdRequired.</summary>
  public static string Val_MemberIdRequired => ValidationMessage("Val_MemberIdRequired");
  /// <summary>Localized validation resource: Val_MemberInfoIdRequired.</summary>
  public static string Val_MemberInfoIdRequired => ValidationMessage("Val_MemberInfoIdRequired");
  /// <summary>Localized validation resource: Val_MemberNickNameRequired.</summary>
  public static string Val_MemberNickNameRequired => ValidationMessage("Val_MemberNickNameRequired");
  /// <summary>Localized validation resource: Val_MemberRatingRequired.</summary>
  public static string Val_MemberRatingRequired => ValidationMessage("Val_MemberRatingRequired");
  /// <summary>Localized validation resource: Val_MemberRealAuthRange.</summary>
  public static string Val_MemberRealAuthRange => ValidationMessage("Val_MemberRealAuthRange");
  /// <summary>Localized validation resource: Val_MemberRealAuthRequired.</summary>
  public static string Val_MemberRealAuthRequired => ValidationMessage("Val_MemberRealAuthRequired");
  /// <summary>Localized validation resource: Val_MemberRecommendRequired.</summary>
  public static string Val_MemberRecommendRequired => ValidationMessage("Val_MemberRecommendRequired");
  /// <summary>Localized validation resource: Val_MemberSexRange.</summary>
  public static string Val_MemberSexRange => ValidationMessage("Val_MemberSexRange");
  /// <summary>Localized validation resource: Val_MemberSexRequired.</summary>
  public static string Val_MemberSexRequired => ValidationMessage("Val_MemberSexRequired");
  /// <summary>Localized validation resource: Val_MemberStatusRange.</summary>
  public static string Val_MemberStatusRange => ValidationMessage("Val_MemberStatusRange");
  /// <summary>Localized validation resource: Val_MemberStatusRequired.</summary>
  public static string Val_MemberStatusRequired => ValidationMessage("Val_MemberStatusRequired");
  /// <summary>Localized validation resource: Val_MenuDescriptionMaxLength.</summary>
  public static string Val_MenuDescriptionMaxLength => ValidationMessage("Val_MenuDescriptionMaxLength");
  /// <summary>Localized validation resource: Val_MenuExternalUrlMaxLength.</summary>
  public static string Val_MenuExternalUrlMaxLength => ValidationMessage("Val_MenuExternalUrlMaxLength");
  /// <summary>Localized validation resource: Val_MenuHiddenRange.</summary>
  public static string Val_MenuHiddenRange => ValidationMessage("Val_MenuHiddenRange");
  /// <summary>Localized validation resource: Val_MenuIconRequired.</summary>
  public static string Val_MenuIconRequired => ValidationMessage("Val_MenuIconRequired");
  /// <summary>Localized validation resource: Val_MenuIdRequired.</summary>
  public static string Val_MenuIdRequired => ValidationMessage("Val_MenuIdRequired");
  /// <summary>Localized validation resource: Val_MenuLocaleMaxLength.</summary>
  public static string Val_MenuLocaleMaxLength => ValidationMessage("Val_MenuLocaleMaxLength");
  /// <summary>Localized validation resource: Val_MenuPathMaxLength.</summary>
  public static string Val_MenuPathMaxLength => ValidationMessage("Val_MenuPathMaxLength");
  /// <summary>Localized validation resource: Val_MenuPathMaxLength255.</summary>
  public static string Val_MenuPathMaxLength255 => ValidationMessage("Val_MenuPathMaxLength255");
  /// <summary>Localized validation resource: Val_MenuPathMinLength1.</summary>
  public static string Val_MenuPathMinLength1 => ValidationMessage("Val_MenuPathMinLength1");
  /// <summary>Localized validation resource: Val_MenuRedirectMaxLength.</summary>
  public static string Val_MenuRedirectMaxLength => ValidationMessage("Val_MenuRedirectMaxLength");
  /// <summary>Localized validation resource: Val_MenuSubTitleMaxLength.</summary>
  public static string Val_MenuSubTitleMaxLength => ValidationMessage("Val_MenuSubTitleMaxLength");
  /// <summary>Localized validation resource: Val_MenuSubTitleMinLength.</summary>
  public static string Val_MenuSubTitleMinLength => ValidationMessage("Val_MenuSubTitleMinLength");
  /// <summary>Localized validation resource: Val_MenuTitleMaxLength.</summary>
  public static string Val_MenuTitleMaxLength => ValidationMessage("Val_MenuTitleMaxLength");
  /// <summary>Localized validation resource: Val_MenuTitleMinLength.</summary>
  public static string Val_MenuTitleMinLength => ValidationMessage("Val_MenuTitleMinLength");
  /// <summary>Localized validation resource: Val_MenuTitleMinLength1.</summary>
  public static string Val_MenuTitleMinLength1 => ValidationMessage("Val_MenuTitleMinLength1");
  /// <summary>Localized validation resource: Val_MenuTitleRequired.</summary>
  public static string Val_MenuTitleRequired => ValidationMessage("Val_MenuTitleRequired");
  /// <summary>Localized validation resource: Val_MinLength.</summary>
  public static string Val_MinLength => ValidationMessage("Val_MinLength");
  /// <summary>Localized validation resource: Val_NickNameRequired.</summary>
  public static string Val_NickNameRequired => ValidationMessage("Val_NickNameRequired");
  /// <summary>Localized validation resource: Val_NumberRequired.</summary>
  public static string Val_NumberRequired => ValidationMessage("Val_NumberRequired");
  /// <summary>Localized validation resource: Val_PasswordLength.</summary>
  public static string Val_PasswordLength => ValidationMessage("Val_PasswordLength");
  /// <summary>Localized validation resource: Val_PermissionCodeMaxLength.</summary>
  public static string Val_PermissionCodeMaxLength => ValidationMessage("Val_PermissionCodeMaxLength");
  /// <summary>Localized validation resource: Val_PermissionCodeMaxLength50.</summary>
  public static string Val_PermissionCodeMaxLength50 => ValidationMessage("Val_PermissionCodeMaxLength50");
  /// <summary>Localized validation resource: Val_PermissionCodeRequired.</summary>
  public static string Val_PermissionCodeRequired => ValidationMessage("Val_PermissionCodeRequired");
  /// <summary>Localized validation resource: Val_PermissionIdRequired.</summary>
  public static string Val_PermissionIdRequired => ValidationMessage("Val_PermissionIdRequired");
  /// <summary>Localized validation resource: Val_PermissionNameMaxLength.</summary>
  public static string Val_PermissionNameMaxLength => ValidationMessage("Val_PermissionNameMaxLength");
  /// <summary>Localized validation resource: Val_PermissionNameMaxLength100.</summary>
  public static string Val_PermissionNameMaxLength100 => ValidationMessage("Val_PermissionNameMaxLength100");
  /// <summary>Localized validation resource: Val_PermissionNameRequired.</summary>
  public static string Val_PermissionNameRequired => ValidationMessage("Val_PermissionNameRequired");
  /// <summary>Localized validation resource: Val_PermissionStatus01.</summary>
  public static string Val_PermissionStatus01 => ValidationMessage("Val_PermissionStatus01");
  /// <summary>Localized validation resource: Val_PermissionTypeRange.</summary>
  public static string Val_PermissionTypeRange => ValidationMessage("Val_PermissionTypeRange");
  /// <summary>Localized validation resource: Val_PermissionTypeRange13.</summary>
  public static string Val_PermissionTypeRange13 => ValidationMessage("Val_PermissionTypeRange13");
  /// <summary>Localized validation resource: Val_PermissionTypeRequired.</summary>
  public static string Val_PermissionTypeRequired => ValidationMessage("Val_PermissionTypeRequired");
  /// <summary>Localized validation resource: Val_PostDescriptionMaxLength.</summary>
  public static string Val_PostDescriptionMaxLength => ValidationMessage("Val_PostDescriptionMaxLength");
  /// <summary>Localized validation resource: Val_PostNameMaxLength.</summary>
  public static string Val_PostNameMaxLength => ValidationMessage("Val_PostNameMaxLength");
  /// <summary>Localized validation resource: Val_PostNameMinLength.</summary>
  public static string Val_PostNameMinLength => ValidationMessage("Val_PostNameMinLength");
  /// <summary>Localized validation resource: Val_PostNameRequired.</summary>
  public static string Val_PostNameRequired => ValidationMessage("Val_PostNameRequired");
  /// <summary>Localized validation resource: Val_PostStatusRange.</summary>
  public static string Val_PostStatusRange => ValidationMessage("Val_PostStatusRange");
  /// <summary>Localized validation resource: Val_Range.</summary>
  public static string Val_Range => ValidationMessage("Val_Range");
  /// <summary>Localized validation resource: Val_ReasonCodeRequired.</summary>
  public static string Val_ReasonCodeRequired => ValidationMessage("Val_ReasonCodeRequired");
  /// <summary>Localized validation resource: Val_RequestBodyRequired.</summary>
  public static string Val_RequestBodyRequired => ValidationMessage("Val_RequestBodyRequired");
  /// <summary>Localized validation resource: Val_ReviewStatusRequired.</summary>
  public static string Val_ReviewStatusRequired => ValidationMessage("Val_ReviewStatusRequired");
  /// <summary>Localized validation resource: Val_RoleIdRequired.</summary>
  public static string Val_RoleIdRequired => ValidationMessage("Val_RoleIdRequired");
  /// <summary>Localized validation resource: Val_RoleNameMaxLength.</summary>
  public static string Val_RoleNameMaxLength => ValidationMessage("Val_RoleNameMaxLength");
  /// <summary>Localized validation resource: Val_RoleNameMaxLength255.</summary>
  public static string Val_RoleNameMaxLength255 => ValidationMessage("Val_RoleNameMaxLength255");
  /// <summary>Localized validation resource: Val_RoleNameMinLength.</summary>
  public static string Val_RoleNameMinLength => ValidationMessage("Val_RoleNameMinLength");
  /// <summary>Localized validation resource: Val_RoleNameRequired.</summary>
  public static string Val_RoleNameRequired => ValidationMessage("Val_RoleNameRequired");
  /// <summary>Localized validation resource: Val_SortOrderRange.</summary>
  public static string Val_SortOrderRange => ValidationMessage("Val_SortOrderRange");
  /// <summary>Localized validation resource: Val_SortRange100.</summary>
  public static string Val_SortRange100 => ValidationMessage("Val_SortRange100");
  /// <summary>Localized validation resource: Val_StateRange01.</summary>
  public static string Val_StateRange01 => ValidationMessage("Val_StateRange01");
  /// <summary>Localized validation resource: Val_StatusRange.</summary>
  public static string Val_StatusRange => ValidationMessage("Val_StatusRange");
  /// <summary>Localized validation resource: Val_StatusRange01.</summary>
  public static string Val_StatusRange01 => ValidationMessage("Val_StatusRange01");
  /// <summary>Localized validation resource: Val_StatusRange01Num.</summary>
  public static string Val_StatusRange01Num => ValidationMessage("Val_StatusRange01Num");
  /// <summary>Localized validation resource: Val_StringLength.</summary>
  public static string Val_StringLength => ValidationMessage("Val_StringLength");
  /// <summary>Localized validation resource: Val_TargetUserIdRequired.</summary>
  public static string Val_TargetUserIdRequired => ValidationMessage("Val_TargetUserIdRequired");
  /// <summary>Localized validation resource: Val_TaskIdRequired.</summary>
  public static string Val_TaskIdRequired => ValidationMessage("Val_TaskIdRequired");
  /// <summary>Localized validation resource: Val_TenancyIdRequired.</summary>
  public static string Val_TenancyIdRequired => ValidationMessage("Val_TenancyIdRequired");
  /// <summary>Localized validation resource: Val_TenancyNameMaxLength.</summary>
  public static string Val_TenancyNameMaxLength => ValidationMessage("Val_TenancyNameMaxLength");
  /// <summary>Localized validation resource: Val_TenancyNameMinLength.</summary>
  public static string Val_TenancyNameMinLength => ValidationMessage("Val_TenancyNameMinLength");
  /// <summary>Localized validation resource: Val_TenancyNameRequired.</summary>
  public static string Val_TenancyNameRequired => ValidationMessage("Val_TenancyNameRequired");
  /// <summary>Localized validation resource: Val_TranslateKeyMaxLength.</summary>
  public static string Val_TranslateKeyMaxLength => ValidationMessage("Val_TranslateKeyMaxLength");
  /// <summary>Localized validation resource: Val_TranslateKeyMinLength.</summary>
  public static string Val_TranslateKeyMinLength => ValidationMessage("Val_TranslateKeyMinLength");
  /// <summary>Localized validation resource: Val_TranslateKeyRequired.</summary>
  public static string Val_TranslateKeyRequired => ValidationMessage("Val_TranslateKeyRequired");
  /// <summary>Localized validation resource: Val_TranslateNameMaxLength.</summary>
  public static string Val_TranslateNameMaxLength => ValidationMessage("Val_TranslateNameMaxLength");
  /// <summary>Localized validation resource: Val_TranslateNameMinLength.</summary>
  public static string Val_TranslateNameMinLength => ValidationMessage("Val_TranslateNameMinLength");
  /// <summary>Localized validation resource: Val_TranslateNameRequired.</summary>
  public static string Val_TranslateNameRequired => ValidationMessage("Val_TranslateNameRequired");
  /// <summary>Localized validation resource: Val_TranslateValueMaxLength.</summary>
  public static string Val_TranslateValueMaxLength => ValidationMessage("Val_TranslateValueMaxLength");
  /// <summary>Localized validation resource: Val_TranslateValueMinLength.</summary>
  public static string Val_TranslateValueMinLength => ValidationMessage("Val_TranslateValueMinLength");
  /// <summary>Localized validation resource: Val_TranslateValueRequired.</summary>
  public static string Val_TranslateValueRequired => ValidationMessage("Val_TranslateValueRequired");
  /// <summary>Localized validation resource: Val_TypeInvalid.</summary>
  public static string Val_TypeInvalid => ValidationMessage("Val_TypeInvalid");
  /// <summary>Localized validation resource: Val_UserNameLength.</summary>
  public static string Val_UserNameLength => ValidationMessage("Val_UserNameLength");
  /// <summary>Localized validation resource: Val_UserNameRequired.</summary>
  public static string Val_UserNameRequired => ValidationMessage("Val_UserNameRequired");
  /// <summary>Localized validation resource: Val_ValueMaxLength.</summary>
  public static string Val_ValueMaxLength => ValidationMessage("Val_ValueMaxLength");
  /// <summary>Localized validation resource: Val_ValuesMustMatch.</summary>
  public static string Val_ValuesMustMatch => ValidationMessage("Val_ValuesMustMatch");
  /// <summary>Localized validation resource: Val_VerifyUrlRequired.</summary>
  public static string Val_VerifyUrlRequired => ValidationMessage("Val_VerifyUrlRequired");
  /// <summary>Localized validation resource: accountProtectedDeviceRequired.</summary>
  public static string accountProtectedDeviceRequired => ValidationMessage("accountProtectedDeviceRequired");
  /// <summary>Localized validation resource: emailVerificationRequired.</summary>
  public static string emailVerificationRequired => ValidationMessage("emailVerificationRequired");
  /// <summary>Localized validation resource: giftPriceOrCountInvalid.</summary>
  public static string giftPriceOrCountInvalid => ValidationMessage("giftPriceOrCountInvalid");
  /// <summary>Localized validation resource: giftRequestIdConflict.</summary>
  public static string giftRequestIdConflict => ValidationMessage("giftRequestIdConflict");
  /// <summary>Localized validation resource: giftRequestIdInvalid.</summary>
  public static string giftRequestIdInvalid => ValidationMessage("giftRequestIdInvalid");
  /// <summary>Localized validation resource: ledgerKindInvalid.</summary>
  public static string ledgerKindInvalid => ValidationMessage("ledgerKindInvalid");
  /// <summary>Localized validation resource: oldPayPasswordIncorrect.</summary>
  public static string oldPayPasswordIncorrect => ValidationMessage("oldPayPasswordIncorrect");
  /// <summary>Localized validation resource: passwordMinLength.</summary>
  public static string passwordMinLength => ValidationMessage("passwordMinLength");
  /// <summary>Localized validation resource: payPasswordMinLength.</summary>
  public static string payPasswordMinLength => ValidationMessage("payPasswordMinLength");
  /// <summary>Localized validation resource: profileHiddenFromViewer.</summary>
  public static string profileHiddenFromViewer => ValidationMessage("profileHiddenFromViewer");
  /// <summary>Localized validation resource: sameGenderProfileRestricted.</summary>
  public static string sameGenderProfileRestricted => ValidationMessage("sameGenderProfileRestricted");
  /// <summary>Localized validation resource: storePurchaseVerificationFailed.</summary>
  public static string storePurchaseVerificationFailed => ValidationMessage("storePurchaseVerificationFailed");
  /// <summary>Localized validation resource: withdrawalReasonRequired.</summary>
  public static string withdrawalReasonRequired => ValidationMessage("withdrawalReasonRequired");
  /// <summary>Localized validation resource: withdrawalStatusTransitionInvalid.</summary>
  public static string withdrawalStatusTransitionInvalid => ValidationMessage("withdrawalStatusTransitionInvalid");
  /// <summary>Localized validation resource: Val_ContactRequired.</summary>
  public static string Val_ContactRequired => ValidationMessage("Val_ContactRequired");
  /// <summary>Localized validation resource: Val_CountryCurrencyCodeRequired.</summary>
  public static string Val_CountryCurrencyCodeRequired => ValidationMessage("Val_CountryCurrencyCodeRequired");
  /// <summary>Localized validation resource: Val_CountryExchangeRateRequired.</summary>
  public static string Val_CountryExchangeRateRequired => ValidationMessage("Val_CountryExchangeRateRequired");
  /// <summary>Localized validation resource: Val_NameRequired.</summary>
  public static string Val_NameRequired => ValidationMessage("Val_NameRequired");
  /// <summary>Localized validation resource: Val_PageContentRequired.</summary>
  public static string Val_PageContentRequired => ValidationMessage("Val_PageContentRequired");
  /// <summary>Localized validation resource: Val_PageNameMaxLength.</summary>
  public static string Val_PageNameMaxLength => ValidationMessage("Val_PageNameMaxLength");
  /// <summary>Localized validation resource: Val_PageNameMinLength.</summary>
  public static string Val_PageNameMinLength => ValidationMessage("Val_PageNameMinLength");
  /// <summary>Localized validation resource: Val_PageNameRequired.</summary>
  public static string Val_PageNameRequired => ValidationMessage("Val_PageNameRequired");
  /// <summary>Localized validation resource: Val_PagePathRequired.</summary>
  public static string Val_PagePathRequired => ValidationMessage("Val_PagePathRequired");
  /// <summary>Localized validation resource: Val_PageTypeRange.</summary>
  public static string Val_PageTypeRange => ValidationMessage("Val_PageTypeRange");
  /// <summary>Localized validation resource: Val_WithdrawFeeRateRequired.</summary>
  public static string Val_WithdrawFeeRateRequired => ValidationMessage("Val_WithdrawFeeRateRequired");
}
