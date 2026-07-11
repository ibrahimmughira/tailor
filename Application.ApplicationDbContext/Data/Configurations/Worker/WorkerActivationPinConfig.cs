using Application.Domain.Entities.Worker;

namespace Application.Infrastructure.Data.Configurations.Worker
{
    public class WorkerActivationPinConfig : IEntityTypeConfiguration<WorkerActivationPin>
    {
        public void Configure(EntityTypeBuilder<WorkerActivationPin> builder)
        {
            builder.ToTable("WorkerActivationPins");

            builder
                .HasOne(p => p.User)
                .WithMany()
                .HasForeignKey(p => p.UserId)
                .OnDelete(DeleteBehavior.Restrict); // أو NoAction

            builder
                .HasOne(p => p.CreatedBy)
                .WithMany()
                .HasForeignKey(p => p.CreatedById)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
