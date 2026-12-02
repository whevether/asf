using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Net.Http;
using ASF.Internal.Results;
using System.Linq;
using System.Net;
using System.Security.Claims;
using System.Text;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using ASF.Domain.Values;
using ASF.Internal.Json;
using Microsoft.IdentityModel.Tokens;

namespace ASF.Internal.Security;

/// <summary>
///   辅助方法
/// </summary>
public static class Helper
{
  /// <summary>
  ///   获取 IP 属地，查询失败时使用默认文案。
  /// </summary>
  public static async Task<string> GetIpLocationAsync(IHttpClientFactory factory, string ip)
  {
    if (!IPAddress.TryParse(ip, out var address))
      return ResultMessage.Localize("locationUnknown");

    if (address.IsIPv4MappedToIPv6)
      address = address.MapToIPv4();
    if (IPAddress.IsLoopback(address))
      return ResultMessage.Localize("locationLocal");

    using var client = factory.CreateClient();
    client.Timeout = TimeSpan.FromSeconds(3);
    try
    {
      var json = await client.GetStringAsync($"http://ip-api.com/json/{address}");
      var value = json.ReadToObject<IpConvertValue>();
      if (value?.Status == "success")
        return $"{value.Country},{value.RegionName},{value.City}";
    }
    catch (HttpRequestException) { }
    catch (OperationCanceledException) { }
    catch (System.Text.Json.JsonException) { }

    return ResultMessage.Localize("locationUnknown");
  }

	/// <summary>
	///   生成一个新的 Token
	/// </summary>
	/// <param name="identity">认证信息</param>
	/// <param name="time">过期时间</param>
	/// <returns>表示生成新的Token的任务</returns>
	public static async Task<string> GenerateTokenAsync(ClaimsIdentity identity, long time)
  {
    return await Task.Run(() =>
    {
      var handler = new JwtSecurityTokenHandler();

      // 签发时间
      var issuedAt = DateTime.UtcNow;

      var securityToken = handler.CreateToken(new SecurityTokenDescriptor
      {
        IssuedAt = issuedAt,
        Claims = new Dictionary<string, object>
        {
          [JwtRegisteredClaimNames.Jti] = Guid.NewGuid().ToString("N")
        },
        Issuer = "asf",
        Audience = "asf",
        SigningCredentials = new SigningCredentials(RSA.RSAPrivateKey, SecurityAlgorithms.RsaSha256Signature),
        Subject = identity,
        // 到期时间
        Expires = issuedAt.AddSeconds(time)
      });
      return handler.WriteToken(securityToken);
    });
  }

	/// <summary>token 用途声明：refresh token 带 token_use=refresh，不能当访问 token 使用。</summary>
	public const string TokenUseClaim = "token_use";

	/// <summary>token 版本声明，对应 asf_user.token_version。</summary>
	public const string TokenVersionClaim = "tv";

	/// <summary>生成 refresh token（带 token_use=refresh，鉴权时会被拒绝）。</summary>
	public static Task<string> GenerateRefreshTokenAsync(ClaimsIdentity identity, long time)
  {
    var refresh = identity.Clone();
    refresh.AddClaim(new Claim(TokenUseClaim, "refresh"));
    return GenerateTokenAsync(refresh, time);
  }

	/// <summary>
	///   序列化
	/// </summary>
	/// <param name="obj"></param>
	/// <returns></returns>
	public static string WriteFromObject(this object obj)
  {
    return AsfJson.Serialize(obj);
  }

	/// <summary>
	///   反序列化
	/// </summary>
	/// <param name="json"></param>
	/// <returns></returns>
	public static JsonObject ReadToObject(this string json)
  {
    return JsonNode.Parse(json) as JsonObject;
  }

	/// <summary>
	///   泛型反序列化
	/// </summary>
	/// <param name="json"></param>
	/// <typeparam name="T"></typeparam>
	/// <returns></returns>
	public static T ReadToObject<T>(this string json) where T : class
  {
    return AsfJson.Deserialize<T>(json);
  }

	/// <summary>
	///   字符串转数组
	/// </summary>
	/// <param name="data"></param>
	/// <returns></returns>
	public static List<string> SpitArray(this string data)
  {
    if (string.IsNullOrEmpty(data))
      return new List<string>();
    return data.Split(new[] { ',' }, StringSplitOptions.None).ToList();
  }

	/// <summary>
	///   隐藏敏感信息
	/// </summary>
	/// <param name="info">信息实体</param>
	/// <param name="left">左边保留的字符数</param>
	/// <param name="right">右边保留的字符数</param>
	/// <param name="basedOnLeft">当长度异常时，是否显示左边 </param>
	/// <returns></returns>
	public static string HideSensitiveInfo(this string info, int left, int right, bool basedOnLeft = true)
  {
    if (string.IsNullOrEmpty(info)) return "";
    var sbText = new StringBuilder();
    var hiddenCharCount = info.Length - left - right;
    if (hiddenCharCount > 0)
    {
      string prefix = info.Substring(0, left), suffix = info.Substring(info.Length - right);
      sbText.Append(prefix);
      for (var i = 0; i < hiddenCharCount; i++) sbText.Append("*");
      sbText.Append(suffix);
    }
    else
    {
      if (basedOnLeft)
      {
        if (info.Length > left && left > 0)
          sbText.Append(info.Substring(0, left) + "****");
        else
          sbText.Append(info.Substring(0, 1) + "****");
      }
      else
      {
        if (info.Length > right && right > 0)
          sbText.Append("****" + info.Substring(info.Length - right));
        else
          sbText.Append("****" + info.Substring(info.Length - 1));
      }
    }

    return sbText.ToString();
  }

	/// <summary>
	///   隐藏敏感信息
	/// </summary>
	/// <param name="info">信息</param>
	/// <param name="sublen">信息总长与左子串（或右子串）的比例</param>
	/// <param name="basedOnLeft">当长度异常时，是否显示左边，默认true，默认显示左边</param>
	/// <code>true</code>
	/// 显示左边，
	/// <code>false</code>
	/// 显示右边
	/// <returns></returns>
	public static string HideSensitiveInfo(this string info, int sublen = 3, bool basedOnLeft = true)
  {
    if (string.IsNullOrEmpty(info)) return "";
    if (sublen <= 1) sublen = 3;
    var subLength = info.Length / sublen;
    if (subLength > 0 && info.Length > subLength * 2)
    {
      string prefix = info.Substring(0, subLength), suffix = info.Substring(info.Length - subLength);
      return prefix + "****" + suffix;
    }

    if (basedOnLeft)
    {
      var prefix = subLength > 0 ? info.Substring(0, subLength) : info.Substring(0, 1);
      return prefix + "****";
    }

    {
      var suffix = subLength > 0 ? info.Substring(info.Length - subLength) : info.Substring(info.Length - 1);
      return "****" + suffix;
    }
  }

	/// <summary>
	///   隐藏邮件详情
	/// </summary>
	/// <param name="email">邮件地址</param>
	/// <param name="left">邮件头保留字符个数，默认值设置为3</param>
	/// <returns></returns>
	public static string HideEmailDetails(this string email, int left = 3)
  {
    if (string.IsNullOrEmpty(email)) return "";
    if (Regex.IsMatch(email, @"\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*")) //如果是邮件地址
    {
      var suffixLen = email.Length - email.LastIndexOf('@');
      return HideSensitiveInfo(email, left, suffixLen, false);
    }

    return HideSensitiveInfo(email);
  }

	/// <summary>
	///   解析版本
	/// </summary>
	/// <param name="version"></param>
	/// <returns></returns>
	public static int ParseVersion(this string version)
  {
    var sp = version.Split('.');
    var num = "";
    foreach (var item in sp) num = num + item.PadLeft(2, '0');
    return int.Parse(num);
  }
}