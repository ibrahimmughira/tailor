namespace Application.Core.IServices
{

    public interface ICookieService
    {
        void SetTokenCookie(string key, string value, DateTime expires);
        string GetCookie(string key);
        void DeleteCookie(string key);
    }
}
