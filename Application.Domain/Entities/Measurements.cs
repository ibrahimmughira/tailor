using Application.Domain.Entities.Garment;

namespace Application.Domain.Entities
{
    //[Owned]
    public class Measurements : IntEntity
    {
        [Required] public MeasurementType Name { get; set; } = MeasurementType.Chest; // "محيط الصدر"
        [Required] public string ImageUrl { get; set; } = string.Empty; // صورة توضيحية
        public ICollection<GarmentMeasurements> GarmentMeasurements { get; set; } = new HashSet<GarmentMeasurements>();
    }
}
