using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Consul;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace testapi1.Services;

internal sealed class ConsulRegistrationService(
  IConsulClient client,
  IServer server,
  IConfiguration configuration,
  ILogger<ConsulRegistrationService> logger) : IHostedLifecycleService
{
  private string _serviceId;

  public Task StartingAsync(CancellationToken cancellationToken) => Task.CompletedTask;
  public Task StartAsync(CancellationToken cancellationToken) => Task.CompletedTask;
  public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;
  public Task StoppedAsync(CancellationToken cancellationToken) => Task.CompletedTask;

  public async Task StartedAsync(CancellationToken cancellationToken)
  {
    var boundAddress = server.Features.Get<IServerAddressesFeature>()?.Addresses.FirstOrDefault();
    var address = boundAddress;
    if (!Uri.TryCreate(address, UriKind.Absolute, out var uri) ||
        uri.Host is "0.0.0.0" or "[::]" or "*" or "+")
    {
      var configuredHost = configuration["Ip"];
      var port = uri?.Port ?? configuration.GetValue<int>("Port");
      address = string.IsNullOrWhiteSpace(configuredHost) ? "localhost" : configuredHost;
      if (!address.Contains("://", StringComparison.Ordinal))
        address = $"http://{address}";
      uri = new UriBuilder(address) { Port = port }.Uri;
    }

    var registration = new AgentServiceRegistration
    {
      Address = uri.Host,
      ID = $"Api1Service_{uri.Port}",
      Name = "Api1Service",
      Port = uri.Port,
      Checks =
      [
        new AgentServiceCheck
        {
          Timeout = TimeSpan.FromSeconds(3),
          Interval = TimeSpan.FromSeconds(10),
          HTTP = new Uri(uri, "/health").AbsoluteUri
        }
      ]
    };

    logger.LogInformation("Registering with Consul");
    await client.Agent.ServiceDeregister(registration.ID, cancellationToken);
    await client.Agent.ServiceRegister(registration, cancellationToken);
    _serviceId = registration.ID;
  }

  public async Task StoppingAsync(CancellationToken cancellationToken)
  {
    if (_serviceId == null)
      return;

    logger.LogInformation("Deregistering from Consul");
    await client.Agent.ServiceDeregister(_serviceId, cancellationToken);
  }
}
