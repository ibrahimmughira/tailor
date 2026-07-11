using Application.Core.Common.Interfaces;
using Application.Core.Models.Settings;
using Boilerplate.Domain.Entities.Identity;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

namespace Application.Infrastructure.Services.Identity
{
    public class JwtService : IJwtService
    {
        private readonly JwtSettings _jwtSettings;
        private readonly IApplicationDbContext _dbContext;
        private readonly UserManager<ApplicationUser> userManager;
        private readonly RoleManager<IdentityRole> roleManager;
        private readonly IHttpContextAccessor _httpContextAccessor;

        public JwtService(JwtSettings jwtSettings, IApplicationDbContext dbContext, UserManager<ApplicationUser> userManager, RoleManager<IdentityRole> roleManager, IHttpContextAccessor httpContextAccessor)
        {
            _jwtSettings = jwtSettings;
            _dbContext = dbContext;
            this.userManager = userManager;
            this.roleManager = roleManager;
            _httpContextAccessor = httpContextAccessor;
        }


        public async Task<string> GenerateTokenAsync(ApplicationUser user)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.UTF8.GetBytes(_jwtSettings.Key);

            // 1. تعريف الـ Claims الأساسية
            var claims = new List<Claim>
               {
                   new (ClaimTypes.NameIdentifier, user.Id),
                   new (ClaimTypes.Email, user.Email!),
                   new (ClaimTypes.Name, user.UserName!),
                   new (JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()) // معرف فريد للتوكن
               };

            // 2. جلب الأدوار (Roles) الخاصة بالمستخدم
            var roles = await userManager.GetRolesAsync(user);
            foreach (var roleName in roles)
            {
                claims.Add(new Claim(ClaimTypes.Role, roleName));

                // 3. جلب الـ Permissions المرتبطة بكل دور (هنا يكمن السحر)
                var role = await roleManager.FindByNameAsync(roleName);
                if (role != null)
                {
                    var roleClaims = await roleManager.GetClaimsAsync(role);
                    // نضيف فقط الـ Claims التي نوعها "Permission"
                    foreach (var claim in roleClaims.Where(c => c.Type == "Permission"))
                    {
                        claims.Add(claim);
                    }
                }
            }

            // 4. إعداد مواصفات التوكن
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddMinutes(_jwtSettings.LifeInMinutes),
                Issuer = _jwtSettings.Issuer,
                Audience = _jwtSettings.Audience,
                SigningCredentials = new SigningCredentials(
                    new SymmetricSecurityKey(key),
                    SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }
        public ClaimsPrincipal ValidateToken(string token, bool validTime = false)
        {
            try
            {
                var tokenHandler = new JwtSecurityTokenHandler();
                var key = Encoding.UTF8.GetBytes(_jwtSettings.Key);

                var validationParameters = new TokenValidationParameters
                {
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwtSettings.Key)),

                    ValidateIssuer = true,
                    ValidIssuer = _jwtSettings.Issuer,

                    ValidateAudience = true,
                    ValidAudience = _jwtSettings.Audience,

                    ValidateLifetime = validTime,
                    ClockSkew = TimeSpan.Zero
                };

                SecurityToken validatedToken;
                var principal = tokenHandler.ValidateToken(token, validationParameters, out validatedToken);
                return principal;
            }
            catch
            {
                return null!;
            }
        }

        public async Task<RefreshToken> GenerateRefreshTokenAsync(string userId)
        {
            // 1. استخدام IHttpContextAccessor المتاح هنا بفضل الـ FrameworkReference
            var context = _httpContextAccessor.HttpContext;
            var ipAddress = context?.Connection.RemoteIpAddress?.ToString() ?? "Unknown";
            var userAgent = context?.Request.Headers["User-Agent"].ToString() ?? "Unknown";

            // 2. توليد التوكن الآمن
            var randomNumber = new byte[64];
            using var rng = RandomNumberGenerator.Create();
            rng.GetBytes(randomNumber);

            var refreshToken = new RefreshToken
            {
                Token = Convert.ToBase64String(randomNumber),
                UserId = userId,
                ExpiresAt = DateTime.UtcNow.AddDays(_jwtSettings.LifeInDays),
                CreatedAt = DateTime.UtcNow,
                IpAddress = ipAddress,
                CreatedByAgent = userAgent
            };
            // تنظيف التوكنات القديمة لنفس المستخدم ونفس الـ IP
            await RevokeOldTokensAsync(userId, ipAddress);
            // 3. الحفظ في قاعدة البيانات مباشرة
            _dbContext.Set<RefreshToken>().Add(refreshToken);
            await _dbContext.SaveChangesAsync();

            return refreshToken;
        }

        // ميثود مساعدة لتنظيف التوكنات القديمة (Maintenance)
        private async Task RevokeOldTokensAsync(string userId, string ipAddress)
        {
            var oldTokens = await _dbContext.Set<RefreshToken>()
                .Where(t => t.UserId == userId && t.IpAddress == ipAddress && t.RevokedAt == null && t.ExpiresAt > DateTime.UtcNow)
                .ToListAsync();

            foreach (var token in oldTokens)
            {
                token.RevokedAt = DateTime.UtcNow;
            }
        }

        public RefreshToken ValidateRefreshToken(string refreshToken)
        {
            var token = _dbContext.Set<RefreshToken>().FirstOrDefault(t => t.Token == refreshToken);
            if (token == null || !token.IsActive)
                return null!;

            return token;
        }


    }
}
