namespace Application.Domain.Entities
{
    public class Order : IntEntity
    {

        /*-------------Tailor--------------------*/
        public string TailorId { get; set; } = string.Empty;
        public ApplicationUser? Tailor { get; set; }
        /*-------------Order--------------------*/
        /// <summary>
        /// ملاحظات إدارية خاصة، لا يراها العميل أو الخياط (تظهر فقط للمدير)
        /// </summary>
        public string? AdminNotes { get; set; } = string.Empty;

        /*-------------Category---------------*/
        public int CategoryId { get; set; }
        public Category Category { get; set; } = default!;

        /*-------------Customer---------------*/
        public int CustomerId { get; set; }
        public Customer Customer { get; set; } = new();
        /*-------------Designs--------------*/
        public ICollection<OrderDesign> OrderDesigns { get; set; } = new List<OrderDesign>();
        public ICollection<OrderComponent> OrderComponents { get; set; } = new List<OrderComponent>();

        /*-------------Sizes--------------*/
        public ICollection<OrderMeasurement> OrderMeasurements { get; set; } = new List<OrderMeasurement>();
        /*-------------OrderDetails--------------*/
        public decimal TotalPrice { get; set; }// السعر الاجمالي
        public decimal Discount { get; set; } // المقدم 
        public OrderStatus Status { get; set; } // المتبقي
        public DateTime? Finished { get; set; }
        public DateTime CreateAt { get; set; } = DateTime.Now;
        public DateTime DeliveryAfter { get; set; }
        public DateTime? ArchivedAt { get; set; } = null;

        public ICollection<OrderEditHistory> EditHistories { get; set; } = new List<OrderEditHistory>();
    }

}
