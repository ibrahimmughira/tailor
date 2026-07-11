using Microsoft.AspNetCore.Mvc.Rendering;

namespace Application.Core.ViewModels.Identity
{
    public class RegistrationViewModel
    {
        public string UserName { get; set; } = string.Empty;
        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;
        [Required, DataType(DataType.Password)]
        public string Password { get; set; } = string.Empty;
        [Compare(nameof(Password)), DataType(DataType.Password)]
        public string ConfirmPassword { get; set; } = string.Empty;
        public bool EmailConfirmed { get; set; } = true;
        [Required] public ICollection<string>? RolesId { get; set; }
        public ICollection<SelectListItem>? Roles { get; set; }
    }
}
