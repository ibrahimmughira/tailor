namespace Application.Core.DTOs.Garment
{
    public class CreateGarmentAttributeDto
    {
        [Required] public string Name { get; set; } = string.Empty;
        [Required] public int CategoryId { get; set; }
        public string? ImageUrl { get; set; } = string.Empty;
        public List<CreateGarmentAttributeOptionDto> Options { get; set; } = new();
    }
}
