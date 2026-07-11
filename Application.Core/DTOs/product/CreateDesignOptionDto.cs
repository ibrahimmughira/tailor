namespace Application.Core.DTOs.product
{
    public class CreateDesignOptionDto
    {
        [Required] public string Name { get; set; } = string.Empty;
        [Required] public string OptionType { get; set; } = "Select";
        public bool IsRequired { get; set; }
        public List<CreateDesignOptionValueDto> Values { get; set; } = new();
    }
}