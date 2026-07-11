using Application.Core.IRepository;
using Application.Core.Models.Settings;
using Application.Infrastructure.Repositories;
namespace Application.App.Helpers
{
    public static class InjectServices
    {

        public static void Inject(IServiceCollection services)
        {
            #region Repositories
            services.AddScoped<IUnitOfWork, UnitOfWork>();
            #endregion

            //services.AddScoped<IFileService, FilesService>();


            #region Helpers

            #endregion

        }

    }
}
