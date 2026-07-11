namespace Application.Domain.Entities
{
    public class Category : IntEntity
    {
        [Required] public string Name { get; set; } = string.Empty;
        [Required] public CategoryType Type { get; set; } = CategoryType.Component; // Garment or Component

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        // العلاقات
        public ICollection<Component> Components { get; set; } = new List<Component>();
        public ICollection<ComponentAttribute> Attributes { get; set; } = new List<ComponentAttribute>();
    }
}
