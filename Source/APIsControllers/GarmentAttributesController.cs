using Application.Core;
using Application.Core.DTOs.Garment;
using System.Text.Json;

namespace Application.App.APIsControllers
{
    public class GarmentAttributesController : APIControllerBase
    {
        private readonly IGarmentAttributeService _service;
        public GarmentAttributesController(IGarmentAttributeService service) => _service = service;

        [HttpGet("category/{categoryId:int}")]
        public async Task<IActionResult> GetByCategory(int categoryId) =>
            HandleResult(await _service.GetByCategoryAsync(categoryId));

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id) =>
            HandleResult(await _service.GetByIdAsync(id));

        [HttpPost]
        public async Task<IActionResult> Create([FromForm] string data, [FromForm] List<IFormFile>? optionImages)
        {
            if (string.IsNullOrWhiteSpace(data))
                return HandleResult(Result.Fail("No data provided"));

            CreateGarmentAttributeDto? dto;
            try
            {
                dto = JsonSerializer.Deserialize<CreateGarmentAttributeDto>(data,
                    new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
            }
            catch
            {
                return HandleResult(Result.Fail("Invalid JSON data"));
            }

            if (dto == null)
                return HandleResult(Result.Fail("Invalid data"));

            if (!TryValidateModel(dto))
            {
                var errors = ModelState.ToDictionary(
                    kvp => kvp.Key,
                    kvp => string.Join(", ", kvp.Value!.Errors.Select(e => e.ErrorMessage))
                );
                return HandleResult(Result.Fail(errors));
            }

            var result = await _service.CreateAsync(dto, optionImages);
            return HandleResult(result);
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromForm] string data, [FromForm] List<IFormFile>? optionImages)
        {
            if (string.IsNullOrWhiteSpace(data))
                return HandleResult(Result.Fail("No data provided"));

            CreateGarmentAttributeDto? dto;
            try
            {
                dto = JsonSerializer.Deserialize<CreateGarmentAttributeDto>(data,
                    new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
            }
            catch
            {
                return HandleResult(Result.Fail("Invalid JSON data"));
            }

            if (dto == null)
                return HandleResult(Result.Fail("Invalid data"));

            if (!TryValidateModel(dto))
            {
                var errors = ModelState.ToDictionary(
                    kvp => kvp.Key,
                    kvp => string.Join(", ", kvp.Value!.Errors.Select(e => e.ErrorMessage))
                );
                return HandleResult(Result.Fail(errors));
            }

            return HandleResult(await _service.UpdateAsync(id, dto, optionImages));
        }


        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id) =>
            HandleResult(await _service.DeleteAsync(id));
    }

}
