namespace Application.Domain.Entities.Garment
{
    public class GarmentAttributeOption : IntEntity
    {
        public int GarmentAttributeId { get; set; }
        public GarmentAttribute GarmentAttribute { get; set; } = default!;

        [Required] public string Value { get; set; } = string.Empty; // "ياقة واقفة"
        [Required] public string ImageUrl { get; set; } = string.Empty; // صورة الخيار

        // ربط اختياري بالمخزون
        public int? ComponentId { get; set; }
        public Component? Component { get; set; }
        public decimal? AdditionalQuantity { get; set; }

    }
}
