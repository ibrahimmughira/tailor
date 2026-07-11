namespace Application.Domain.Entities
{
    public class OrderComponent : IntEntity
    {
        public int OrderId { get; set; }
        public Order Order { get; set; } = default!;

        public int ComponentId { get; set; }
        public Component Component { get; set; } = default!;

        public decimal Quantity { get; set; }
        public decimal UnitPrice { get; set; } // سعر الوحدة وقت الطلب
    }
}
