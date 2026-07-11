namespace Application.Core.Models
{
    public class Warehouse
    {
        public int Id { get; set; }
        public int CategoryId { get; set; } //Category
        public ICollection<Category>? Category { get; set; } // قماش - خيط - ازرار 
        public string Name { get; set; } = string.Empty;
        public string ItemId { get; set; } = string.Empty;
        public int Size { get; set; }// الحجم
        public int Weight { get; set; } // العرض
        public int Height { get; set; } // الطول
        public string Color { get; set; } = string.Empty;
        public int Quantity { get; set; } // الكمية
    }
}
