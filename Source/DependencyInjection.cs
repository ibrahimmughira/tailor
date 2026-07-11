using Application.App.Middleware;
using Microsoft.AspNetCore.Localization;
using System.Globalization;
using System.Text.Json.Serialization;

namespace Application.App
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddServerServices(this IServiceCollection services)
        {
            #region Auth Services
            services.AddScoped<JwtRefreshMiddleware>();
            #endregion

            services.AddEndpointsApiExplorer();

            return services;

        }
    }
}
