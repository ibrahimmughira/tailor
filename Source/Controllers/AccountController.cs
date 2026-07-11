using Application.Core;
using Application.Core.Models;
using Application.Core.ViewModels.Identity;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Application.App.Controllers
{
    [Authorize(Roles = "Admin")]
    public class AccountController(UserManager<ApplicationUser> userManger, SignInManager<ApplicationUser> signInManager, RoleManager<IdentityRole> roleManager, IMapper mapper, ICurrentUserService _currentUser) : Controller
    {
        private readonly UserManager<ApplicationUser> _userManger = userManger;
        private readonly SignInManager<ApplicationUser> _signInManager = signInManager;
        private readonly RoleManager<IdentityRole> _roleManager = roleManager;
        private readonly IMapper _mapper = mapper;
        private string? _returnUrl { get; set; }
        [AllowAnonymous]
        public IActionResult Login()
        {
            if (User.Identity.IsAuthenticated)
            {
                return RedirectToAction("Index", "Home");
            }
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [AllowAnonymous]
        public async Task<ActionResult> Login(LoginViewModel model)
        {
            var Referrer = HttpContext?.Request?.Headers["Referer"][0]?.ToString();
            _returnUrl = Referrer.Contains("?ReturnUrl=") ? Referrer.Split("?ReturnUrl=")[1]?.Replace("%2F", "/") : null;
            if (!ModelState.IsValid)
                return View(model);

            var user = await _userManger.FindByEmailAsync(model.Email);
            if (user is null)
            {
                ModelState.AddModelError(string.Empty, "Email Or Password Invalid");
                return View(model);
            }

            if (!await _userManger.CheckPasswordAsync(user, model.Password))
            {
                ModelState.AddModelError(string.Empty, "Email Or Password Invalid");
                return View(model);
            }

            try { await _signInManager.PasswordSignInAsync(user, model.Password, isPersistent: model.RememberMe, false); }
            catch { return View(); }

            if (!string.IsNullOrEmpty(_returnUrl) && Url.IsLocalUrl(_returnUrl))
                return Redirect(_returnUrl);

            if (!string.IsNullOrEmpty(_returnUrl)
                    && Url.IsLocalUrl(_returnUrl)
                    && !_returnUrl.StartsWith("/api/",
                    StringComparison.OrdinalIgnoreCase))
            {
                return Redirect(_returnUrl);
            }

            return RedirectToAction("Index", "Home");
        }
        [AllowAnonymous]
        [HttpGet("me")]
        public async Task<ActionResult> me()
        {

            var user = _currentUser.GetUserFromToken();

            if (user is null)
                return Unauthorized();

            return Ok(Result<CurrentUser>.Success(user));
        }
        [HttpGet]
        public IActionResult Registration()
        {
            RegistrationViewModel model = new()
            {
                Roles = _roleManager.Roles.Select(e => new SelectListItem { Value = e.Name, Text = e.Name }).ToList()
            };
            return View(model);
        }
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<ActionResult> Registration(RegistrationViewModel model)
        {
            model.Roles = _roleManager.Roles.Select(e => new SelectListItem { Value = e.Name, Text = e.Name }).ToList();

            if (!ModelState.IsValid)
                return View(model);

            if (await _userManger.FindByEmailAsync(model.Email) is not null)
            {
                ModelState.AddModelError("Email", "Email Is Exists");
                return View(model);
            }
            try
            {
                model.UserName = model.Email;
                var user = _mapper.Map<ApplicationUser>(model);
                await _userManger.CreateAsync(user, password: model.Password);
                await _userManger.AddToRolesAsync(user, model.RolesId);
                return RedirectToAction(nameof(Login));
            }
            catch { return View(model); }
        }

        [HttpGet]
        public async Task<IActionResult> Logout()
        {
            await _signInManager.SignOutAsync();
            return RedirectToAction(nameof(Login));
        }

    }
}
