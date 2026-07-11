using Application.Core;
using Application.Domain.Common.Enums;

namespace Application.App.APIsControllers
{

    public class EnumsController : APIControllerBase
    {
        [HttpGet("order-statuses")]
        public IActionResult GetOrderStatuses() =>
             HandleResult(Result<string[]>.Success(Enum.GetNames(typeof(OrderStatus))));


        [HttpGet("worker-type")]
        public ActionResult GetWorkerTypes()
        {
            var types = Enum.GetValues<WorkerType>()
                .Select(t => new { label = t.ToString(), value = t })
                .ToList();
            return Ok(types);
        }
    }
}
