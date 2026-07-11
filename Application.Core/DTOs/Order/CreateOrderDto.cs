using Application.Domain.Common.Enums;

namespace Application.Core.DTOs.Order
{
    public class CreateOrderDto
    {
        [Required] public int CustomerId { get; set; }

        [Required] public int CategoryId { get; set; }
        public List<OrderMeasurementDto> Measurements { get; set; } = new();
        public List<int> SelectedDesignOptionIds { get; set; } = new();
        public decimal TotalPrice { get; set; }
        public decimal Discount { get; set; }
        public DateTime DeliveryAfter { get; set; }
        public CustomerDto? NewCustomer { get; set; }
        public List<OrderComponentDto> Components { get; set; } = new();

    }
}
