namespace Application.Core.ViewModels
{
    public class CreateOrderViewModel
    {
        public List<Customer> Customers { get; set; } = new();
        public List<Category> GarmentCategories { get; set; } = new(); // فقط Garment
                                                                       // يمكن إضافة قوائم أخرى حسب الحاجة
    }
}
