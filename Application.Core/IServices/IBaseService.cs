namespace Application.Core.IServices
{
    public interface IBaseService<Model, ViewModel> where Model : class where ViewModel : class
    {
        Result<Model> get<Id>(Id id);
        Task<Result<Model>> getAsync<Id>(Id id);
        IEnumerable<Model> getAll();
        Task<IEnumerable<Model>> getAllAsync();
        Result<Model> Add(ViewModel model);
        Task<Result<Model>> addAsync(ViewModel model);
        Task<Result<Model>> update<Id>(Id id, ViewModel model);
        Task<Result<Model>> delete<Id>(Id id, ViewModel model);
    }
}
