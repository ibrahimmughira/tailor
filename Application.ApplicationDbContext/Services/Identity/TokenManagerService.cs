using Application.Core.Models.Settings;
using Microsoft.AspNetCore.Http;

namespace Application.Infrastructure.Services.Identity
{


    public class TokenManagerService : ITokenManagerService
    {
        #region properties
        private readonly JwtSettings _jwtSettings;
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly ICookieService _cookieService;
        #endregion

        #region constructor
        public TokenManagerService(
           IHttpContextAccessor httpContextAccessor,
           JwtSettings jwtSettings,
           ICookieService cookieService)
        {
            _httpContextAccessor = httpContextAccessor;
            _jwtSettings = jwtSettings;
            _cookieService = cookieService;
        }
        #endregion
        public string GetRefreshTokenFromCookie()
        {
            if (_httpContextAccessor.HttpContext?.Request?.Cookies != null)
                return _httpContextAccessor.HttpContext.Request.Cookies[_jwtSettings.RefreshTokenCookieName] ?? string.Empty;
            return string.Empty;
        }
        public string GetAccessToken()
        {
            var context = _httpContextAccessor.HttpContext;
            if (context == null) return string.Empty;

            var authHeader = context.Request.Headers["Authorization"].FirstOrDefault();
            if (!string.IsNullOrEmpty(authHeader) && authHeader.StartsWith("Bearer "))
            {
                return authHeader.Substring(7);
            }

            return context.Request.Cookies[_jwtSettings.TokenCookieName] ?? string.Empty;
        }
        public string SetTokenToCookie(string token)
        {
            _cookieService.SetTokenCookie(_jwtSettings.TokenCookieName, token, DateTime.UtcNow.AddMinutes(_jwtSettings.LifeInMinutes));
            return token;
        }
        public string SetRefreshTokenToCookie(string refreshToken)
        {
            _cookieService.SetTokenCookie(_jwtSettings.RefreshTokenCookieName, refreshToken, DateTime.UtcNow.AddDays(_jwtSettings.LifeInDays));
            return refreshToken;
        }
        public void ResetCookies()
        {
            if (_httpContextAccessor.HttpContext != null)
            {
                _cookieService.DeleteCookie(_jwtSettings.TokenCookieName);
                _cookieService.DeleteCookie(_jwtSettings.RefreshTokenCookieName);
            }
        }
    }
}
