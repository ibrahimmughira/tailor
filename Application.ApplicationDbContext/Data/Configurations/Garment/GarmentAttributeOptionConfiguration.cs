using Application.Domain.Entities.Garment;

namespace Application.Infrastructure.Data.Configurations.Garment
{
    public class GarmentAttributeOptionConfiguration : IEntityTypeConfiguration<GarmentAttributeOption>
    {
        public void Configure(EntityTypeBuilder<GarmentAttributeOption> builder)
        {
            builder.ToTable("GarmentAttributeOptions");
            builder.HasOne(o => o.GarmentAttribute)
                  .WithMany(a => a.Options)
                  .HasForeignKey(o => o.GarmentAttributeId)
                  .OnDelete(DeleteBehavior.Cascade);
            builder.Property(o => o.Value).HasMaxLength(200).IsRequired();
            builder.Property(o => o.ImageUrl).HasMaxLength(500).IsRequired();

        }
    }

}
