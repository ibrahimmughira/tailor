using Application.Domain.Common.Enums;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;

namespace Application.Infrastructure.SeedData
{
    public static class SeedData
    {
        public static async Task Seed(this IServiceProvider serviceProvider)
        {
            await serviceProvider.Roles();
            await serviceProvider.Admin();
            await serviceProvider.CreateTailor();
        }

        private static async Task Admin(this IServiceProvider serviceProvider)
        {
            const string userName = "Admin@mail.com";
            const string roleName = "Admin";

            try
            {
                var userManager = serviceProvider.GetRequiredService<UserManager<ApplicationUser>>();
                var roleManager = serviceProvider.GetRequiredService<RoleManager<IdentityRole>>();

                if (!await roleManager.RoleExistsAsync(roleName))
                {
                    await roleManager.CreateAsync(new()
                    {
                        Id = "c81296f1-192b-4c97-8a71-8d442efee450",
                        Name = roleName,
                        NormalizedName = roleName.ToUpper(),
                        ConcurrencyStamp = Guid.NewGuid().ToString()
                    });
                }

                if (await userManager.FindByEmailAsync(userName) is null)
                {
                    ApplicationUser admin = new()
                    {
                        Id = "56028cb9-e436-4fd5-acef-3033360e9e99",
                        Email = userName,
                        UserName = userName,
                        NormalizedUserName = userName.ToUpper(),
                        NormalizedEmail = userName.ToUpper(),
                        EmailConfirmed = true
                    };

                    await userManager.CreateAsync(admin, "Admin@123");

                    if (!await userManager.IsInRoleAsync(admin, roleName))
                    {
                        await userManager.AddToRoleAsync(admin, roleName);
                    }
                }
            }
            catch
            {
                // Log Exception
                throw new("An error occurred while creating the Admin user and role.");
            }
        }

        private static async Task CreateTailor(this IServiceProvider serviceProvider)
        {
            const string userName = "Tailor@mail.com";
            const string roleName = "Tailor";

            try
            {
                var userManager = serviceProvider.GetRequiredService<UserManager<ApplicationUser>>();
                var roleManager = serviceProvider.GetRequiredService<RoleManager<IdentityRole>>();

                if (!await roleManager.RoleExistsAsync(roleName))
                {
                    await roleManager.CreateAsync(new()
                    {
                        Id = "EB41A7D2-C2E6-43F0-98E3-CA7AD25B4DF9",
                        Name = roleName,
                        NormalizedName = roleName.ToUpper(),
                        ConcurrencyStamp = Guid.NewGuid().ToString()
                    });
                }

                if (await userManager.FindByEmailAsync(userName) is null)
                {
                    var tailor = new ApplicationUser
                    {
                        Id = "C8AF4FEF-C236-43D4-9100-753BCE06A5B1",
                        Email = userName,
                        UserName = userName,
                        NormalizedUserName = userName.ToUpper(),
                        NormalizedEmail = userName.ToUpper(),
                        EmailConfirmed = true
                    };

                    await userManager.CreateAsync(tailor, "Tailor@123");

                    if (!await userManager.IsInRoleAsync(tailor, roleName))
                    {
                        await userManager.AddToRoleAsync(tailor, roleName);
                    }
                }
            }
            catch
            {
                // Log Exception
                throw new Exception("An error occurred while creating the Tailor user and role.");
            }
        }


        private static async Task Roles(this IServiceProvider serviceProvider)
        {
            var roles = Enum.GetValues(typeof(WorkerType)).AsQueryable();
            try
            {
                foreach (var role in roles)
                {
                    if (!await serviceProvider.GetRequiredService<RoleManager<IdentityRole>>().RoleExistsAsync(role.ToString()))
                    {
                        await serviceProvider.GetRequiredService<RoleManager<IdentityRole>>().CreateAsync(new IdentityRole
                        {
                            Name = role.ToString(),
                            NormalizedName = role.ToString().ToUpper(),
                            ConcurrencyStamp = Guid.NewGuid().ToString()
                        });
                    }
                }
            }
            catch
            {
                // Log Exception
                throw new Exception("An error occurred while creating the roles.");
            }
        }
    }
}
