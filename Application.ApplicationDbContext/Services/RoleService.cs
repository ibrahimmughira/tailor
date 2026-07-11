using Application.Core;
using Application.Core.ViewModels.Identity;
using Microsoft.AspNetCore.Identity;

namespace Application.Infrastructure.Services
{
    public class RoleService(RoleManager<IdentityRole> roleManager, UserManager<ApplicationUser> userManager) : IRoleServices
    {

        private readonly RoleManager<IdentityRole> _roleManager = roleManager;
        private readonly UserManager<ApplicationUser> userManager = userManager;

        public Result<IdentityRole> Add(RoleViewModel model)
        {
            throw new NotImplementedException();
        }

        public async Task<Result<IdentityRole>> addAsync(RoleViewModel model)
        {
            if (await _roleManager.FindByNameAsync(model.Name.ToLower().Trim()) is not null)
                return Result<IdentityRole>.Failure("Role Is Exists");

            var result = await _roleManager.CreateAsync(new() { Name = model.Name, NormalizedName = model.Name.ToLower(), ConcurrencyStamp = Guid.NewGuid().ToString() });
            if (result.Succeeded)
            {
                var user = await userManager.FindByIdAsync("56028cb9-e436-4fd5-acef-3033360e9e99");
                if (user != null)
                {
                    await userManager.AddToRoleAsync(user, model.Name);
                }
            }
            return result.Succeeded ? Result<IdentityRole>.Success(new IdentityRole { Name = model.Name }, "Successfully") : Result<IdentityRole>.Failure("Error");

        }

        public async Task<Result<IdentityRole>> delete<Id>(Id id, RoleViewModel model)
        {
            var role = await _roleManager.FindByIdAsync(id.ToString());
            if (role is not null)
                await _roleManager.DeleteAsync(role);

            return Result<IdentityRole>.Success(role, "Deleted Successfully");
        }

        public Result<IdentityRole> get<Id>(Id id)
        {
            throw new NotImplementedException();
        }

        public IEnumerable<IdentityRole> getAll()
        {
            return _roleManager.Roles.ToList();
        }

        public Task<IEnumerable<IdentityRole>> getAllAsync()
        {
            throw new NotImplementedException();
        }

        public Task<Result<IdentityRole>> getAsync<Id>(Id id)
        {
            throw new NotImplementedException();
        }

        public Task<Result<IdentityRole>> update<Id>(Id id, RoleViewModel model)
        {
            throw new NotImplementedException();
        }
    }
}
