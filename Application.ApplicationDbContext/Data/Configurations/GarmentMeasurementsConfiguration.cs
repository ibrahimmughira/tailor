using Application.Domain.Entities.Garment;

namespace Application.Infrastructure.Data.Configurations
{
    public class GarmentMeasurementsConfiguration : IEntityTypeConfiguration<GarmentMeasurements>
    {
        public void Configure(EntityTypeBuilder<GarmentMeasurements> builder)
        {
            builder.ToTable("GarmentMeasurements");
            builder.HasOne(gm => gm.Category)
                .WithMany()
                .HasForeignKey(gm => gm.CategoryId)
                .OnDelete(DeleteBehavior.Cascade); // أو Restrict حسب الحاجة
        }
    }
}
