using Application.Domain.Common.Enums;

namespace Application.Core.DTOs.Garment
{
    public class GarmentAttributeDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public int CategoryId { get; set; }
        public string? ImageUrl { get; set; }
        public CategoryType Type { get; set; }
        public List<GarmentAttributeOptionDto> Options { get; set; } = new();
    }
}
