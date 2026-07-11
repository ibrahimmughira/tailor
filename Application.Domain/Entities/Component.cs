using Application.Domain.Entities.Garment;

namespace Application.Domain.Entities
{
    public class Component : IntEntity
    {
        [Required] public string Name { get; set; } = string.Empty;
        [Required] public string imageFileName { get; set; } = string.Empty;
        [Required] public int CategoryId { get; set; }
        public Category Category { get; set; } = default!;
        [Required] public int StockQuantity { get; set; }
        [Required] public UnitType? Unit { get; set; }
        [Required] public decimal UnitPrice { get; set; } // السعر الأساسي للوحدة الواحدة (قبل أي تكاليف إضافية)

        public DateTime CreateAt { get; set; } = DateTime.Now;
        public ICollection<ComponentAttribute> ComponentAttributes { get; set; } = new List<ComponentAttribute>();
        public ICollection<CategoryComponent> CategoryComponents { get; set; } = new List<CategoryComponent>();

    }
}
