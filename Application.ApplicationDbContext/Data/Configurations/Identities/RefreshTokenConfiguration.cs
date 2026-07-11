using Boilerplate.Domain.Entities.Identity;

namespace Application.Infrastructure.Data.Configurations.Identities
{
    public class RefreshTokenConfiguration : IEntityTypeConfiguration<RefreshToken>
    {
        public void Configure(EntityTypeBuilder<RefreshToken> builder)
        {
            builder.ToTable("RefreshTokens");
        }
    }
}
