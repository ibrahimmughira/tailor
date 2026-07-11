namespace Application.Core.DTOs.product
{
    public class CreateDesignOptionValueDto
    {
        [Required] public string Value { get; set; } = string.Empty;
        public int? ComponentId { get; set; }
        public decimal? AdditionalQuantity { get; set; }
        public List<CreateDesignsAlbumDto> Albums { get; set; } = new();
    }
}