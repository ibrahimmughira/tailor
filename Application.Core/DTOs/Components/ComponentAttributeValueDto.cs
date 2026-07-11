namespace Application.Core.DTOs.Components
{
    public class ComponentAttributeValueDto
    {
        public int Id { get; set; }
        public string Value { get; set; } = string.Empty;
        public int AttributeId { get; set; }
    }
}
