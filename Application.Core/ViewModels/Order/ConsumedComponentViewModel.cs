namespace Application.Core.ViewModels.Order
{
    public class ConsumedComponentViewModel
    {
        public string ComponentName { get; set; } = string.Empty;
        public decimal UnitPrice { get; set; }
        public decimal Quantity { get; set; }
        public decimal LineTotal => UnitPrice * Quantity;
        public string? ImageUrl { get; set; } // ⬅️ أضف هذا

    }
}
