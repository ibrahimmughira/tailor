namespace Application.Core.DTOs.Components
{
    public class UpdateComponentDto
    {
        [Required] public string Name { get; set; } = string.Empty;
        public string? ImageFileName { get; set; }
        [Required] public int CategoryId { get; set; }
        [Required] public int StockQuantity { get; set; }
        public string? Unit { get; set; }
        [Required] public decimal UnitPrice { get; set; }

        public List<ComponentAttributeUpdateDto> ComponentAttributes { get; set; } = new();
        public List<int> GarmentIds { get; set; } = new();

    }
}
