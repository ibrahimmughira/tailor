using Application.Core.IServices;
using Application.Core.ViewModels.Identity;
using Microsoft.AspNetCore.Identity;

namespace Application.Core
{
    public interface IRoleServices :IBaseService<IdentityRole,RoleViewModel>
    {
    }
}
