namespace Application.Domain.Entities.Garment
{
    //[Owned]
    public class GarmentMeasurements : IntEntity
    {
        [Required] public int CategoryId { get; set; }
        public Category Category { get; set; } = new();
        [Required] public string Measurements { get; set; } = default!;
    }
}
