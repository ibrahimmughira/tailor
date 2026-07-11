using Application.Core.DTOs.Order;

namespace Application.App.APIsControllers
{
    public class OrdersController(IOrderService orderServices, ICurrentUserService _currentUserService) : APIControllerBase
    {
        private readonly IOrderService _orderService = orderServices;


        [HttpGet("{id}/history")]
        public async Task<IActionResult> GetOrderHistory(int id)
            => HandleResult(await _orderService.GetHistoryForOrderAsync(id));

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            return HandleResult(await _orderService.getAsync(id));
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateOrder(int id, [FromBody] UpdateOrderDto dto)
        {
            var userId = _currentUserService.GetUserId();
            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            var roles = await _currentUserService.GetRolesFromDbAsync();
            var result = await _orderService.UpdateOrderAsync(id, dto, userId, roles.ToList());
            return HandleResult(result);
        }
    }
}
