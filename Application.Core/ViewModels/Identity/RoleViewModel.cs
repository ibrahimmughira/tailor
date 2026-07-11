using Microsoft.AspNetCore.Identity;

namespace Application.Core.ViewModels.Identity
{
    public class RoleViewModel 
    {
        [Required] public string Name { get; set; } = string.Empty;
    }
}
