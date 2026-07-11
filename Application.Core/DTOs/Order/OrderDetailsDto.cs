using Application.Core.ViewModels.Order;
using Application.Domain.Common.Enums;

namespace Application.Core.DTOs.Order
{
    public class OrderDetailsDto
    {
        //  الطلب
        public int Id { get; set; }
        public string OrderNumber { get; set; } = string.Empty;
        // الخياط 
        public string TailorId { get; set; } = string.Empty;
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
        public string Status { get; set; }
        public List<string> AllowedNextStatuses { get; set; }
                = Enum.GetNames(typeof(OrderStatus)).ToList();
        // التواريخ
        public DateTime CreatedAt { get; set; }
        public DateTime DeliveryAfter { get; set; }
        public DateTime? Finished { get; set; }
    }
}
