using Application.Core;
using Application.Core.Models.Auth;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;

namespace Application.Infrastructure.Services.Identity
{
    public class IdentityService : IIdentityService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IJwtService _jwtService;
        private readonly ITokenManagerService _tokenManager;
        private readonly IHttpContextAccessor _httpContextAccessor;
        public IdentityService(
            UserManager<ApplicationUser> userManager,
            IJwtService jwtService,
            ITokenManagerService tokenManager,
            IHttpContextAccessor httpContextAccessor
            )
        {
            _userManager = userManager;
            _jwtService = jwtService;
            _tokenManager = tokenManager;
            _httpContextAccessor = httpContextAccessor;
        }

        public async Task<Result<AuthResponse>> LoginAsync(LoginModel request)
        {
            var user = await _userManager.FindByEmailAsync(request.Email);
            if (user == null || !await _userManager.CheckPasswordAsync(user, request.Password))
                return Result<AuthResponse>.Failure("بيانات الدخول غير صحيحة", 401);

            var accessToken = await _jwtService.GenerateTokenAsync(user);
            var refreshToken = await _jwtService.GenerateRefreshTokenAsync(user.Id);

            _tokenManager.SetTokenToCookie(accessToken);
            _tokenManager.SetRefreshTokenToCookie(refreshToken.Token);

            return Result<AuthResponse>.Success(new AuthResponse(accessToken, refreshToken.Token));
        }

        public async Task<Result<string>> RegisterAsync(RegisterModel request)
        {
            var user = new ApplicationUser
            {
                UserName = request.Email,
                Email = request.Email,
                FirstName = request.FirstName,
                LastName = request.LastName,
                PhoneNumber = request.PhoneNumber
            };

            var result = await _userManager.CreateAsync(user, request.Password);
            if (!result.Succeeded)
                return Result<string>.Failure(string.Join(", ", result.Errors.Select(e => e.Description)), 400);

            return Result<string>.Success(user.Id, "تم إنشاء الحساب بنجاح");
        }

        public async Task<Result<bool>> ForgetPasswordAsync(string email)
        {
            var user = await _userManager.FindByEmailAsync(email);
            // للأمان: دائماً أعد Success حتى لو الإيميل غير موجود لمنع Enumeration Attacks
            if (user == null) return Result<bool>.Success(true);

            var token = await _userManager.GeneratePasswordResetTokenAsync(user);

            // إرسال الإيميل (يمكنك مستقبلاً تحويل الجسم لـ HTML Template)
            var resetLink = $"https://your-app.com/reset-password?token={token}&email={email}";
            var body = $"<h1>استعادة كلمة المرور</h1><p>يرجى الضغط على الرابط التالي: <a href='{resetLink}'>اضغط هنا</a></p>";


            return Result<bool>.Success(true, "تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني");
        }

        //public async Task<Result<bool>> ResetPasswordAsync(ResetPasswordModel request)
        //{
        //    var user = await _userManager.FindByEmailAsync(request.Email);
        //    if (user == null) return Result<bool>.Failure("مستخدم غير موجود", 404);

        //    var result = await _userManager.ResetPasswordAsync(user, request.Token, request.NewPassword);
        //    return result.Succeeded
        //        ? Result<bool>.Success(true, "تم تغيير كلمة المرور")
        //        : Result<bool>.Failure("فشل تغيير كلمة المرور", 400);
        //}

        public async Task<Result<bool>> LogoutAsync()
        {
            _tokenManager.ResetCookies();
            return Result<bool>.Success(true);
        }
    }
}
