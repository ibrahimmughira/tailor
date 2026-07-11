namespace Application.Core.DTOs
{
    public class CreateGarmentMeasurementDto
    {
        public int CategoryId { get; set; }
        public List<string> Measurements { get; set; } = new();
    }
}
