using Application.Core.Models;
namespace Application.Core.IRepository
{
    public interface IUnitOfWork : IDisposable
    {
        #region Props
        public IBaseRepository<Category> Categories { get; set; }
        public IBaseRepository<Warehouse> Warehouse { get; set; }
        public IBaseRepository<Order> Orders { get; set; }
        public IBaseRepository<Design> Designs { get; set; }
        public IBaseRepository<ApplicationUser> ApplicationUsers { get; set; }

        #endregion
        int Complete();
        Task<int> CompleteAsync();
        public Task BeginTransactionAsync();
        public void BeginTransaction();
        public Task RollbackTransactionAsync();
        public void RollbackTransaction();
        public Task CommitTransactionAsync();
        public void CommitTransaction();
    }
}
