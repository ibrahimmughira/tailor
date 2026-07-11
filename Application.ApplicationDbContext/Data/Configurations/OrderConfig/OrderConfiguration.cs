namespace Application.Infrastructure.Data.Configurations.OrderConfig
{
    public class OrderConfiguration : IEntityTypeConfiguration<Order>
    {
        public void Configure(EntityTypeBuilder<Order> builder)
        {
            builder.ToTable("Orders");

            //builder.Property(x => x.Status)
            //       .HasConversion<string>();
            builder.HasOne(o => o.Customer)
                   .WithMany()
                   .HasForeignKey(o => o.CustomerId)
                   .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne(o => o.Category)
                   .WithMany()
                   .HasForeignKey(o => o.CategoryId)
                   .OnDelete(DeleteBehavior.Restrict);

            builder.HasMany(o => o.OrderMeasurements)
                   .WithOne(m => m.Order)
                   .HasForeignKey(m => m.OrderId)
                   .OnDelete(DeleteBehavior.Cascade);

            builder.HasMany(o => o.OrderDesigns)
                   .WithOne(d => d.Order)
                   .HasForeignKey(d => d.OrderId)
                   .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
