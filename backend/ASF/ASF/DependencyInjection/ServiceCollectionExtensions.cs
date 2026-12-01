using System;
using System.ComponentModel.DataAnnotations;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text.Json.Serialization;
using ASF.DependencyInjection;
using ASF.Internal.Filters;
using ASF.Internal.DataAnnotations;
using ASF.Internal.Json;
using ASF.Resources;
using Microsoft.AspNetCore.Http;
using Microsoft.OpenApi;

namespace Microsoft.Extensions.DependencyInjection;

/// <summary>
///   服务扩展
/// </summary>
public static class ServiceCollectionExtensions
{
    /// <summary>
    ///   添加ASF框架
    /// </summary>
    /// <param name="services"></param>
    /// <param name="startupAction"></param>
    /// <returns></returns>
    public static IServiceCollection AddASF(this IServiceCollection services, Action<ASFBuilder> startupAction)
  {
    services.AddSingleton<IHttpContextAccessor, HttpContextAccessor>();
    //swagger
    services.AddSwaggerGen(c =>
    {
      c.SwaggerDoc("v1", new OpenApiInfo { Title = "asf", Version = "v1" });
      c.UseOneOfForPolymorphism();
      c.SelectSubTypesUsing(type => type.GetCustomAttributes<JsonDerivedTypeAttribute>()
        .Select(attribute => attribute.DerivedType));

      var xmlFile = $"{Assembly.GetExecutingAssembly().GetName().Name}.xml";
      var xmlPath = Path.Combine(AppContext.BaseDirectory, xmlFile);
      c.IncludeXmlComments(xmlPath);
      c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
      {
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT"
      });

      c.AddSecurityRequirement((doc) => new OpenApiSecurityRequirement
      {
        [new OpenApiSecuritySchemeReference("bearer", doc)] = []
      });
    });
    services.AddMvcCore().AddApplicationPart(typeof(ASFBuilder).Assembly).AddApiExplorer();
    services.AddControllers(options =>
    {
      options.Filters.Add(new ValidationActionFilter()); // 添加全局请求拦截
      options.Filters.Add(new AcceptLanguageActionFilter { Order = int.MinValue }); // 在校验输出前设置语言
      options.Filters.Add(new LocalizedResponseFilter());
      options.ModelMetadataDetailsProviders.Add(new LocalizedValidationMetadataProvider());
      var messages = options.ModelBindingMessageProvider;
      messages.SetAttemptedValueIsInvalidAccessor((value, name) => SharedResource.Val_InvalidValue);
      messages.SetNonPropertyAttemptedValueIsInvalidAccessor(value => SharedResource.Val_InvalidValue);
      messages.SetUnknownValueIsInvalidAccessor(name => SharedResource.Val_InvalidValue);
      messages.SetNonPropertyUnknownValueIsInvalidAccessor(() => SharedResource.Val_InvalidValue);
      messages.SetValueIsInvalidAccessor(value => SharedResource.Val_InvalidValue);
      messages.SetValueMustNotBeNullAccessor(value => SharedResource.Val_FieldRequired);
      messages.SetMissingBindRequiredValueAccessor(name => SharedResource.Val_FieldRequired);
      messages.SetMissingKeyOrValueAccessor(() => SharedResource.Val_FieldRequired);
      messages.SetMissingRequestBodyRequiredValueAccessor(() => SharedResource.Val_RequestBodyRequired);
      messages.SetValueMustBeANumberAccessor(name => SharedResource.Val_NumberRequired);
      messages.SetNonPropertyValueMustBeANumberAccessor(() => SharedResource.Val_NumberRequired);
      options.EnableEndpointRouting = false;
    }).AddDataAnnotationsLocalization(options =>
    {
      options.DataAnnotationLocalizerProvider = (type, factory) => factory.Create(typeof(SharedResource));
    }).AddJsonOptions(opt =>
    {
      opt.AllowInputFormatterExceptionMessages = false;
      var src = AsfJson.Default;
      opt.JsonSerializerOptions.PropertyNamingPolicy = src.PropertyNamingPolicy;
      opt.JsonSerializerOptions.PropertyNameCaseInsensitive = src.PropertyNameCaseInsensitive;
      foreach (var converter in src.Converters)
        opt.JsonSerializerOptions.Converters.Add(converter);
    });
    services.AddASFCore(startupAction);
    return services;
  }


    /// <summary>
    ///   添加ASF核心服务
    /// </summary>
    /// <param name="services"></param>
    /// <param name="startupAction">ASF启动配置函数</param>
    /// <returns></returns>
    internal static IServiceCollection AddASFCore(this IServiceCollection services, Action<ASFBuilder> startupAction)
  {
    var builder = new ASFBuilder(services);
    startupAction?.Invoke(builder);
    builder.Build();
    return services;
  }
}
