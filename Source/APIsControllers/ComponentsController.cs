using Application.Core;
using Application.Core.DTOs.Components;
using System.Text.Json;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Application.App.APIsControllers
{
    public class ComponentsController : APIControllerBase
    {
        private readonly IComponentService _componentService;

        public ComponentsController(IComponentService componentService)
        {
            _componentService = componentService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var result = await _componentService.GetAllAsync();
            return HandleResult(result);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            var result = await _componentService.GetByIdAsync(id);
            return HandleResult(result);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromForm] IFormFile? file, [FromForm] string data)
        {
            // --- فك ترميز JSON ---
            if (string.IsNullOrWhiteSpace(data))
                return HandleResult(Result.Fail("No data provided"));

            CreateComponentDto? dto;
            try
            {
                dto = JsonSerializer.Deserialize<CreateComponentDto>(
                    data,
                    new JsonSerializerOptions { PropertyNameCaseInsensitive = true }
                );
            }
            catch
            {
                return HandleResult(Result.Fail("Invalid JSON data"));
            }

            if (dto is null)
                return HandleResult(Result.Fail("Invalid data"));

            // --- تحقق من صحة النموذج (Model Validation) ---
            if (!TryValidateModel(dto))   // يتطلب إضافة هذه الدالة أو التعامل مع ModelState مباشرة
            {
                var errors = ModelState.ToDictionary(
                    kvp => kvp.Key,
                    kvp => string.Join(", ", kvp.Value!.Errors.Select(e => e.ErrorMessage))
                );
                return HandleResult(Result.Fail(errors));
            }

            // --- استدعاء الخدمة ---
            var result = await _componentService.CreateAsync(dto, file);
            return HandleResult(result);
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromForm] IFormFile? file, [FromForm] string data)
        {
            if (string.IsNullOrWhiteSpace(data))
                return HandleResult(Result.Fail("No data provided"));

            UpdateComponentDto? dto;
            try
            {
                dto = JsonSerializer.Deserialize<UpdateComponentDto>(
                    data,
                    new JsonSerializerOptions { PropertyNameCaseInsensitive = true }
                );
            }
            catch
            {
                return HandleResult(Result.Fail("Invalid JSON data"));
            }

            if (dto is null)
                return HandleResult(Result.Fail("Invalid data"));

            if (!TryValidateModel(dto))
            {
                var errors = ModelState.ToDictionary(
                    kvp => kvp.Key,
                    kvp => string.Join(", ", kvp.Value!.Errors.Select(e => e.ErrorMessage))
                );
                return HandleResult(Result.Fail(errors));
            }

            var result = await _componentService.UpdateAsync(id, dto, file);
            return HandleResult(result);
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _componentService.DeleteAsync(id);
            return HandleResult(result);
        }
    }
}
