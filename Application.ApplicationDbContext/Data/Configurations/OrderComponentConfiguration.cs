namespace Application.Infrastructure.Data.Configurations
{
    public class OrderComponentConfiguration : IEntityTypeConfiguration<OrderComponent>
    {
        public void Configure(EntityTypeBuilder<OrderComponent> builder)
        {
            builder.ToTable("OrderComponents");
            builder.HasOne(oc => oc.Order)
                   .WithMany(o => o.OrderComponents)   // سنضيف هذه الخاصية لكيان Order
                   .HasForeignKey(oc => oc.OrderId)
                   .OnDelete(DeleteBehavior.Cascade);

            builder.HasOne(oc => oc.Component)
                   .WithMany()
                   .HasForeignKey(oc => oc.ComponentId)
                   .OnDelete(DeleteBehavior.Cascade);

            builder.Property(oc => oc.Quantity).HasColumnType("decimal(18,2)");
            builder.Property(oc => oc.UnitPrice).HasColumnType("decimal(18,2)");
        }
    }
}
