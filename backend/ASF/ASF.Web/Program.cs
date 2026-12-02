using System;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using NLog.Web;
using Ocelot.Middleware;

namespace ASF.Web;

public class Program
{
  public static async Task Main(string[] args)
  {
    Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);

    var builder = WebApplication.CreateBuilder(args);
    builder.Configuration
      .SetBasePath(AppContext.BaseDirectory)
      .AddJsonFile("appsettings.json", optional: true, reloadOnChange: true)
      .AddJsonFile($"appsettings.{builder.Environment.EnvironmentName}.json", optional: true, reloadOnChange: true)
      .AddJsonFile("ocelot.json", optional: false, reloadOnChange: true)
      .AddEnvironmentVariables();
    builder.Logging.AddConfiguration(builder.Configuration.GetSection("Logging"));
    builder.WebHost.UseUrls("http://*:5900");
    builder.Host.UseNLog();

    var startup = new Startup(builder.Configuration, builder.Environment);
    startup.ConfigureServices(builder.Services);

    var app = builder.Build();
    startup.Configure(app, app.Environment);
    await app.UseOcelot();
    await app.RunAsync();
  }
}
