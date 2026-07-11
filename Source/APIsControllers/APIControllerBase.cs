using Application.Core;

namespace Application.App.APIsControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class APIControllerBase : ControllerBase
    {
        /// ميثود مساعدة لتحويل الـ Result إلى ActionResult متوافق مع HTTP Status Codes
        /// </summary>
        /// 
        protected ActionResult HandleResult<T>(Result<T?> result)
        {
            if (result == null) return NotFound();

            if (result.Status && result.Data != null)
                return Ok(result);

            if (result.Status && result.Data == null)
                return NoContent();

            return result.StatusCode switch
            {
                400 => BadRequest(result),
                401 => Unauthorized(result),
                403 => Forbid(),
                404 => NotFound(result),
                _ => StatusCode(result.StatusCode, result)
            };
        }

        protected ActionResult HandleResult(Result result)
        {
            if (result == null) return NotFound();

            if (result.Status)
                return Ok(result);

            return result.StatusCode switch
            {
                400 => BadRequest(result),
                401 => Unauthorized(result),
                403 => Forbid(),
                404 => NotFound(result),
                _ => StatusCode(result.StatusCode, result)
            };
        }
    }
}
