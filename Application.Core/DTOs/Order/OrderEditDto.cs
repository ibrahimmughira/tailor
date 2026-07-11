using Application.Domain.Common.Enums;
using Application.Shared.Attributes;


namespace Application.Core.DTOs.Order
{
    public class OrderEditDto
    {
        public int CategoryId { get; set; }
        public decimal Discount { get; set; }
        public DateTime DeliveryAfter { get; set; }
        public decimal TotalPrice { get; set; }
        public List<OrderMeasurementDto> Measurements { get; set; } = new();
        public List<int> SelectedDesignOptionIds { get; set; } = new();
        public List<OrderComponentDto> Components { get; set; } = new();
    }
}
