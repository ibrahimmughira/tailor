namespace Application.Infrastructure.Data.Configurations.OrderConfig
{
    public class OrderMeasurementConfiguration : IEntityTypeConfiguration<OrderMeasurement>
    {
        public void Configure(EntityTypeBuilder<OrderMeasurement> builder)
        {
            builder.ToTable("OrderMeasurements");
            builder.Property(m => m.MeasurementName).HasMaxLength(200).IsRequired();
            builder.Property(m => m.Value).HasColumnType("decimal(18,2)");
        }
    }
}
