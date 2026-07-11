using Application.Domain.Entities;

namespace Application.Infrastructure.Data.Configurations
{
    public class CategoryConfiguration : IEntityTypeConfiguration<Category>
    {
        public void Configure(EntityTypeBuilder<Category> builder)
        {
            builder.ToTable("Categories");
            builder.HasIndex(c => c.Name)
                   .IsUnique();

            builder.Property(c => c.Name)
                   .HasMaxLength(200);

            builder.Property(e => e.Type).HasConversion<string>();
        }
    }
}
