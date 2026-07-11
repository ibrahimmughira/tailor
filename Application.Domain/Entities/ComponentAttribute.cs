namespace Application.Domain.Entities
{
    public class ComponentAttribute : IntEntity
    {
        [Required] public string Name { get; set; } = string.Empty;
        [Required] public FormFieldType DataType { get; set; }
        public ICollection<ComponentAttributeValue> AttributeValue { get; set; } = new List<ComponentAttributeValue>();
    }
}
