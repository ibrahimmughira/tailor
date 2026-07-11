namespace Application.Core.ViewModels.Order
{
    public class OrderEditViewModel
    {
        public decimal Discount { get; set; }
        public DateTime DeliveryAfter { get; set; }
        public decimal TotalPrice { get; set; }
        public List<DesignEditItem> Designs { get; set; } = new();
        public List<MeasurementViewModel> Measurements { get; set; } = new();
        public List<ConsumedComponentViewModel> Components { get; set; } = new();
    }

}
