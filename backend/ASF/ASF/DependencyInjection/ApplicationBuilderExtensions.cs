using System.Threading.Tasks;
using ASF.Internal.Results;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace Microsoft.AspNetCore.Builder;

/// <summary>
///   asf 中间件扩展
/// </summary>
public static class ApplicationBuilderExtensions
{
    /// <summary>
    ///   asf 中间件
    /// </summary>
    /// <param name="app"></param>
    /// <returns></returns>
    public static IApplicationBuilder UseASF(this IApplicationBuilder app)
  {
    ResultMessage.Configure(app.ApplicationServices);
    var locOptions = app.ApplicationServices.GetService<IOptions<RequestLocalizationOptions>>();
    app.UseRequestLocalization(locOptions.Value);
    app.Use(async (context, next) =>
    {
      var responseLanguage = System.Globalization.CultureInfo.CurrentUICulture.Name;
      context.Response.OnStarting(() =>
      {
        context.Response.Headers.ContentLanguage = responseLanguage;
        return Task.CompletedTask;
      });
      await next();
    });
    return app.UseASFMiddleware();
  }
}
