namespace Application.Infrastructure.Data.Configurations.OrderConfig
{
    public class OrderDesignConfiguration : IEntityTypeConfiguration<OrderDesign>
    {
        public void Configure(EntityTypeBuilder<OrderDesign> builder)
        {
            builder.ToTable("OrderDesigns");

            builder.HasOne(d => d.GarmentAttributeOption)
                   .WithMany()
                   .HasForeignKey(d => d.GarmentAttributeOptionId)
                   .OnDelete(DeleteBehavior.Restrict);
            builder.HasOne(d => d.Order)
                   .WithMany(o => o.OrderDesigns)
                   .HasForeignKey(d => d.OrderId)
                   .OnDelete(DeleteBehavior.Cascade);
            builder.HasIndex(d => new { d.OrderId, d.GarmentAttributeOptionId })
                   .IsUnique();
        }
    }
}
