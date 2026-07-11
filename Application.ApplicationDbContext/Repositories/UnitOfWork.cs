using Microsoft.EntityFrameworkCore.Storage;

namespace Application.Infrastructure.Repositories
{
    public class UnitOfWork : IUnitOfWork
    {
        #region Props
        private readonly ApplicationDbContext _context;
        private IDbContextTransaction? _transaction;
        public IBaseRepository<Category> Categories { get; set; }
        public IBaseRepository<Warehouse> Warehouse { get; set; }
        public IBaseRepository<Order> Orders { get; set; }
        public IBaseRepository<Design> Designs { get; set; }
        public IBaseRepository<ApplicationUser> ApplicationUsers { get; set; }
        #endregion
        #region Constructor
        public UnitOfWork(ApplicationDbContext context)
        {
            _context = context;
            Categories = new BaseRepository<Category>(_context);
            Warehouse = new BaseRepository<Warehouse>(_context);
            Orders = new BaseRepository<Order>(_context);
            Designs = new BaseRepository<Design>(_context);
            ApplicationUsers = new BaseRepository<ApplicationUser>(_context);
        }
        #endregion

        #region Methods

        private int Complete() => _context.SaveChanges();

        private async Task<int> CompleteAsync() => await _context.SaveChangesAsync();

        private void Dispose() => _context.Dispose();
        private async Task DisposeAsync() => await _context.DisposeAsync();

        private async Task BeginTransactionAsync() => _transaction = await _context.Database.BeginTransactionAsync();
        private void BeginTransaction() => _transaction = _context.Database.BeginTransaction();

        private async Task RollbackTransactionAsync() => await _context.Database.RollbackTransactionAsync();
        private void RollbackTransaction() => _context.Database.RollbackTransaction();

        public async Task CommitTransactionAsync()
        {
            try
            {
                await CompleteAsync();
                await _transaction.CommitAsync();
            }
            catch
            {
                await RollbackTransactionAsync();  // التراجع في حالة فشل الحفظ
            }
            finally
            {
                await DisposeAsync();
            }
        }

        public void CommitTransaction()
        {
            try
            {
                Complete();
                _transaction.Commit();
            }
            catch
            {
                RollbackTransaction();  // التراجع في حالة فشل الحفظ
            }
            finally
            {
                Dispose();
            }
        }

        int IUnitOfWork.Complete()
        {
            return Complete();
        }

        Task<int> IUnitOfWork.CompleteAsync()
        {
            return CompleteAsync();
        }

        Task IUnitOfWork.BeginTransactionAsync()
        {
            return BeginTransactionAsync();
        }

        void IUnitOfWork.BeginTransaction()
        {
            BeginTransaction();
        }

        Task IUnitOfWork.RollbackTransactionAsync()
        {
            return RollbackTransactionAsync();
        }

        void IUnitOfWork.RollbackTransaction()
        {
            RollbackTransaction();
        }

        void IDisposable.Dispose()
        {
            Dispose();
        }

        #endregion
    }
}
