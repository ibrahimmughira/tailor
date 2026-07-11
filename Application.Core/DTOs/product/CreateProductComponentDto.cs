namespace Application.Core.DTOs.product
{
    public class CreateProductComponentDto
    {
        [Required] public int ComponentId { get; set; }
        [Required] public decimal Quantity { get; set; }
        public bool IsOptional { get; set; }
    }
}