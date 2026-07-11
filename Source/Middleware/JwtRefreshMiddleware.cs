namespace Application.App.Middleware
{
    public class JwtRefreshMiddleware : IMiddleware
    {
        #region properties
        private readonly IJwtService _jwtService;
        private readonly ITokenManagerService _tokenManager;
        private readonly ILogger<JwtRefreshMiddleware> _logger;
        private readonly ICurrentUserService _currentUserService;
        #endregion

        #region constructor
        public JwtRefreshMiddleware(
            IJwtService jwtService,
            ILogger<JwtRefreshMiddleware> logger,
            ITokenManagerService tokenManager,
            ICurrentUserService userManagerServices)
        {
            _jwtService = jwtService;
            _logger = logger;
            _tokenManager = tokenManager;
            _currentUserService = userManagerServices;
        }
        #endregion

        #region InvokeAsync
        public async Task InvokeAsync(HttpContext context, RequestDelegate next)
        {
            if (!context.Request.Path.StartsWithSegments("/api"))
            {
                await next(context);
                return;
            }
            else
            {
                var cookies = context.Request.Cookies.ToList();
                string token = _tokenManager.GetAccessToken();
                string refreshToken = _tokenManager.GetRefreshTokenFromCookie();

                if (string.IsNullOrWhiteSpace(refreshToken))
                {
                    await next(context);
                    return;
                }

                try
                {
                    if (!string.IsNullOrWhiteSpace(token) && _jwtService.ValidateToken(token, true) is not null)
                    {
                        context.Request.Headers.Authorization = $"Bearer {token}";
                        await next(context);
                        return;
                    }

                    var refreshTokenRecord = _jwtService.ValidateRefreshToken(refreshToken);
                    if (refreshTokenRecord == null)
                    {
                        _tokenManager.ResetCookies();
                        await next(context);
                        return;
                    }

                    var user = await _currentUserService.GetUserFromDbAsync();
                    if (user != null)
                    {
                        var newAccessToken = await _jwtService.GenerateTokenAsync(user);

                        _tokenManager.SetTokenToCookie(newAccessToken);
                        context.Request.Headers.Authorization = $"Bearer {newAccessToken}";
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "An error occurred while processing JWT refresh middleware.");
                }

                await next(context);
            }
        }
        #endregion
    }
}
