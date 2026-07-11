namespace Application.Infrastructure.Data.Configurations
{
    public class ComponentAttributeValueConfiguration : IEntityTypeConfiguration<ComponentAttributeValue>
    {
        public void Configure(EntityTypeBuilder<ComponentAttributeValue> builder)
        {
            builder.ToTable("ComponentAttributeValues");
            builder.Property(v => v.Value).HasMaxLength(500).IsRequired();
        }
    }
}
