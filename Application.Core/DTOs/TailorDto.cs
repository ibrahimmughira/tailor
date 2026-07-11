using Microsoft.AspNetCore.Mvc.Rendering;

namespace Application.Core.DTOs
{
    public class TailorDto
    {
        public string Id { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public bool EmailConfirmed { get; set; } = true;
    }
}
