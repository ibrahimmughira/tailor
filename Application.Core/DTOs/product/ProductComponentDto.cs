namespace Application.Core.DTOs.product
{
    public class ProductComponentDto
    {
        public int Id { get; set; }
        public int ComponentId { get; set; }
        public string ComponentName { get; set; } = string.Empty;
        public decimal Quantity { get; set; }
        public bool IsOptional { get; set; }
    }
}