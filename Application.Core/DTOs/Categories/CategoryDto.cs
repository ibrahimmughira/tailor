using Application.Domain.Common.Enums;

namespace Application.Core.DTOs.Categories
{
    public class CategoryDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public int ComponentCount { get; set; }
        public string Type { get; set; } = string.Empty;
        public int AttributeCount { get; set; }

    }
}
