using System.Net.Http;
using ASF.Application.DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Security.Principal;
using System.Threading.Tasks;
using System.Web;
using ASF.Domain.Entities;
using ASF.Domain.Values;
using ASF.Infrastructure.Repositories;
using ASF.Internal.Results;
using AutoMapper;
using ASF.Application.DtoMapper;
using ASF.Internal.Security;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.DependencyInjection;
using SecurityToken = ASF.Domain.Entities.SecurityToken;

namespace ASF.Domain.Services;

/// <summary>
///   账户登录服务
/// </summary>
public class AccountLoginService : IAccountLoginService
{
  private readonly IMapper _mapper;
  //new
  private readonly IAccountsRepository _accountsRepository;
  private readonly IMemoryCache _memoryCache;

  private readonly IServiceProvider _serviceProvider;
  private readonly int maxLoginFailedCount = 5;

  /// <summary>
  ///   账户登入服务
  /// </summary>
  /// <param name="accountsRepository"></param>
  /// <param name="memoryCache"></param>
  /// <param name="serviceProvider"></param>
  /// <param name="mapper">Application AutoMapper instance.</param>
  public AccountLoginService(
    IAccountsRepository accountsRepository,
    IMemoryCache memoryCache,
    IServiceProvider serviceProvider, IMapper mapper)
  {
    _mapper = mapper;
    _accountsRepository = accountsRepository;
    _memoryCache = memoryCache;
    _serviceProvider = serviceProvider;
  }


  /// <summary>
  ///   使用用户名登录
  /// </summary>
  /// <param name="username">账户账号</param>
  /// <param name="tenancyId">租户id</param>
  /// <param name="password">账户密码</param>
  /// <param name="ip">登录IP</param>
  /// <returns></returns>
  public async Task<Result<AccessTokenResponseDto>> LoginByUsername(string username, long tenancyId, string password, string ip)
  {
    //获取用户数据
    var account = await _accountsRepository.GetByUsernameAsync(username, tenancyId);
    if (account == null)
      return Result<AccessTokenResponseDto>.ReFailure(ResultCodes.AccountNotExist);
    //登录验证
    return await Login(account, password, ip, "UsernameAndPassword");
  }

  /// <summary>
  ///   使用邮箱登录账户
  /// </summary>
  /// <param name="email">邮箱地址</param>
  /// <param name="tenancyId"></param>
  /// <param name="password">账户密码</param>
  /// <param name="ip">登录IP</param>
  /// <returns></returns>
  public async Task<Result<AccessTokenResponseDto>> LoginByEmail(string email, long tenancyId, string password, string ip)
  {
    //获取用户数据
    var account = await _accountsRepository.GetByEamilAsync(email, tenancyId);
    if (account == null)
      return Result<AccessTokenResponseDto>.ReFailure(ResultCodes.AccountNotExist);

    //登录验证
    return await Login(account, password, ip, "EmailAndPassword");
  }

  /// <summary>
  ///   使用手机登录账户
  /// </summary>
  /// <param name="telphone">手机号码</param>
  /// <param name="tenancyId">租户id</param>
  /// <param name="password">账户密码</param>
  /// <param name="ip">登录IP</param>
  /// <returns></returns>
  public async Task<Result<AccessTokenResponseDto>> LoginByTelephone(PhoneNumber telphone, long tenancyId, string password,
    string ip)
  {
    //获取用户数据
    var account = await _accountsRepository.GetByPhoneAsync(telphone.ToString(), tenancyId);
    if (account == null)
      return Result<AccessTokenResponseDto>.ReFailure(ResultCodes.AccountNotExist);

    //登录验证
    return await Login(account, password, ip, "TelephoneAndPassword");
  }

  /// <summary>
  ///   登录用户验证
  /// </summary>
  /// <param name="account">账户</param>
  /// <param name="password">账户密码</param>
  /// <param name="ip">登录ip</param>
  /// <param name="loginType">登录方式，写入 auth_mode claim</param>
  /// <returns></returns>
  private async Task<Result<AccessTokenResponseDto>> Login(Account account, string password, string ip, string loginType)
  {
    //判断用户是否禁止登陆和密码匹配
    if (!account.IsAllowLogin())
      return Result<AccessTokenResponseDto>.ReFailure(ResultCodes.AccountNotAllowedLogin);
    //获取是否有登录失败信息
    var loginFailed = GetLoginFailedInfo(account.Username);
    if (loginFailed.FailedCount >= maxLoginFailedCount)
      return Result<AccessTokenResponseDto>.ReFailure(ResultCodes.AccountPasswordNotSameOverrun);

    if (!account.VerifyPassword(password))
    {
      loginFailed.Accumulative();
      return Result<AccessTokenResponseDto>.ReFailure(
        ResultCodes.AccountPasswordNotSame2.ToFormat((maxLoginFailedCount - loginFailed.FailedCount).ToString()));
    }

    var role = new List<string>();
    if (account.Department != null && account.Department.Role.Count > 0)
      role.AddRange(account.Department.Role.Where(role => role.IsEnabled()).Select(role => role.Name));

    if (account.Role.Count > 0) role.AddRange(account.Role.Where(role => role.IsEnabled()).Select(role => role.Name));
    var identity = new ClaimsIdentity(new GenericIdentity(HttpUtility.UrlEncode(account.Name), "AccessToken"));
    //去重复之后添加多角色
    identity.AddClaims(role.Distinct().Select(s => new Claim(ClaimTypes.Role, s)));
    // 添加账户信息
    identity.AddClaims(new[]
    {
      // new Claim(ClaimTypes.Role, role.Count > 0 ? string.Join(",",role.Distinct()) : "user"),
      new Claim("name", account.Username),
      // new Claim("nickname", HttpUtility.UrlEncode(account.Name)),
      new Claim("sub", account.Id.ToString()),
      new Claim("auth_mode", loginType),
      new Claim("tenancy_id", ((long)account.TenancyId).ToString())
    });

    var accessToken = _mapper.Map<AccessTokenResponseDto>(new RuntimeResponseMapper.TokenSource(Token: await Helper.GenerateTokenAsync(identity, 86400),
      RefreshToken: await Helper.GenerateRefreshTokenAsync(identity, 129600),
      Expired: DateTime.UtcNow.AddSeconds(86400)));
    // 判断是否存在已经拉黑的授权token
    if (!string.IsNullOrEmpty(account.Token))
      await _serviceProvider.GetRequiredService<ISecurityTokenRepository>().Add(_mapper.Map<SecurityToken>(
        new RuntimeResponseMapper.TokenRevocationSource(account.Id, account.Token, account.Expired)));
    // 判断是否存在已经拉黑的刷新token
    if (!string.IsNullOrEmpty(account.RefreshToken))
      await _serviceProvider.GetRequiredService<ISecurityTokenRepository>().Add(_mapper.Map<SecurityToken>(
        new RuntimeResponseMapper.TokenRevocationSource(account.Id, account.RefreshToken, account.Expired)));
    var clientFactory = _serviceProvider.GetRequiredService<IHttpClientFactory>();
    var location = await Helper.GetIpLocationAsync(clientFactory, ip);
    account.SetLoginInfo(accessToken.Token, accessToken.RefreshToken, accessToken.Expired, ip, location);

    var isUpdate = await _accountsRepository.Update(account);
    if (!isUpdate) return Result<AccessTokenResponseDto>.ReFailure(ResultCodes.AccountUpdateError);
    //移除登录失败记录
    RemoveLoginFailedInfo(account.Username);
    return Result<AccessTokenResponseDto>.ReSuccess(accessToken);
  }


  /// <summary>
  ///   获取登录失败信息
  /// </summary>
  /// <param name="username"></param>
  /// <returns></returns>
  private LoginFailed GetLoginFailedInfo(string username)
  {
    var key = "LOGIN_FILED_admin:" + username;
    if (_memoryCache.TryGetValue(key, out LoginFailed loginFailed)) return loginFailed;
    return _memoryCache.Set(key, new LoginFailed(username), TimeSpan.FromMinutes(30));
  }


  private void RemoveLoginFailedInfo(string username)
  {
    var key = "LOGIN_FILED_admin:" + username;
    _memoryCache.Remove(key);
  }
}
