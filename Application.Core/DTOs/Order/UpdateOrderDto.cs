using Application.Domain.Common.Enums;

namespace Application.Core.DTOs.Order
{
    public class UpdateOrderDto
    {
        public OrderStatus? Status { get; set; }
        public string? TailorId { get; set; }        // للمدير فقط
        public decimal? Discount { get; set; }
        public decimal? TotalPrice { get; set; }
        public DateTime? DeliveryAfter { get; set; }
        public string? AdminNotes { get; set; }  // أضف هذا الحقل

    }
}
