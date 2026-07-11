using Application.App.Helpers;
using Application.App.Middleware;
using Application.Core.Models.Settings;
using Application.Infrastructure;
using Application.Infrastructure.Data;
using Application.Infrastructure.SeedData;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Reflection;
using System.Text;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllersWithViews();
builder.Services.AddControllers().AddJsonOptions(options =>
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));
// --- 2. إعدادات الـ CORS (ضروري جداً لعمل الـ Cookies مع الـ Frontend) ---
builder.Services.AddCors(options =>
{
    options.AddPolicy("Angular", policy =>
    {
        policy.WithOrigins("https://localhost:4200")
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials();
    });
});

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(connectionString, b => b.MigrationsAssembly(Assembly.GetAssembly(typeof(ApplicationDbContext)).GetName().Name)));
InjectServices.Inject(builder.Services);
builder.Services.AddAutoMapper(assemblies: Assembly.GetAssembly(typeof(ApplicationDbContext)));

builder.Services.AddInfrastructure(builder.Configuration, builder.Environment.WebRootPath);



builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
    .AddEntityFrameworkStores<ApplicationDbContext>().AddDefaultTokenProviders();

builder.Services.Configure<SecurityStampValidatorOptions>(option =>
{
    option.ValidationInterval = TimeSpan.Zero;
});

//builder.Services.ConfigureApplicationCookie(options =>
//{
//    options.LoginPath = "/Account/Login";
//    options.AccessDeniedPath = "/Account/AccessDenied";
//    options.ExpireTimeSpan = TimeSpan.FromHours(8);
//    options.SlidingExpiration = true;
//});

#region JWT Authentication
var jwtSettings = builder.Configuration.GetSection("JwtSettings").Get<JwtSettings>();
builder.Services.AddSingleton(jwtSettings!);
builder.Services.AddScoped<JwtRefreshMiddleware>();
// --- 4. إعدادات JWT Authentication ---
builder.Services.AddAuthentication(options =>
{
    //options.DefaultScheme = IdentityConstants.ApplicationScheme;
    options.DefaultAuthenticateScheme = IdentityConstants.ApplicationScheme;
    options.DefaultChallengeScheme = IdentityConstants.ApplicationScheme;

}).AddJwtBearer(options =>
{
    options.SaveToken = true;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtSettings!.Issuer,
        ValidAudience = jwtSettings.Audience,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.Key)),
        ClockSkew = TimeSpan.Zero
    };
    options.Events = new JwtBearerEvents
    {
        OnMessageReceived = context =>
        {
            // التحقق من وجود التوكن في الكوكيز
            var accessToken = context.Request.Cookies[jwtSettings.TokenCookieName];

            // إذا وجدنا التوكن، نخبر الـ Middleware باستخدامه
            if (!string.IsNullOrEmpty(accessToken))
            {
                context.Token = accessToken;
            }
            return Task.CompletedTask;
        }
    };
});

#endregion 

var app = builder.Build();
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    app.UseHsts();
}
try
{
    var scope = app.Services.CreateScope();
    var Provider = scope.ServiceProvider;
    await Provider.Seed();
    scope.Dispose();
}
catch { }

app.UseHttpsRedirection();

app.UseStaticFiles();

app.UseRouting();

app.UseCors("Angular"); // قبل UseAuthentication
app.UseMiddleware<JwtRefreshMiddleware>();



app.UseAuthentication();

app.UseAuthorization();
// MVC routes (Views)
app.MapDefaultControllerRoute();

// API routes
app.MapControllers();

app.Run();
