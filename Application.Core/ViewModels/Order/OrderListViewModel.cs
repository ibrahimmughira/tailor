using Application.Domain.Common.Enums;

namespace Application.Core.ViewModels.Order
{
    public class OrderListViewModel
    {
        public List<OrderItemViewModel> Orders { get; set; } = new();
        public OrderStatus? StatusFilter { get; set; }

    }
}
