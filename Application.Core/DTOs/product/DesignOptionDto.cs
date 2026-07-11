namespace Application.Core.DTOs.product
{
    public class DesignOptionDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string OptionType { get; set; } = string.Empty;
        public bool IsRequired { get; set; }
        public List<DesignOptionValueDto> Values { get; set; } = new();
    }
}