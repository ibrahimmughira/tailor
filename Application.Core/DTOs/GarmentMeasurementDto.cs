namespace Application.Core.DTOs
{
    public class GarmentMeasurementDto
    {
        public int Id { get; set; }
        public int CategoryId { get; set; }
        public string CategoryName { get; set; } = string.Empty;
        public List<string> Measurements { get; set; } = new();
    }
}
