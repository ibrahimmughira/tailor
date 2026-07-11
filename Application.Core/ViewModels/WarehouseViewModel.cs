using Application.Core.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Application.Core.ViewModels
{
    public class WarehouseViewModel
    {
        [Required] public int CategoryId { get; set; } //Category
        public string ItemId { get; set; } = Guid.NewGuid().ToString();
        public ICollection<SelectListItem>? Categories { get; set; } // قماش - خيط - ازرار 
        [Required, MinLength(3)] public string Name { get; set; } = string.Empty;
        [Range(0, int.MaxValue), DataType(DataType.Currency)] public string Size { get; set; } = string.Empty;// الحجم
        [Range(0, int.MaxValue), DataType(DataType.Currency)] public string Weight { get; set; } = string.Empty; // العرض
        [Range(0, int.MaxValue), DataType(DataType.Currency)] public string Height { get; set; } = string.Empty; // الطول
        public string Color { get; set; } = string.Empty;
        public List<string> ColorList { get; set; } = new() { "احمر", "ابيض", "ازرق", "اسود" };
        [Range(0, int.MaxValue), DataType(DataType.Currency)] public string Quantity { get; set; } = string.Empty; // الكمية
        public List<IFormFile>? Files { get; set; }
    }
}
