using System.Text.RegularExpressions;

namespace System;

/// <summary>
///   验证帮助根据扩展类
/// </summary>
public static class ValidationHelperExtensions
{
    /// <summary>
    ///   验证是否为email
    /// </summary>
    /// <param name="value"></param>
    /// <returns></returns>
    public static bool IsEmail(this string value)
  {
    var _regex = @"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$";
    var reg = new Regex(_regex);
    if (!reg.IsMatch(value))
      return false;
    return true;
  }
}