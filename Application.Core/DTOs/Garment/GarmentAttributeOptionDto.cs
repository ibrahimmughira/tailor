namespace Application.Core.DTOs.Garment
{
    public class GarmentAttributeOptionDto
    {
        public int Id { get; set; }
        public string Value { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;
        public int? ComponentId { get; set; }
        public decimal? AdditionalQuantity { get; set; }
    }
}
