using Application.Domain.Common.Enums;

namespace Application.Core.ViewModels.Order
{
    public class OrderDetailsViewModel
    {
        public int Id { get; set; }
        public string OrderNumber { get; set; } = string.Empty;
        // العميل
        public string CustomerName { get; set; } = string.Empty;
        public string CustomerPhone { get; set; } = string.Empty;
        // المنتج والتصميم
        public string Category { get; set; } = string.Empty; // Category.Name
        public List<DesignOptionViewModel> Designs { get; set; } = new();
        // المقاسات
        public List<MeasurementViewModel> Measurements { get; set; } = new();
        // المكونات المستهلكة
        public List<ConsumedComponentViewModel> Components { get; set; } = new();
        // الأسعار
        public decimal TotalPrice { get; set; }
        public decimal Discount { get; set; }
        public decimal Remaining => TotalPrice - Discount;
        // الحالة
        public OrderStatus Status { get; set; }
        public List<OrderStatus> AllowedNextStatuses { get; set; } = new();
        // التواريخ
        public DateTime CreatedAt { get; set; }
        public DateTime DeliveryAfter { get; set; }
        public DateTime? Finished { get; set; }

    }
}
