using Application.Domain.Common.Enums;

namespace Application.Core.ViewModels.Order
{
    public class OrderItemViewModel
    {
        public int Id { get; set; }
        public string OrderNumber { get; set; } = string.Empty;
        public string CustomerName { get; set; } = string.Empty;
        public string CustomerPhone { get; set; } = string.Empty;
        public string ProductName { get; set; } = string.Empty; // اسم الفئة أو الخاصية الأولى
        public decimal TotalPrice { get; set; }
        public decimal Discount { get; set; }
        public decimal Remaining => TotalPrice - Discount;
        public OrderStatus Status { get; set; }
        public DateTime DeliveryAfter { get; set; }
        public DateTime CreatedAt { get; set; }

    }
}
