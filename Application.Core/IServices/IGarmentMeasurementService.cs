namespace Application.Core.IServices
{
    public interface IGarmentMeasurementService
    {
        Task<Result<GarmentMeasurementDto>> GetByCategoryIdAsync(int categoryId);
        Task<Result<GarmentMeasurementDto>> CreateOrUpdateAsync(CreateGarmentMeasurementDto dto);
    }
}
