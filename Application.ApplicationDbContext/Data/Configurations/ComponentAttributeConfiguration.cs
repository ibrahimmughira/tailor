namespace Application.Infrastructure.Data.Configurations
{
    public class ComponentAttributeConfiguration : IEntityTypeConfiguration<ComponentAttribute>
    {
        public void Configure(EntityTypeBuilder<ComponentAttribute> builder)
        {
            builder.ToTable("ComponentAttributes");
            builder.Property(a => a.Name).HasMaxLength(200).IsRequired();
            builder.Property(a => a.DataType).HasConversion<string>().HasMaxLength(50);
        }
    }
}
