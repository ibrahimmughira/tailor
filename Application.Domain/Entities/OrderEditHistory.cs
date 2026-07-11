namespace Application.Domain.Entities
{
    public class OrderEditHistory : IntEntity
    {
        public int OrderId { get; set; }
        public Order Order { get; set; } = default!;
        public string EditedByUserId { get; set; } = string.Empty;
        public string FieldName { get; set; } = string.Empty;   // مثلاً "Status", "TailorId"
        public string? OldValue { get; set; }
        public string? NewValue { get; set; }
        public DateTime ChangedAt { get; set; } = DateTime.UtcNow;
    }
}
