using Application.Core.Common.Interfaces;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;

namespace Application.Infrastructure.Data
{
    public abstract class BaseDbContext : IdentityDbContext<ApplicationUser>, IApplicationDbContext
    {
        protected BaseDbContext(DbContextOptions options) : base(options) { }

        public int SaveChanges()
        {
            return base.SaveChanges();
        }

        public async Task<int> SaveChangesAsync()
        {
            return await base.SaveChangesAsync();
        }

        public Task<IDbContextTransaction> BeginTransactionAsync()
        {
            return Database.BeginTransactionAsync();
        }

        public Task CommitTransactionAsync(IDbContextTransaction transaction)
        {
            return transaction.CommitAsync();
        }

        public void RollbackTransaction()
        {
            Database.RollbackTransaction();
        }

        public Task<IDbContextTransaction> BeginTransactionAsync(CancellationToken cancellationToken = default)
        {
            return Database.BeginTransactionAsync();

        }

        public Task CommitTransactionAsync(IDbContextTransaction transaction, CancellationToken cancellationToken = default)
        {
            return Database.CommitTransactionAsync();

        }

        public Task RollbackTransactionAsync(IDbContextTransaction transaction, CancellationToken cancellationToken = default)
        {
            return Database.RollbackTransactionAsync();

        }
    }
}
