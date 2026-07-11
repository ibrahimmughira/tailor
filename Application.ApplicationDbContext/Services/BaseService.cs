using Application.Core;

namespace Application.Infrastructure.Services
{
    public class BaseServices<Model, ViewModel> : IBaseService<Model, ViewModel> where Model : class where ViewModel : class
    {

        virtual public Result<Model> Add(ViewModel model)
        {
            throw new NotImplementedException();
        }

        virtual public Task<Result<Model>> addAsync(ViewModel model)
        {
            throw new NotImplementedException();
        }

        virtual public Task<Result<Model>> delete<Id>(Id id, ViewModel model)
        {
            throw new NotImplementedException();
        }

        virtual public Result<Model> get<Id>(Id id)
        {
            throw new NotImplementedException();
        }

        virtual public IEnumerable<Model> getAll()
        {
            throw new NotImplementedException();
        }

        virtual public Task<IEnumerable<Model>> getAllAsync()
        {
            throw new NotImplementedException();
        }

        virtual public Task<Result<Model>> getAsync<Id>(Id id)
        {
            throw new NotImplementedException();
        }

        virtual public Task<Result<Model>> update<Id>(Id id, ViewModel model)
        {
            throw new NotImplementedException();
        }
    }
}
