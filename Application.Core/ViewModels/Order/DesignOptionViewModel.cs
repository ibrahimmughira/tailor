namespace Application.Core.ViewModels.Order
{
    public class DesignOptionViewModel
    {
        public string AttributeName { get; set; } = string.Empty; // مثال: "الياقة"
        public string OptionValue { get; set; } = string.Empty;   // "ياقة واقفة"
        public string? ImageUrl { get; set; }
    }
}
