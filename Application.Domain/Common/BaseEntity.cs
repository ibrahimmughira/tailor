namespace Application.Domain.Common
{
    public abstract class BaseEntity<TId>
    {
        public TId Id { get; set; } = default!;
    }

    // الكلاس الافتراضي الذي يستخدم Guid كـ string كما فعلت أنت
    public abstract class BaseEntity : BaseEntity<string>
    {
        public string Id { get; set; }
    }
}
