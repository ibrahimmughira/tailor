namespace Application.Core.DTOs.Garment
{
    public class CreateGarmentAttributeOptionDto
    {
        [Required] public string Value { get; set; } = string.Empty;
        public string? ImageUrl { get; set; } = string.Empty;
        public int? ComponentId { get; set; }
        public decimal? AdditionalQuantity { get; set; }
    }
}
