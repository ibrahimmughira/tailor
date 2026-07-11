namespace Application.Core.DTOs.Order
{
    public class OrderEditHistoryDto
    {
        public int Id { get; set; }
        public int OrderId { get; set; }
        public string FieldName { get; set; } = string.Empty;   // اسم الحقل كما سيظهر للمستخدم (بالعربية)
        public string OldValue { get; set; } = string.Empty;
        public string NewValue { get; set; } = string.Empty;
        public DateTime ChangedAt { get; set; }
        public string EditedByUserName { get; set; } = string.Empty; // اسم المستخدم الذي أجرى التعديل
    }

}
