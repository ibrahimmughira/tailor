namespace Application.Core.Models
{
    public class Design
    {
        public int Id { get; set; }
        public int Garment { get; set; } // تصميم الثوب العام
        public int ButtonPattern { get; set; } // تصميم الازرار
        public int CollarShape { get; set; } //تصميم الياقة
        public int SleeveDesign { get; set; } //تصميم الاكمام
    }
}
