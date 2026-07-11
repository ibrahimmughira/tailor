using Application.Core.Common.Interfaces;
using Boilerplate.Domain.Entities.Identity;
using Microsoft.AspNetCore.Identity;
using System.Security.Claims;

namespace Application.Infrastructure.Services.Identity
{
    public class CurrentUserService(IJwtService _jwtService, ITokenManagerService _tokenManager, UserManager<ApplicationUser> _userManager, IApplicationDbContext _dbContext) : ICurrentUserService
    {

        public string? GetUserId()
        {
            if (!IsAuthenticated())
                return null;
            var token = _tokenManager.GetAccessToken();
            var principal = _jwtService.ValidateToken(token, true);
            if (principal == null)
                return null;

            var userId = principal.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            return userId;
        }
        public async Task<IEnumerable<string>> GetRolesFromDbAsync()
        {
            if (!IsAuthenticated())
                return null!;
            var user = await GetUserFromDbAsync();
            if (user is null)
                return null!;

            var roles = await _userManager.GetRolesAsync(user);

            return roles;


        }

        public string? GetRoleFromToken()
        {
            if (!IsAuthenticated())
                return null;

            var token = _tokenManager.GetAccessToken();
            var principal = _jwtService.ValidateToken(token, true);

            return principal.FindFirst(ClaimTypes.Role)!.Value;
        }

        public async Task<ApplicationUser?> GetUserFromDbAsync()
        {
            var RefreshToken = _tokenManager.GetRefreshTokenFromCookie();

            if (string.IsNullOrEmpty(RefreshToken))
                return null!;

            var ValidationRefreshToken = await _dbContext.Set<RefreshToken>().FirstOrDefaultAsync(e => e.Token == RefreshToken);
            if (ValidationRefreshToken is null)
                return null!;

            var user = await _userManager.FindByIdAsync(ValidationRefreshToken.UserId);
            return user ?? null;
        }

        public CurrentUser GetUserFromToken()
        {
            if (!IsAuthenticated())
                return null;

            var token = _tokenManager.GetAccessToken();
            var principal = _jwtService.ValidateToken(token, true);

            return new()
            {
                Email = principal.FindFirstValue(ClaimTypes.Email)!,
                Id = principal.FindFirstValue(ClaimTypes.NameIdentifier)!,
                DisplayName = principal.FindFirstValue(ClaimTypes.Name)!,
            };
        }
        public bool IsAuthenticated()
        {
            var token = _tokenManager.GetAccessToken();
            if (string.IsNullOrEmpty(token))
                return false;

            if (_jwtService.ValidateToken(token, true) is null)
                return false;
            return true;
        }
    }
}
