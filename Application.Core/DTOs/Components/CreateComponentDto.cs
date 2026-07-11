namespace Application.Core.DTOs.Components
{
    public class CreateComponentDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        public string? imageFileName { get; set; }

        [Required]
        public int CategoryId { get; set; }

        [Required]
        public int StockQuantity { get; set; }

        public string? Unit { get; set; }
        [Required] public decimal UnitPrice { get; set; }

        public List<ComponentAttributeCreateDto> ComponentAttributes { get; set; } = new();
        public List<int> GarmentIds { get; set; } = new();

    }
}
