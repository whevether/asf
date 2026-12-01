using System;
using System.Linq;
using System.Security.Claims;

namespace ASF.Internal.Utils;

/// <summary>
///   ClaimsPrincipal 扩展类
/// </summary>
public static class ClaimsPrincipalExtension
{
  /// <summary>
  ///   账户Id（后台管理员雪花 long）
  /// </summary>
  public static long UserId(this ClaimsPrincipal principal)
  {
    var sub = principal.FindFirst("sub")?.Value;
    if (string.IsNullOrEmpty(sub))
      sub = principal.FindFirst(ClaimTypes.NameIdentifier)?.Value;
    if (string.IsNullOrEmpty(sub))
      return 0;
    return Convert.ToInt64(sub);
  }

  /// <summary>
  ///   会员 Id（int，MemberController 专用）
  /// </summary>
  public static int MemberId(this ClaimsPrincipal principal)
  {
    var sub = principal.FindFirst("sub")?.Value;
    if (string.IsNullOrEmpty(sub))
      sub = principal.FindFirst(ClaimTypes.NameIdentifier)?.Value;
    if (string.IsNullOrEmpty(sub) || !int.TryParse(sub, out var id))
      return 0;
    return id;
  }

  /// <summary>
  ///   名称
  /// </summary>
  /// <param name="principal"></param>
  /// <returns></returns>
  public static string Name(this ClaimsPrincipal principal)
  {
    return principal.FindFirst("name")?.Value;
  }

  /// <summary>
  ///   昵称
  /// </summary>
  /// <param name="principal"></param>
  /// <returns></returns>
  public static string NickName(this ClaimsPrincipal principal)
  {
    return principal.FindFirst("nickname")?.Value;
  }

  /// <summary>
  ///   租户id
  /// </summary>
  /// <param name="principal"></param>
  /// <returns></returns>
  public static string TenancyId(this ClaimsPrincipal principal)
  {
    return principal.FindFirst("tenancy_id")?.Value;
  }

  /// <summary>
  ///   是否为超级管理员角色
  /// </summary>
  /// <param name="principal"></param>
  /// <returns></returns>
  public static bool IsSuperRole(this ClaimsPrincipal principal)
  {
    return principal.Claims.Any(w => w.Type == ClaimTypes.Role && w.Value.Equals("superadmin"));
  }

  /// <summary>
  ///   是否为 C 端会员角色
  /// </summary>
  public static bool IsMember(this ClaimsPrincipal principal)
  {
    return principal.IsInRole("member");
  }

}
