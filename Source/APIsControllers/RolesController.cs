using Application.Core;
using Application.Core.ViewModels.Identity;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Application.App.APIsControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RolesController(IRoleServices roleServices) : ControllerBase
    {
        private readonly IRoleServices _roleServices = roleServices;

        // GET: api/<RolesController>
        [HttpGet]
        public IEnumerable<string> Get()
        {
            return new string[] { "value1", "value2" };
        }

        // GET api/<RolesController>/5
        [HttpGet("{id}")]
        public string Get(int id)
        {
            return "value";
        }

        // POST api/<RolesController>
        [HttpPost]
        public async Task<ActionResult> Post(RoleViewModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(model);
            try
            {
                var result = await _roleServices.addAsync(model);
                return Ok(result);
            }
            catch { return BadRequest(model); }
        }

        // PUT api/<RolesController>/5
        [HttpPut("{id}")]
        public void Put(int id, [FromBody] string value)
        {
        }

        // DELETE api/<RolesController>/5
        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(string id)
        {
            return Ok(await _roleServices.delete(id, new()));
        }
    }
}
