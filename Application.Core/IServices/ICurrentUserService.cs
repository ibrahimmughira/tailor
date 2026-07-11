using Application.Core.Models;

namespace Application.Core.IServices
{
    public interface ICurrentUserService
    {
        string GetUserId();
        Task<ApplicationUser> GetUserFromDbAsync();
        CurrentUser GetUserFromToken();
        string? GetRoleFromToken();
        Task<IEnumerable<string>> GetRolesFromDbAsync();
        public bool IsAuthenticated();
    }
}
