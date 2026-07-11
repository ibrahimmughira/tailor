namespace Application.Core.DTOs.product
{
    public class DesignOptionValueDto
    {
        public int Id { get; set; }
        public string Value { get; set; } = string.Empty;
        public int? ComponentId { get; set; }
        public string? ComponentName { get; set; }
        public decimal? AdditionalQuantity { get; set; }
        public List<DesignsAlbumDto> Albums { get; set; } = new();
    }
}