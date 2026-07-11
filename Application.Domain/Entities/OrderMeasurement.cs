namespace Application.Domain.Entities
{
    public class OrderMeasurement : IntEntity
    {
        [Required] public int OrderId { get; set; }
        public Order Order { get; set; } = default!;

        [Required] public string MeasurementName { get; set; } = string.Empty;
        [Required] public decimal Value { get; set; }

    }
}
