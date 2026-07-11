namespace Application.Core.DTOs.Components
{
    public class ComponentAttributeCreateDto
    {
        [Required] public string Name { get; set; } = string.Empty;

        // سنستقبلها كنص، ثم نحولها إلى FormFieldType
        [Required] public string DataType { get; set; } = string.Empty;

        public string Value { get; set; } = string.Empty;

        // قد نستقبل خيارات من الواجهة، لكننا لن نخزنها حالياً
        public List<string>? Options { get; set; }
    }

}
