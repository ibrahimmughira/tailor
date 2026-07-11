namespace Application.Core.DTOs.product
{
    public class CreateDesignsAlbumDto
    {
        [Required] public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        [Required] public string ThumbnailUrl { get; set; } = string.Empty;
    }
}