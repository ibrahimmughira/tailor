namespace Application.Core.Models.Settings
{

    public class JwtSettings
    {
        public required string Key { get; set; }
        public required string Issuer { get; set; } = string.Empty;
        public required string Audience { get; set; } = string.Empty;
        public int LifeInMinutes { get; set; }
        public int LifeInDays { get; set; }
        public string TokenCookieName { get; set; } = string.Empty;
        public string RefreshTokenCookieName { get; set; } = string.Empty;
    }

}
