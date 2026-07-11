using Application.Domain.Entities.Garment;

namespace Application.Domain.Entities
{
    //[Owned]
    public class OrderDesign : IntEntity
    {
        public int OrderId { get; set; }
        public Order Order { get; set; } = default!;
        public int GarmentAttributeOptionId { get; set; }
        public GarmentAttributeOption GarmentAttributeOption { get; set; } = default!;
    }
}
