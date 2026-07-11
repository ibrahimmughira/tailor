namespace Application.Core.DTOs.Order
{
    public class OrderComponentDto
    {
        public int ComponentId { get; set; }
        public decimal Quantity { get; set; }
        public decimal UnitPrice { get; set; }
    }
}
