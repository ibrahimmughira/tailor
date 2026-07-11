namespace Application.Domain.Entities
{
    public class ComponentAttributeValue : IntEntity
    {
        [Required] public string Value { get; set; } = string.Empty;
        // العلاقات
        [Required] public int AttributeId { get; set; }
        public ComponentAttribute Attribute { get; set; } = default!;
    }
}
