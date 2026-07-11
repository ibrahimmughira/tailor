using Application.Domain.Entities.Garment;


namespace Application.Infrastructure.Data.Configurations.Garment
{
    public class GarmentAttributeConfiguration : IEntityTypeConfiguration<GarmentAttribute>
    {
        public void Configure(EntityTypeBuilder<GarmentAttribute> builder)
        {
            builder.ToTable("GarmentAttributes");
            builder.Property(a => a.Name).HasMaxLength(200).IsRequired();

            // العلاقة مع Category
            builder.HasOne(a => a.Category)
                   .WithMany()                     // لا تحتاج ICollection في Category
                   .HasForeignKey(a => a.CategoryId)
                   .OnDelete(DeleteBehavior.Cascade);  // أو Restrict حسب الحاجة

            // العلاقة مع Options
            builder.HasMany(a => a.Options)
                   .WithOne(o => o.GarmentAttribute)
                   .HasForeignKey(o => o.GarmentAttributeId)
                   .OnDelete(DeleteBehavior.Cascade);
        }
    }

}
