namespace Application.Core.DTOs.Components
{
    public class ComponentAttributeDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string DataType { get; set; } = string.Empty; // string تمثل FormFieldType
        public List<ComponentAttributeValueDto> AttributeValues { get; set; } = new();
    }
}
