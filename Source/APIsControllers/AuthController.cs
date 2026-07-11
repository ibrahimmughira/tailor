using Application.Core;
using Application.Core.Models;
using Application.Core.Models.Auth;
using Microsoft.AspNetCore.Authentication.JwtBearer;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Application.App.APIsControllers
{
    public class AuthController(IIdentityService _identityService, ICurrentUserService _currentUser) : APIControllerBase
    {
        // GET: api/<AccountController>
        [HttpGet]
        public IEnumerable<string> Get()
        {
            return new string[] { "value1", "value2" };
        }


        [HttpPost("login")]
        public async Task<ActionResult> Login(LoginModel command)
    => HandleResult(await _identityService.LoginAsync(command));

        [AllowAnonymous]
        [HttpGet("me")]
        public async Task<ActionResult> me()
        {

            var user = _currentUser.GetUserFromToken();

            if (user is null)
                return Unauthorized();

            return HandleResult(Result<CurrentUser>.Success(user));
        }

        // POST api/<AccountController>
        [HttpPost]
        public void Post([FromBody] string value)
        {
        }

        // PUT api/<AccountController>/5
        [HttpPut("{id}")]
        public void Put(int id, [FromBody] string value)
        {
        }

        // DELETE api/<AccountController>/5
        [HttpDelete("{id}")]
        public void Delete(int id)
        {
        }
    }
}
