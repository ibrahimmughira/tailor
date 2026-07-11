namespace Application.Domain.Entities.Garment
{
    public class GarmentAttribute : IntEntity
    {
        [Required] public string Name { get; set; } = string.Empty; // "الياقة" أو "الأكمام" أو "الأزرار" ... إلخ

        [Required] public string ImageUrl { get; set; } = string.Empty; // صورة تمثل هذه الخاصية (مثلاً صورة لياقة معينة أو نوع أكمام معين)
        [Required] public int CategoryId { get; set; }
        public Category Category { get; set; } = new();
        public ICollection<GarmentAttributeOption> Options { get; set; } = new List<GarmentAttributeOption>();
    }
}
