namespace Application.Infrastructure.Data.Configurations
{
    public class ComponentConfiguration : IEntityTypeConfiguration<Component>
    {
        public void Configure(EntityTypeBuilder<Component> builder)
        {
            builder.ToTable("Components");
            builder.Property(c => c.Name).HasMaxLength(200).IsRequired();
            builder.Property(c => c.Unit).HasMaxLength(50);
            builder.HasIndex(c => c.CategoryId); // تسريع الاستعلامات
            builder.Property(c => c.Unit)
       .HasConversion<string>()
       .HasMaxLength(20);
            builder.Property(c => c.UnitPrice).HasColumnType("decimal(18,2)");

            builder.HasMany(c => c.ComponentAttributes)
       .WithOne()
       .OnDelete(DeleteBehavior.Cascade);

        }
    }

}
