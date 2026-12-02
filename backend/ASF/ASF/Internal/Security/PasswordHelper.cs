using System;
using ASF.Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace ASF.Internal.Security;

/// <summary>
///   生成和验证 ASP.NET Core Identity 密码哈希。
/// </summary>
internal static class PasswordHelper
{
  private static readonly PasswordHasher<Account> Hasher = new();

  public static string Hash(Account account, string password) => Hasher.HashPassword(account, password);

  public static PasswordVerificationResult Verify(Account account, string password)
  {
    if (string.IsNullOrEmpty(account.Password) || password == null)
      return PasswordVerificationResult.Failed;

    try
    {
      return Hasher.VerifyHashedPassword(account, account.Password, password);
    }
    catch (FormatException)
    {
      return PasswordVerificationResult.Failed;
    }
  }
}
