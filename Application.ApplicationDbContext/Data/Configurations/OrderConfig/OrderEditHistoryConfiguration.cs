
namespace Application.Infrastructure.Data.Configurations.OrderConfig
{
    public class OrderEditHistoryConfiguration : IEntityTypeConfiguration<OrderEditHistory>
    {
        public void Configure(EntityTypeBuilder<OrderEditHistory> builder)
        {
            builder.ToTable("OrderEditHistories");
            builder.Property(h => h.EditedByUserId).IsRequired();
            builder.Property(h => h.OrderId).IsRequired();
            builder.Property(h => h.FieldName).IsRequired().HasMaxLength(100);
            builder.Property(h => h.OldValue).HasMaxLength(500);
            builder.Property(h => h.NewValue).HasMaxLength(500);
            builder.HasOne(h => h.Order).WithMany(o => o.EditHistories)
                .HasForeignKey(h => h.OrderId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
