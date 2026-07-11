namespace Application.Core.DTOs.Components
{
    public class ComponentAttributeUpdateDto
    {
        [Required] public string Name { get; set; } = string.Empty;
        [Required] public string DataType { get; set; } = string.Empty;
        public string Value { get; set; } = string.Empty;
    }

}
