using Microsoft.AspNetCore.Http;

namespace Application.Infrastructure.Services.Identity
{
    public class CookieService(IHttpContextAccessor httpContextAccessor) : ICookieService
    {
        public void SetTokenCookie(string key, string value, DateTime expires)
        {
            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,   // يمنع وصول الـ JavaScript (حماية من XSS)
                Secure = true,     // يضمن الانتقال عبر HTTPS فقط
                SameSite = SameSiteMode.Strict, // يمنع هجمات CSRF
                Expires = expires,
                Path = "/"         // متاح لجميع مسارات التطبيق
            };

            httpContextAccessor.HttpContext?.Response.Cookies.Append(key, value, cookieOptions);
        }

        public string GetCookie(string key) =>
            httpContextAccessor.HttpContext?.Request.Cookies[key] ?? string.Empty;

        public void DeleteCookie(string key) =>
            httpContextAccessor.HttpContext?.Response.Cookies.Delete(key);
    }
}
