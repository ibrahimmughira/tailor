namespace Application.Domain.Entities
{
    public class Customer : IntEntity
    {
        public string Name { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;

        public ICollection<Order> Orders { get; set; } = new List<Order>();

    }
}
