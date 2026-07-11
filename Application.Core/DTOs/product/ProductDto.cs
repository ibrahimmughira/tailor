namespace Application.Core.DTOs.product
{
    public class ProductDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string? ImageUrl { get; set; }
        public List<ProductComponentDto> ProductComponents { get; set; } = new();
        public List<DesignOptionDto> DesignOptions { get; set; } = new();
    }
}
