namespace Application.Core.IServices
{
    public interface ITokenManagerService
    {
        string GetAccessToken();
        string GetRefreshTokenFromCookie();
        string SetRefreshTokenToCookie(string refreshToken);
        string SetTokenToCookie(string token);
        void ResetCookies();
    }
}
