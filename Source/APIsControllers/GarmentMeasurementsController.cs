using Application.Core;
using Application.Core.DTOs;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Application.App.APIsControllers
{
    public class GarmentMeasurementsController : APIControllerBase
    {
        private readonly IGarmentMeasurementService _service;

        public GarmentMeasurementsController(IGarmentMeasurementService service) => _service = service;

        [HttpGet("{categoryId:int}")]
        public async Task<IActionResult> Get(int categoryId)
        {
            var result = await _service.GetByCategoryIdAsync(categoryId);
            return HandleResult(result);
        }

        [HttpPost]
        public async Task<IActionResult> CreateOrUpdate([FromBody] CreateGarmentMeasurementDto dto)
        {
            if (!ModelState.IsValid)
                return HandleResult(Result.Fail(ModelState.Values.SelectMany(v => v.Errors).Select(e => e.ErrorMessage).ToList()));

            var result = await _service.CreateOrUpdateAsync(dto);
            return HandleResult(result);
        }
    }
}
