using Application.Core.Common.Interfaces;
using Application.Core.DTOs;
using Application.Core.DTOs.Order;
using Application.Core.ViewModels.Order;
using Application.Domain.Common.Enums;
using Application.Domain.Entities.Garment;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Text.Json;

namespace Application.App.Controllers
{
    [Authorize]
    public class OrdersController : Controller
    {
        private readonly IOrderService _orderServices;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IApplicationDbContext _context; // مثيل واحد فقط

        public OrdersController(
            IOrderService orderServices,
            UserManager<ApplicationUser> userManager,
            IApplicationDbContext context) // حقن واحد
        {
            _orderServices = orderServices;
            _userManager = userManager;
            _context = context; // تعيين مباشر
        }
        // ======================== الصفحات الأساسية ========================
        public async Task<IActionResult> Index(OrderStatus? status)
        {
            var tailorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var query = _context.Set<Order>()
                .Where(o => o.TailorId == tailorId)
                .AsQueryable();

            if (status.HasValue)
                query = query.Where(o => o.Status == status.Value);

            var orders = await query
                .OrderByDescending(o => o.CreateAt)
                .Select(o => new OrderItemViewModel
                {
                    Id = o.Id,
                    OrderNumber = o.Id.ToString(), // أو o.OrderNumber لو موجود
                    CustomerName = o.Customer.Name,
                    CustomerPhone = o.Customer.Phone,
                    ProductName = o.Category.Name,
                    TotalPrice = o.TotalPrice,
                    Discount = o.Discount,
                    Status = o.Status,
                    DeliveryAfter = o.DeliveryAfter,
                    CreatedAt = o.CreateAt
                })
                .ToListAsync();

            var model = new OrderListViewModel
            {
                Orders = orders,
                StatusFilter = status
            };
            return View(model);
        }


        [Route("orders/{id:int}")]
        public async Task<IActionResult> Details(int id)
        {
            var baseUrl = $"{Request.Scheme}://{Request.Host}";
            var tailorId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var result = await _orderServices.getOrderByTailorAsync(id, tailorId);

            return View(result.Data);
        }
        // دالة لتحديد الحالات المسموحة
        private List<OrderStatus> GetNextStatuses(OrderStatus current)
        {
            return current switch
            {
                OrderStatus.Pending => new() { OrderStatus.InProgress, OrderStatus.Cancelled },
                OrderStatus.InProgress => new() { OrderStatus.Finished, OrderStatus.Cancelled },
                _ => new()
            };
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> UpdateStatus(int id, OrderStatus newStatus)
        {
            var tailorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var order = await _context.Set<Order>().FirstOrDefaultAsync(o => o.Id == id && o.TailorId == tailorId);
            if (order == null) return NotFound();

            if (!GetNextStatuses(order.Status).Contains(newStatus))
                return BadRequest("Invalid status transition.");

            order.Status = newStatus;
            if (newStatus == OrderStatus.Finished)
                order.Finished = DateTime.Now;

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Details), new { id });
        }
        // ======================== إنشاء طلب (GET) ========================
        [Route("orders/create")]
        public IActionResult Create()
        {
            var vm = new CreateOrderViewModel
            {
                Customers = _context.Set<Customer>().ToList(),
                GarmentCategories = _context.Set<Category>()
                    .Where(c => c.Type == CategoryType.Garment)
                    .ToList()
            };
            return View(vm);
        }

        // ======================== API: إنشاء طلب (POST) ========================
        [HttpPost("orders/create")]
        public async Task<IActionResult> Create([FromBody] CreateOrderDto dto)
        {
            if (dto == null)
                return Json(new { success = false, message = "البيانات فارغة." });

            var tailor = await _userManager.FindByNameAsync(User.Identity?.Name);
            if (tailor == null)
                return Json(new { success = false, message = "الرجاء تسجيل الدخول." });

            // التحقق من صحة بيانات العميل بدقة
            bool hasValidExisting = dto.CustomerId > 0;
            bool hasValidNew = dto.NewCustomer != null &&
                               !string.IsNullOrWhiteSpace(dto.NewCustomer.Phone) &&
                               dto.NewCustomer.Phone.Trim().Length >= 3;

            if (!hasValidExisting && !hasValidNew)
                return Json(new { success = false, message = "بيانات العميل غير صالحة." });

            int customerId;

            if (hasValidNew)
            {
                // تأكد من عدم وجود عميل بنفس رقم الهاتف مسبقًا (تم إنشاؤه بضغطة أخرى)
                var existing = await _context.Set<Customer>()
                    .FirstOrDefaultAsync(c => c.Phone == dto.NewCustomer.Phone.Trim());
                if (existing != null)
                {
                    // العميل موجود بالفعل! استخدمه بدلاً من إنشاء جديد
                    customerId = existing.Id;
                }
                else
                {

                    using var transaction = await _context.BeginTransactionAsync();
                    try
                    {
                        var newCustomer = new Customer
                        {
                            Name = dto.NewCustomer.Name?.Trim() ?? "عميل جديد",
                            Phone = dto.NewCustomer.Phone.Trim()
                        };
                        _context.Set<Customer>().Add(newCustomer);
                        await _context.SaveChangesAsync();

                        customerId = newCustomer.Id;

                        var order = BuildOrderEntity(customerId, dto, tailor.Id);
                        _context.Set<Order>().Add(order);
                        await _context.SaveChangesAsync();

                        await _context.CommitTransactionAsync(transaction);
                        return Json(new { success = true, redirectUrl = "/Orders" });
                    }
                    catch (Exception ex)
                    {
                        await _context.RollbackTransactionAsync(transaction);
                        return Json(new { success = false, message = "فشل حفظ الطلب: " + ex.Message });
                    }
                }

                // إنشاء الطلب للعميل الموجود
                var orderForExisting = BuildOrderEntity(customerId, dto, tailor.Id);
                _context.Set<Order>().Add(orderForExisting);
                await _context.SaveChangesAsync();
                return Json(new { success = true, redirectUrl = "/Orders" });
            }

            // عميل موجود
            var customerExists = await _context.Set<Customer>().AnyAsync(c => c.Id == dto.CustomerId);
            if (!customerExists)
                return Json(new { success = false, message = "العميل غير موجود." });

            var orderExisting = BuildOrderEntity(dto.CustomerId, dto, tailor.Id);
            _context.Set<Order>().Add(orderExisting);
            await _context.SaveChangesAsync();

            return Json(new { success = true, redirectUrl = "/Orders" });
        }

        private Order BuildOrderEntity(int customerId, CreateOrderDto dto, string tailorId)
        {
            var order = new Order
            {
                CustomerId = customerId,
                Customer = null,   // ← يمنع EF من إنشاء عميل وهمي
                TailorId = tailorId,
                CategoryId = dto.CategoryId,
                TotalPrice = dto.TotalPrice,
                Discount = dto.Discount,
                DeliveryAfter = dto.DeliveryAfter,
                CreateAt = DateTime.UtcNow
            };

            if (dto.Measurements != null)
                foreach (var m in dto.Measurements)
                    order.OrderMeasurements.Add(new OrderMeasurement { MeasurementName = m.MeasurementName, Value = m.Value });

            if (dto.SelectedDesignOptionIds != null)
                foreach (var id in dto.SelectedDesignOptionIds)
                    order.OrderDesigns.Add(new OrderDesign { GarmentAttributeOptionId = id });

            if (dto.Components != null)
            {
                foreach (var c in dto.Components)
                {
                    order.OrderComponents.Add(new OrderComponent
                    {
                        ComponentId = c.ComponentId,
                        Quantity = c.Quantity,
                        UnitPrice = c.UnitPrice
                    });
                }
            }
            return order;
        }

        // ======================== AJAX Endpoints ========================
        [HttpGet]
        public async Task<IActionResult> GetComponentsByCategory(int categoryId)
        {
            var components = await _context.Set<CategoryComponent>()
                .Where(cc => cc.CategoryId == categoryId)
                .Include(cc => cc.Component)
                .Select(cc => new
                {
                    Id = cc.Component.Id,
                    Name = cc.Component.Name,
                    ImageUrl = cc.Component.imageFileName,
                    StockQuantity = cc.Component.StockQuantity,
                    Unit = cc.Component.Unit,
                    UnitPrice = cc.Component.UnitPrice
                })
                .ToListAsync();

            return Json(components);
        }

        [HttpGet]
        public async Task<IActionResult> GetMeasurements(int categoryId)
        {
            var entity = await _context.Set<GarmentMeasurements>()
                .FirstOrDefaultAsync(gm => gm.CategoryId == categoryId);

            if (entity == null) return Json(new { measurements = new List<string>() });

            var measurements = JsonSerializer.Deserialize<List<string>>(entity.Measurements) ?? new List<string>();
            return Json(new { measurements });
        }

        [HttpGet]
        public async Task<IActionResult> GetDesignOptions(int categoryId)
        {
            var attributes = await _context.Set<GarmentAttribute>()
                .Include(a => a.Options)
                    .ThenInclude(o => o.Component)
                .Where(a => a.CategoryId == categoryId)
                .Select(a => new
                {
                    a.Name,
                    Options = a.Options.Select(o => new
                    {
                        o.Id,
                        o.Value,
                        o.ImageUrl,
                        ComponentName = o.Component != null ? o.Component.Name : null,
                        o.AdditionalQuantity,
                        o.ComponentId
                    })
                })
                .ToListAsync();

            return Json(attributes);
        }

        [HttpPost]
        public async Task<IActionResult> SearchOrCreateCustomer([FromBody] CustomerSearchDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Phone))
                return Json(new { success = false, message = "رقم الهاتف مطلوب" });

            var phone = dto.Phone.Trim();

            var customer = await _context.Set<Customer>()
                .FirstOrDefaultAsync(c => c.Phone.Trim() == phone);

            if (customer != null)
            {
                var recentOrders = await _context.Set<Order>()
      .Where(o => o.CustomerId == customer.Id)
      .OrderByDescending(o => o.CreateAt)
      .Take(5)
      .Select(o => new
      {
          o.Id,
          o.CategoryId,
          CategoryName = o.Category.Name,
          o.CreateAt,
          Measurements = o.OrderMeasurements.Select(m => new { m.MeasurementName, m.Value }).ToList(),
          DesignOptionIds = o.OrderDesigns.Select(d => d.GarmentAttributeOptionId).ToList(),
          Components = o.OrderComponents.Select(c => new
          {
              c.ComponentId,
              ComponentName = c.Component.Name,
              c.Quantity,
              c.UnitPrice
          }).ToList()
      })
      .ToListAsync();
                var lastOrder = recentOrders.FirstOrDefault();
                var previousMeasurements = lastOrder?.Measurements;

                return Json(new
                {
                    success = true,
                    isNew = false,
                    customerId = customer.Id,
                    name = customer.Name,
                    previousMeasurements,
                    recentOrders
                });
            }

            return Json(new
            {
                success = true,
                isNew = true,
                customerId = 0,
                name = dto.Name ?? "عميل جديد",
                phone = phone,
                previousMeasurements = (object?)null,
                recentOrders = Array.Empty<object>()
            });
        }

        // ======================== تحرير وحذف (غير مطبقة بعد) ========================
        [HttpGet]
        public async Task<IActionResult> Edit(int id)
        {
            var tailorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var order = await _context.Set<Order>()
                .Include(o => o.Customer)
                .Include(o => o.Category)
                .Include(o => o.OrderDesigns)
                    .ThenInclude(d => d.GarmentAttributeOption)
                        .ThenInclude(opt => opt.GarmentAttribute)
                .Include(o => o.OrderMeasurements)
                .Include(o => o.OrderComponents)
                    .ThenInclude(oc => oc.Component)
                .FirstOrDefaultAsync(o => o.Id == id && o.TailorId == tailorId);

            if (order == null) return NotFound();

            // 1. قائمة الفئات للقائمة المنسدلة في الخطوة 2
            ViewBag.Categories = await _context.Set<Category>().Where(c => c.Type == CategoryType.Garment).ToListAsync();

            // 2. تحويل بيانات الطلب إلى JSON لتهيئة الـ Stepper في وضع التعديل
            var orderData = new
            {
                mode = "edit",
                orderId = order.Id,
                customer = new
                {
                    id = order.CustomerId,
                    name = order.Customer.Name,
                    phone = order.Customer.Phone
                },
                categoryId = order.CategoryId,
                measurements = order.OrderMeasurements.Select(m => new
                {
                    measurementName = m.MeasurementName,
                    value = m.Value
                }).ToList(),
                designs = order.OrderDesigns.Select(d => new
                {
                    attributeName = d.GarmentAttributeOption.GarmentAttribute.Name,
                    optionId = d.GarmentAttributeOptionId,
                    optionValue = d.GarmentAttributeOption.Value
                }).ToList(),
                components = order.OrderComponents.Select(c => new
                {
                    componentId = c.ComponentId,
                    quantity = c.Quantity,
                    unitPrice = c.UnitPrice
                }).ToList(),
                totalPrice = order.TotalPrice,
                discount = order.Discount,
                deliveryAfter = order.DeliveryAfter.ToString("yyyy-MM-dd")
            };

            ViewBag.OrderData = JsonSerializer.Serialize(orderData, new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase // تسهيل الوصول في JavaScript
            });

            return View(order); // النموذج الأصلي (Order) فقط للعنوان أو أي استخدام بسيط
        }

        [HttpPost]
        public async Task<IActionResult> Edit(int id, [FromBody] OrderEditDto dto)
        {
            var tailorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var order = await _context.Set<Order>()
                .Include(o => o.OrderDesigns)
                .Include(o => o.OrderMeasurements)
                .Include(o => o.OrderComponents)
                .FirstOrDefaultAsync(o => o.Id == id && o.TailorId == tailorId);

            if (order == null)
                return NotFound(new { success = false, message = "الطلب غير موجود" });

            // --- تحديث أساسي ---
            order.CategoryId = dto.CategoryId;
            order.Discount = dto.Discount;
            order.DeliveryAfter = dto.DeliveryAfter;
            order.TotalPrice = dto.TotalPrice;

            // --- المقاسات (استبدال) ---
            _context.Set<OrderMeasurement>().RemoveRange(order.OrderMeasurements);
            order.OrderMeasurements = dto.Measurements.Select(m => new OrderMeasurement
            {
                MeasurementName = m.MeasurementName,
                Value = m.Value
            }).ToList();

            // --- التصميمات (استبدال) ---
            _context.Set<OrderDesign>().RemoveRange(order.OrderDesigns);
            order.OrderDesigns = dto.SelectedDesignOptionIds.Select(optId => new OrderDesign
            {
                GarmentAttributeOptionId = optId
            }).ToList();

            // --- المكونات ---
            _context.Set<OrderComponent>().RemoveRange(order.OrderComponents);
            var removedComponentIds = new List<int>();

            foreach (var compDto in dto.Components)
            {
                if (compDto.ComponentId <= 0) continue;

                bool exists = await _context.Set<Component>().AnyAsync(c => c.Id == compDto.ComponentId);
                if (!exists)
                {
                    removedComponentIds.Add(compDto.ComponentId);
                    continue;
                }

                order.OrderComponents.Add(new OrderComponent
                {
                    ComponentId = compDto.ComponentId,
                    Quantity = compDto.Quantity,
                    UnitPrice = compDto.UnitPrice
                });
            }
            // لا تعيين لقائمة جديدة

            await _context.SaveChangesAsync();

            string message = "✅ تم حفظ التعديلات بنجاح.";
            if (removedComponentIds.Any())
                message += $" ⚠️ تم إزالة مكونات غير موجودة: {string.Join(", ", removedComponentIds)}";

            return Ok(new { success = true, message, redirectUrl = Url.Action("Details", new { id = order.Id }) });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Delete(int id)
        {
            var tailorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var order = await _context.Set<Order>()
                .Include(o => o.Customer)
                .Include(o => o.Category)
                .FirstOrDefaultAsync(o => o.Id == id && o.TailorId == tailorId);
            if (order == null) return NotFound();

            return View(nameof(Index)); // يمكنك استخدام ViewModel بسيط، أو تمرير الكيان مباشرة
        }

    }
}