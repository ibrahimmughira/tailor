
namespace Application.Core.DTOs.Components
{
    public class ComponentDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string imageFileName { get; set; } = string.Empty;
        public int CategoryId { get; set; }
        public int StockQuantity { get; set; }
        public string? Unit { get; set; }  // تم التغيير من UnitType? إلى string?
        public decimal UnitPrice { get; set; }

        public DateTime CreatedAt { get; set; }
        public List<ComponentAttributeDto> ComponentAttributes { get; set; } = new();
    }

}
