using Application.Domain.Entities.Garment;

namespace Application.Infrastructure.Data.Configurations
{
    public class CategoryComponentConfiguration : IEntityTypeConfiguration<CategoryComponent>
    {
        public void Configure(EntityTypeBuilder<CategoryComponent> builder)
        {
            builder.ToTable("CategoryComponents");
            builder.HasOne(cc => cc.Category)
                   .WithMany()
                   .HasForeignKey(cc => cc.CategoryId)
                   .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne(cc => cc.Component)
                   .WithMany(c => c.CategoryComponents)
                   .HasForeignKey(cc => cc.ComponentId)
                   .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
