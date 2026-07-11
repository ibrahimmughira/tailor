using Application.Core;
using Application.Core.Common.Interfaces;
using Application.Core.DTOs.Order;
using Application.Core.ViewModels.Order;
using Application.Domain.Common.Enums;
using Microsoft.AspNetCore.Identity;


namespace Application.Infrastructure.Services
{
    public class OrderService(IApplicationDbContext context, IMapper Mapper, UserManager<ApplicationUser> userManager) : IOrderService
    {
        private readonly IApplicationDbContext _context = context;
        private readonly IMapper _mapper = Mapper;
        private readonly UserManager<ApplicationUser> _userManager = userManager;

        public async Task<Result<OrderViewModel>> Create(Order order)
        {
            throw new NotImplementedException();
        }


        #region get order details by id
        public async Task<Result<OrderDetailsDto>> getAsync(int id, string? baseUrl)
        {

            var order = await _context.Set<Order>()
                .Include(o => o.Customer)
                .Include(o => o.Category)
                .Include(o => o.OrderDesigns).ThenInclude(d => d.GarmentAttributeOption).ThenInclude(opt => opt.GarmentAttribute)
                .Include(o => o.OrderMeasurements)
                .Include(o => o.OrderComponents).ThenInclude(oc => oc.Component)
                .FirstOrDefaultAsync(o => o.Id == id);

            var model = new OrderDetailsDto
            {
                Id = order.Id,
                TailorId = order.TailorId,
                OrderNumber = order.Id.ToString(),
                CustomerName = order.Customer.Name,
                CustomerPhone = order.Customer.Phone,
                Category = order.Category.Name,
                Designs = order.OrderDesigns.Select(d => new DesignOptionViewModel
                {
                    AttributeName = d.GarmentAttributeOption.GarmentAttribute.Name,
                    OptionValue = d.GarmentAttributeOption.Value,
                    ImageUrl = !string.IsNullOrEmpty(d.GarmentAttributeOption.ImageUrl)
             ? $"{baseUrl}/uploads/GarmentAttribute/{d.GarmentAttributeOption.ImageUrl}"
            : null
                }).ToList(),
                Measurements = order.OrderMeasurements.Select(m => new MeasurementViewModel
                {
                    MeasurementName = m.MeasurementName,
                    Value = m.Value
                }).ToList(),
                Components = order.OrderComponents.Select(c => new ConsumedComponentViewModel
                {
                    ComponentName = c.Component.Name,
                    UnitPrice = c.UnitPrice,
                    Quantity = c.Quantity,
                    ImageUrl = !string.IsNullOrEmpty(c.Component.imageFileName)
            ? $"{baseUrl}/uploads/components/{c.Component.imageFileName}"
            : null
                }).ToList(),
                TotalPrice = order.TotalPrice,
                Discount = order.Discount,
                Status = order.Status.ToString(),
                AllowedNextStatuses = GetNextStatuses(order.Status).Select(x => x.ToString())
    .ToList(),
                CreatedAt = order.CreateAt,
                DeliveryAfter = order.DeliveryAfter,
                Finished = order.Finished
            };

            if (order == null) return null;

            return Result<OrderDetailsDto>.Success(model);
        }

        public async Task<Result<OrderDetailsViewModel>> getOrderByTailorAsync(int id, string tailorId, string baseUrl)
        {
            bool tailorExists = await _userManager.Users.AnyAsync(u => u.Id == tailorId);

            if (!tailorExists)
                return Result<OrderDetailsViewModel>.Failure("Tailor not found.", 404);

            var order = await getAsync(id, baseUrl);

            var mapping = _mapper.Map<OrderDetailsViewModel>(order.Data);

            return Result<OrderDetailsViewModel>.Success(mapping);

        }

        public async Task<Result<List<OrderEditHistoryDto>>> GetHistoryForOrderAsync(int orderId)
        {
            var history = await _context.Set<OrderEditHistory>()
                .Where(h => h.OrderId == orderId)
                .OrderByDescending(h => h.ChangedAt)
                .Select(h => new OrderEditHistoryDto
                {
                    Id = h.Id,
                    OrderId = h.OrderId,
                    FieldName = h.FieldName,
                    OldValue = h.OldValue,
                    NewValue = h.NewValue,
                    ChangedAt = h.ChangedAt,
                    EditedByUserName = _context.Set<ApplicationUser>()
                        .Where(u => u.Id == h.EditedByUserId)
                        .Select(u => u.Email)
                        .FirstOrDefault() ?? "غير معروف"
                })
                .ToListAsync();

            return Result<List<OrderEditHistoryDto>>.Success(history);
        }

        #endregion

        #region update order 
        public async Task<Result<OrderDetailsDto>> UpdateOrderStatus(int id, OrderStatus status)
        {
            if (id == 0)
                return Result<OrderDetailsDto>.Failure("Invalid order ID.", 400);
            var order = await _context.Set<Order>().FirstOrDefaultAsync(o => o.Id == id);
            if (order == null)
                return Result<OrderDetailsDto>.Failure("Order not found.", 404);

            var nextStatuses = GetNextStatuses(order.Status);

            var nextStatus = nextStatuses.FirstOrDefault();
            order.Status = nextStatus;
            _context.Set<Order>().Update(order);
            _context.SaveChanges();

            var orderDetails = await getAsync(id, null);

            return Result<OrderDetailsDto>.Success(orderDetails.Data, "Order status updated successfully.");
        }
        public async Task<Result> UpdateOrderAsync(int orderId, UpdateOrderDto dto, string currentUserId, IList<string> roles)
        {
            var order = await _context.Set<Order>().FindAsync(orderId);
            if (order == null)
                return Result.Fail("الطلب غير موجود", 404);

            bool isAdmin = roles.Contains("Admin");
            var changes = new List<OrderEditHistory>();

            // --- الحالة ---
            if (dto.Status.HasValue && dto.Status != order.Status)
            {
                if (!isAdmin && !GetNextStatuses(order.Status).Contains(dto.Status.Value))
                    return Result.Fail("لا يمكنك تغيير الحالة إلى هذه القيمة", 403);

                changes.Add(CreateHistory(orderId, currentUserId, "Status", order.Status.ToString(), dto.Status.ToString()));
                order.Status = dto.Status.Value;
            }

            // --- الخياط (للمدير فقط) ---
            if (!string.IsNullOrWhiteSpace(dto.TailorId) && dto.TailorId != order.TailorId)
            {
                if (!isAdmin)
                    return Result.Fail("فقط المدير يمكنه تغيير الخياط المسؤول", 403);

                changes.Add(CreateHistory(orderId, currentUserId, "TailorId", order.TailorId, dto.TailorId));
                order.TailorId = dto.TailorId;
            }

            // --- الخصم ---
            if (dto.Discount.HasValue && dto.Discount != order.Discount)
            {
                changes.Add(CreateHistory(orderId, currentUserId, "Discount", order.Discount.ToString(), dto.Discount.ToString()));
                order.Discount = dto.Discount.Value;
            }

            // --- السعر الإجمالي ---
            if (dto.TotalPrice.HasValue && dto.TotalPrice != order.TotalPrice)
            {
                changes.Add(CreateHistory(orderId, currentUserId, "TotalPrice", order.TotalPrice.ToString(), dto.TotalPrice.ToString()));
                order.TotalPrice = dto.TotalPrice.Value;
            }

            // --- تاريخ التسليم ---
            if (dto.DeliveryAfter.HasValue && dto.DeliveryAfter != order.DeliveryAfter)
            {
                changes.Add(CreateHistory(orderId, currentUserId, "DeliveryAfter", order.DeliveryAfter.ToString(), dto.DeliveryAfter.ToString()));
                order.DeliveryAfter = dto.DeliveryAfter.Value;
            }

            // --- ملاحظات المدير ---
            if (dto.AdminNotes != null && dto.AdminNotes != order.AdminNotes)
            {
                if (!isAdmin)
                    return Result.Fail("فقط المدير يمكنه تعديل الملاحظات الإدارية", 403);

                changes.Add(CreateHistory(orderId, currentUserId, "AdminNotes", order.AdminNotes, dto.AdminNotes));
                order.AdminNotes = dto.AdminNotes;
            }

            if (changes.Any())
            {
                await _context.Set<OrderEditHistory>().AddRangeAsync(changes);
                await _context.SaveChangesAsync();
                return Result.Success("تم تحديث الطلب بنجاح");
            }

            return Result.Success("لم يتم إجراء أي تغييرات");
        }
        #endregion

        #region Private Methods
        private OrderEditHistory CreateHistory(int orderId, string userId, string field, string? oldVal, string? newVal)
        {
            return new OrderEditHistory
            {
                OrderId = orderId,
                EditedByUserId = userId,
                FieldName = field,
                OldValue = oldVal,
                NewValue = newVal,
                ChangedAt = DateTime.UtcNow
            };
        }

        private List<OrderStatus> GetNextStatuses(OrderStatus current)
        {
            return current switch
            {
                OrderStatus.Pending => new() { OrderStatus.InProgress, OrderStatus.Cancelled },
                OrderStatus.InProgress => new() { OrderStatus.Finished, OrderStatus.Cancelled },
                _ => new()
            };
        }
        #endregion
    }

}
