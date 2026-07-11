using Application.Core.DTOs.Order;
using Application.Core.ViewModels.Order;
using Application.Domain.Common.Enums;

namespace Application.Core.IServices
{
    public interface IOrderService
    {
        Task<Result<OrderViewModel>> Create(Order order);
        Task<Result<OrderDetailsDto>> getAsync(int id, string? baseUrl = null);
        Task<Result<OrderDetailsViewModel>> getOrderByTailorAsync(int id, string tailorId, string? baseUrl = null);
        Task<Result<OrderDetailsDto>> UpdateOrderStatus(int id, OrderStatus status);
        Task<Result> UpdateOrderAsync(int orderId, UpdateOrderDto dto, string currentUserId, IList<string> roles);

        Task<Result<List<OrderEditHistoryDto>>> GetHistoryForOrderAsync(int orderId);
    }
}
