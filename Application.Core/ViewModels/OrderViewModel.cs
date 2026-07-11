namespace Application.Core.ViewModels
{

    public class OrderViewModel
    {
        /*-------------Tailor--------------------*/
        public string TailorId { get; set; } = string.Empty;
        public ApplicationUser? Tailor { get; set; }
        /*-------------Customer---------------*/
        [Required] public string CustomerName { get; set; } = string.Empty;
        [Required] public string CustomerPhone { get; set; } = string.Empty;
        /*-------------Designs--------------*/
        [Required] public string GarmentDesign { get; set; } = string.Empty; // تصميم الثوب 
        [Required] public string CollarShapeDesign { get; set; } = string.Empty;  //تصميم الياقة
        [Required] public string ButtonDesign { get; set; } = string.Empty; // تصميم الازرار
        [Required] public string SleeveDesign { get; set; } = string.Empty;  //تصميم الاكمام
        [Required] public string ButtonType { get; set; } = string.Empty;   // نوع الازارا
        [Required] public string FabricType { get; set; } = string.Empty;   //نوع القماش
        /*-------------Sizes--------------*/
        public SizeViewModel Sizes { get; set; } = new();
        /*-------------OrderDetails--------------*/
        public DateTime CreateAt { get; set; }
        public DateTime DeliveryAfter { get; set; }
        [Required] public double TotalPrice { get; set; }// السعر الاجمالي
        [Required] public double ADeposit { get; set; } // المقدم 

    }

}
