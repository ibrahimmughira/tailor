namespace Application.Core.IServices
{
    public interface ITailorsService
    {
        Task<Result<List<TailorDto>>> GetTailorsAsync();
    }
}
