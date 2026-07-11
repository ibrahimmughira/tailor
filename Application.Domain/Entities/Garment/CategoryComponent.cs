namespace Application.Domain.Entities.Garment
{
    public class CategoryComponent : IntEntity
    {
        public int CategoryId { get; set; }
        public Category Category { get; set; } = default!;

        public int ComponentId { get; set; }
        public Component Component { get; set; } = default!;
    }
}
