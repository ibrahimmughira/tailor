namespace Application.Core.DTOs.product
{
    public class DesignsAlbumDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string ThumbnailUrl { get; set; } = string.Empty;
    }

}