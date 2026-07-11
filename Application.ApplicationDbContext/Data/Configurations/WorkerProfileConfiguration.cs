using Application.Domain.Common.Enums;
using Application.Domain.Entities.Worker;

namespace Application.Infrastructure.Data.Configurations
{
    public class WorkerProfileConfiguration : IEntityTypeConfiguration<WorkerProfile>
    {
        public void Configure(EntityTypeBuilder<WorkerProfile> builder)
        {
            builder.Property(w => w.FullName)
                .IsRequired()
                .HasMaxLength(100);
            builder.Property(w => w.Phone)
                .HasMaxLength(20);
            builder.Property(w => w.JobTitle)
                .HasMaxLength(100)
                .HasDefaultValue(WorkerType.Tailor.ToString());
            builder.Property(w => w.Address)
                .HasMaxLength(250);
            builder.Property(w => w.ImageFileName)
                .HasMaxLength(500);
            builder.Property(w => w.Salary)
                .HasColumnType("decimal(18,2)");
            builder.HasOne(w => w.User)
                .WithOne()
                .HasForeignKey<WorkerProfile>(w => w.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
