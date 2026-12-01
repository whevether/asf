using ASF.Application.DTO;
using System.Threading.Tasks;
using ASF.Domain.Values;
using ASF.Internal.Results;

namespace ASF.Domain.Services;

/// <summary>
///   账户登录服务
/// </summary>
public interface IAccountLoginService
{
    /// <summary>
    ///   使用用户名登录
    /// </summary>
    /// <param name="username">账户账号</param>
    /// <param name="tenancyId">租户id</param>
    /// <param name="password">账户密码</param>
    /// <param name="ip">登录IP</param>
    /// <returns></returns>
    Task<Result<AccessTokenResponseDto>> LoginByUsername(string username, long tenancyId, string password, string ip);

    /// <summary>
    ///   使用邮箱登录账户
    /// </summary>
    /// <param name="email">邮箱地址</param>
    /// <param name="tenancyId"></param>
    /// <param name="password">账户密码</param>
    /// <param name="ip">登录IP</param>
    /// <returns></returns>
    Task<Result<AccessTokenResponseDto>> LoginByEmail(string email, long tenancyId, string password, string ip);

    /// <summary>
    ///   使用手机登录账户
    /// </summary>
    /// <param name="telphone">手机号码</param>
    /// <param name="tenancyId">租户id</param>
    /// <param name="password">账户密码</param>
    /// <param name="ip">登录IP</param>
    /// <returns></returns>
    Task<Result<AccessTokenResponseDto>> LoginByTelephone(PhoneNumber telphone, long tenancyId, string password, string ip);
}