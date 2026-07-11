using Application.Domain.Common;
using Microsoft.AspNetCore.Identity;

namespace Application.Infrastructure.Data
{
    public class ApplicationDbContext : BaseDbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> dbContextOptions) : base(dbContextOptions)
        {

        }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            base.OnConfiguring(optionsBuilder);
        }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);


            //foreach (var entityType in builder.Model.GetEntityTypes())
            //{
            //    if (typeof(BaseEntity).IsAssignableFrom(entityType.ClrType))
            //    {
            //        builder.Entity(entityType.ClrType);
            //    }
            //}
            //var types = typeof(BaseEntity).Assembly.GetTypes()
            //    .Where(t => typeof(BaseEntity).IsAssignableFrom(t)
            //             && !t.IsAbstract
            //             && !t.IsGenericType);

            //foreach (var type in types)
            //{
            //    builder.Entity(type);
            //}

            var entityTypes = typeof(ApplicationDbContext).Assembly.GetTypes()
    .Where(t => t.IsClass
             && !t.IsAbstract
             && t.BaseType != null
             && t.BaseType.IsGenericType
             && t.BaseType.GetGenericTypeDefinition() == typeof(BaseEntity<>));

            foreach (var type in entityTypes)
            {
                builder.Entity(type);
            }
            #region  Entities
            builder.Entity<ApplicationUser>().ToTable("Users", "Security");
            builder.Entity<IdentityRole>().ToTable("Roles", "Security");
            builder.Entity<IdentityUserRole<string>>().ToTable("UserRoles", "Security");
            builder.Entity<IdentityUserClaim<string>>().ToTable("UserClaims", "Security");
            builder.Entity<IdentityUserLogin<string>>().ToTable("UserLogins", "Security");
            builder.Entity<IdentityRoleClaim<string>>().ToTable("RoleClaims", "Security");
            builder.Entity<IdentityUserToken<string>>().ToTable("UserTokens", "Security");
            builder.HasDefaultSchema("System");
            #endregion
            #region Configurations
            builder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
            #endregion
        }
    }
}
