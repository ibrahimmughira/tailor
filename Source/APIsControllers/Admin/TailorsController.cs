namespace Application.App.APIsControllers.Admin
{
    //[Authorize(Roles = "Admin", AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]

    public class TailorsController(ITailorsService tailorsService) : APIControllerBase
    {
        private readonly ITailorsService _tailorsService = tailorsService;

        [HttpGet]
        public async Task<ActionResult> GetTailors()
        {
            return HandleResult(await _tailorsService.GetTailorsAsync());
        }
    }
}
