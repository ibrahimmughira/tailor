using Boilerplate.Domain.Entities.Identity;
using System.Security.Claims;

namespace Application.Core.IServices
{
    public interface IJwtService
    {
        Task<string> GenerateTokenAsync(ApplicationUser user);
        Task<RefreshToken> GenerateRefreshTokenAsync(string userId);
        ClaimsPrincipal ValidateToken(string token, bool ValidateLifetime = false);
        RefreshToken ValidateRefreshToken(string refreshToken);
    }
}
