using Application.Core.Models.Auth;
namespace Application.Core.IServices
{
    public interface IIdentityService
    {
        Task<Result<AuthResponse>> LoginAsync(LoginModel request);
        Task<Result<string>> RegisterAsync(RegisterModel request);
        Task<Result<bool>> ForgetPasswordAsync(string email);
        //Task<Result<bool>> ResetPasswordAsync(ResetPasswordModel request);
        Task<Result<bool>> LogoutAsync();
    }
}
