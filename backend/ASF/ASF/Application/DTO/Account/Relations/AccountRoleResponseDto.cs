using System.Text.Json.Serialization;
namespace ASF.Application.DTO;
/// <summary>Role list and detail contracts preserve their existing identifier representations.</summary>
[JsonPolymorphic]
[JsonDerivedType(typeof(AccountRoleDetailResponseDto))]
[JsonDerivedType(typeof(AccountRoleSummaryResponseDto))]
public abstract class AccountRoleResponseDto
{
}
