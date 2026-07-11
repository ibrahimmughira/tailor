# TAILOR PROJECT - COMPREHENSIVE CONTEXT PROMPT FOR DEEPSEEK

## 1. PROJECT OVERVIEW

**Project Name**: Tailor Management System
**Technology Stack**: ASP.NET Core 8 Razor Pages + REST API
**Purpose**: A comprehensive web application for managing custom tailoring orders, including order creation, design customization, component management, measurements, worker assignment, and inventory tracking.

**Key Business Domain**: The application manages the lifecycle of custom clothing/garment orders from creation through completion, involving customers, tailors (workers), garment designs, components (fabric and materials), measurements, and pricing.

---

## 2. SOLUTION ARCHITECTURE

### Architecture Pattern: Clean Architecture with Layered Design

The solution follows Clean Architecture principles with clear separation of concerns across four main projects:

```
┌─────────────────────────────────────────────────────┐
│  Application.App (Presentation Layer)               │
│  - Razor Pages Controllers                          │
│  - REST API Controllers                             │
│  - Middleware (JWT Refresh)                         │
│  - Dependency Injection Setup                       │
└─────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────┐
│  Application.Infrastructure (Data & Services)       │
│  - Entity Framework DbContext                       │
│  - Database Configurations                          │
│  - Service Implementations                          │
│  - Repository Pattern (UnitOfWork)                  │
│  - AutoMapper Profiles                              │
│  - Database Migrations                              │
└─────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────┐
│  Application.Core (Business Logic & Contracts)      │
│  - Service Interfaces                               │
│  - DTOs (Data Transfer Objects)                     │
│  - ViewModels                                       │
│  - Domain Models (Settings, Auth)                   │
│  - Common Models (PagedResponse, Result)            │
│  - Response Envelopes                               │
└─────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────┐
│  Application.Domain (Pure Domain Logic)             │
│  - Entity Definitions                               │
│  - Domain Enums                                     │
│  - Base Entity Classes                              │
│  - No External Dependencies (except Identity)       │
└─────────────────────────────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────┐
│  Application.Shared (Shared Constants & Attributes) │
│  - API Settings Constants                           │
│  - Validation Attributes                            │
│  - File Options                                     │
│  - Response Flags                                   │
└─────────────────────────────────────────────────────┘
```

### Layer Responsibilities

**Application.App (Presentation Layer)**:
- HTTP request handling via ASP.NET Core Controllers
- Razor Pages for server-rendered views (Tailor Pages, Admin Pages, Home)
- REST API endpoints (for potential frontend apps)
- Middleware for JWT token refresh and authentication
- Dependency injection registration

**Application.Infrastructure (Data & Services Layer)**:
- EF Core DbContext setup and configuration
- Entity configurations and relationships
- Business logic implementation (Services)
- UnitOfWork and Repository patterns
- Database migrations
- File upload services
- AutoMapper configurations

**Application.Core (Business Logic & Contracts)**:
- Service interfaces (contracts that Infrastructure implements)
- DTOs for data transfer between layers
- ViewModels for Razor Pages
- Settings classes (JWT, Email, Global)
- Result pattern for standardized responses
- Pagination models

**Application.Domain (Core Domain Model)**:
- Pure entity definitions (no infrastructure dependencies)
- Domain enums and value objects
- Base entity classes
- Identity integration (ApplicationUser)

**Application.Shared**:
- Constants (API endpoints, file settings)
- Custom validation attributes
- Shared response flags and enums

---

## 3. PROJECT STRUCTURE (Directory Layout)

```
tailor/
├── Application.App/ (ASP.NET Core 8 Razor Pages App)
│   ├── APIsControllers/ (REST API Controllers)
│   │   ├── APIControllerBase.cs (Base class with Result handling)
│   │   ├── OrdersController.cs (Order CRUD operations)
│   │   ├── Admin/
│   │   │   ├── AdminOrdersController.cs
│   │   │   ├── WorkersController.cs
│   │   │   ├── TailorsController.cs
│   │   ├── CategoriesController.cs
│   │   ├── ComponentsController.cs
│   │   ├── GarmentAttributesController.cs
│   │   ├── GarmentMeasurementsController.cs
│   │   ├── RolesController.cs
│   │   ├── EnumsController.cs
│   │   ├── AuthController.cs
│   ├── Controllers/ (MVC Controllers for Views)
│   │   ├── HomeController.cs
│   │   ├── OrdersController.cs (Tailor Orders - Razor Pages)
│   │   ├── TailorOrdersController.cs
│   │   ├── CategoriesController.cs
│   │   ├── AccountController.cs (Auth)
│   │   ├── RolesController.cs
│   │   ├── ProfileController.cs
│   ├── Views/ (Razor Views)
│   │   ├── Shared/
│   │   │   ├── _Layout.cshtml
│   │   │   ├── _Navbar.cshtml
│   │   │   ├── _Sidebar.cshtml
│   │   │   ├── _LoginLayout.cshtml
│   │   │   ├── _Breadcrumb.cshtml
│   │   │   ├── Components/ (View Components)
│   │   │   │   ├── DeepSeek/
│   │   │   │   │   ├── _OrderStatusBadge.cshtml
│   │   │   │   │   ├── _GarmentStep.cshtml
│   │   │   │   │   ├── _ComponentsStep.cshtml
│   │   │   │   │   ├── _CustomerStep.cshtml
│   │   │   │   ├── Role/
│   │   │   │       ├── FormCreate.cshtml
│   │   ├── Account/
│   │   │   ├── Login.cshtml
│   │   │   ├── Registration.cshtml
│   │   ├── Home/
│   │   │   ├── Index.cshtml
│   │   ├── Orders/
│   │   │   ├── Index.cshtml
│   │   │   ├── Create.cshtml
│   │   │   ├── Edit.cshtml
│   │   │   ├── Details.cshtml
│   │   ├── Categories/
│   │   │   ├── Index.cshtml
│   │   │   ├── Details.cshtml
│   │   ├── Roles/
│   │   │   ├── Index.cshtml
│   │   │   ├── Create.cshtml
│   │   ├── Profile/
│   │   │   ├── Index.cshtml
│   ├── Middleware/
│   │   ├── JwtRefreshMiddleware.cs
│   ├── Helpers/
│   │   ├── InjectServices.cs
│   ├── Program.cs (Application Startup)
│   ├── DependencyInjection.cs
│   ├── Application.App.csproj
│
├── Application.Infrastructure/ (Data & Services Layer)
│   ├── Data/
│   │   ├── ApplicationDbContext.cs (Main DbContext)
│   │   ├── BaseDbContext.cs (Base DbContext)
│   │   ├── Configurations/ (EF Core Fluent API Configs)
│   │   │   ├── OrderConfiguration.cs
│   │   │   ├── OrderConfig/
│   │   │   │   ├── OrderMeasurementConfiguration.cs
│   │   │   │   ├── OrderComponentConfiguration.cs
│   │   │   │   ├── OrderDesignConfiguration.cs
│   │   │   │   ├── OrderEditHistoryConfiguration.cs
│   │   │   ├── CategoryConfiguration.cs
│   │   │   ├── ComponentConfiguration.cs
│   │   │   ├── ComponentAttributeConfiguration.cs
│   │   │   ├── ComponentAttributeValueConfiguration.cs
│   │   │   ├── CategoryComponentConfiguration.cs
│   │   │   ├── GarmentAttributeConfiguration.cs
│   │   │   ├── GarmentAttributeOptionConfiguration.cs
│   │   │   ├── GarmentMeasurementsConfiguration.cs
│   │   │   ├── WorkerProfileConfiguration.cs
│   │   │   ├── Worker/
│   │   │   │   ├── WorkerActivationPinConfig.cs
│   │   │   ├── Identities/
│   │   │   │   ├── RefreshTokenConfiguration.cs
│   ├── Migrations/ (EF Core Migrations)
│   │   ├── 20260611132327_InitialCreate.cs
│   │   ├── 20260613150653_e-c-order-ConversionStatus.cs
│   │   ├── 20260617163155_a-t-EditorderHistory.cs
│   │   ├── 20260622111933_add-WorkerProfile.cs
│   │   ├── 20260623163143_WorkerActivationPin.cs
│   │   ├── ApplicationDbContextModelSnapshot.cs
│   ├── Services/
│   │   ├── BaseService.cs (Generic base service template)
│   │   ├── OrderService.cs (Core business logic for orders)
│   │   ├── CategoryService.cs (Category management)
│   │   ├── ComponentService.cs (Component management)
│   │   ├── GarmentAttributeService.cs (Garment attributes/options)
│   │   ├── GarmentMeasurementService.cs (Measurement management)
│   │   ├── WorkersService.cs (Worker/Tailor management)
│   │   ├── UploadService.cs (File upload utilities)
│   │   ├── RoleService.cs (Role management)
│   │   ├── Tailor/
│   │   │   ├── TailorService.cs
│   │   ├── Identity/
│   │   │   ├── IdentityService.cs (Registration, Login)
│   │   │   ├── JwtService.cs (JWT token generation & validation)
│   │   │   ├── TokenManagerService.cs (Cookie management)
│   │   │   ├── CurrentUserService.cs (Current user context)
│   │   │   ├── CookieService.cs
│   ├── Repositories/
│   │   ├── BaseRepository.cs (Generic repository)
│   │   ├── UnitOfWork.cs (Unit of Work pattern)
│   ├── Mapping/
│   │   ├── OrderProfile.cs (AutoMapper profiles)
│   │   ├── PublicProfile.cs
│   │   ├── IdentityMap/
│   │   │   ├── ApplicationUserProfile.cs
│   ├── SeedData/
│   │   ├── SeedData.cs (Database seeding)
│   ├── Common/
│   │   ├── Attributes/
│   │   │   ├── ServiceIgnoreAttribute.cs
│   ├── DependencyInjection.cs (Infrastructure DI setup)
│   ├── Application.Infrastructure.csproj
│
├── Application.Core/ (Business Logic & Contracts)
│   ├── IServices/ (Service Interfaces)
│   │   ├── IOrderService.cs
│   │   ├── ICategoryService.cs
│   │   ├── IComponentService.cs
│   │   ├── IGarmentAttributeService.cs
│   │   ├── IGarmentMeasurementService.cs
│   │   ├── IWorkersService.cs
│   │   ├── ITailorsService.cs
│   │   ├── IFileService.cs
│   │   ├── IJwtService.cs
│   │   ├── ITokenManagerService.cs
│   │   ├── ICookieService.cs
│   │   ├── IIdentityService.cs
│   │   ├── ICurrentUserService.cs
│   │   ├── IBaseService.cs
│   ├── IRepository/
│   │   ├── IBaseRepository.cs (Generic repository interface)
│   │   ├── IUnitOfWork.cs (Unit of Work interface)
│   ├── DTOs/ (Data Transfer Objects)
│   │   ├── Order/
│   │   │   ├── CreateOrderDto.cs
│   │   │   ├── UpdateOrderDto.cs
│   │   │   ├── OrderDetailsDto.cs
│   │   │   ├── OrderMeasurementDto.cs
│   │   │   ├── OrderComponentDto.cs
│   │   ├── Categories/
│   │   │   ├── CategoryDto.cs
│   │   │   ├── CreateCategoryDto.cs
│   │   │   ├── UpdateCategoryDto.cs
│   │   ├── Components/
│   │   │   ├── ComponentDto.cs
│   │   │   ├── CreateComponentDto.cs
│   │   │   ├── UpdateComponentDto.cs
│   │   │   ├── ComponentAttributeDto.cs
│   │   │   ├── ComponentAttributeCreateDto.cs
│   │   │   ├── ComponentAttributeUpdateDto.cs
│   │   │   ├── ComponentAttributeValueDto.cs
│   │   ├── Garment/
│   │   │   ├── GarmentAttributeDto.cs
│   │   │   ├── CreateGarmentAttributeDto.cs
│   │   │   ├── GarmentAttributeOptionDto.cs
│   │   │   ├── CreateGarmentAttributeOptionDto.cs
│   │   ├── Worker/
│   │   │   ├── WorkerDto.cs
│   │   │   ├── CreateWorkerDto.cs
│   │   │   ├── UpdateWorkerDto.cs
│   │   │   ├── CheckEmailDto.cs
│   │   │   ├── ActivateDto.cs
│   │   │   ├── WorkerResetPasswordDto.cs
│   │   ├── CustomerDto.cs
│   │   ├── CustomerSearchDto.cs
│   │   ├── CreateGarmentMeasurementDto.cs
│   │   ├── GarmentMeasurementDto.cs
│   │   ├── TailorDto.cs
│   │   ├── HomeOverViewDto.cs
│   ├── ViewModels/ (For Razor Pages)
│   │   ├── Order/
│   │   │   ├── OrderListViewModel.cs
│   │   │   ├── OrderDetailsViewModel.cs
│   │   │   ├── OrderEditViewModel.cs
│   │   │   ├── OrderItemViewModel.cs
│   │   │   ├── CreateOrderViewModel.cs
│   │   │   ├── MeasurementViewModel.cs
│   │   │   ├── ConsumedComponentViewModel.cs
│   │   │   ├── DesignOptionViewModel.cs
│   │   │   ├── DesignEditItem.cs
│   │   ├── LoginViewModel.cs
│   │   ├── RegistrationViewModel.cs
│   │   ├── RoleViewModel.cs
│   │   ├── WarehouseViewModel.cs
│   │   ├── SizeViewModel.cs
│   │   ├── CustomModelFile.cs
│   │   ├── CustomCheckBox.cs
│   │   ├── OrdersArchiveViewModel.cs
│   ├── Models/
│   │   ├── CurrentUser.cs
│   │   ├── Auth/
│   │   │   ├── LoginModel.cs
│   │   │   ├── RegisterModel.cs
│   │   │   ├── AuthResponse.cs
│   │   ├── Settings/
│   │   │   ├── JwtSettings.cs
│   │   │   ├── EmailSettings.cs
│   │   │   ├── GlobalSettings.cs
│   │   ├── Warehouse.cs
│   │   ├── Design.cs
│   ├── Common/
│   │   ├── Models/
│   │   │   ├── PagedResponse.cs
│   │   ├── Interfaces/
│   │   │   ├── IApplicationDbContext.cs
│   │   │   ├── IUploadService.cs
│   ├── Result.cs (Response envelope pattern)
│   ├── IRoleServices.cs
│   ├── Application.Core.csproj
│
├── Application.Domain/ (Core Domain Model)
│   ├── Entities/
│   │   ├── ApplicationUser.cs (Identity user)
│   │   ├── Order.cs (Main order entity)
│   │   ├── OrderDesign.cs (Design choices for orders)
│   │   ├── OrderComponent.cs (Components consumed in orders)
│   │   ├── OrderMeasurement.cs (Customer measurements)
│   │   ├── OrderEditHistory.cs (Audit trail)
│   │   ├── Customer.cs (Customer information)
│   │   ├── Category.cs (Product categories)
│   │   ├── Component.cs (Fabric/materials inventory)
│   │   ├── ComponentAttribute.cs (Component properties)
│   │   ├── ComponentAttributeValue.cs (Attribute values)
│   │   ├── Measurements.cs (Measurement types)
│   │   ├── RefreshToken.cs (JWT refresh tokens)
│   │   ├── Garment/
│   │   │   ├── GarmentAttribute.cs (Garment design options)
│   │   │   ├── GarmentAttributeOption.cs (Specific design choices)
│   │   │   ├── GarmentMeasurements.cs (Measurement size charts)
│   │   │   ├── CategoryComponent.cs (Category-Component mapping)
│   │   ├── Worker/
│   │   │   ├── WorkerProfile.cs (Worker/Tailor information)
│   │   │   ├── WorkerActivationPin.cs (PIN for worker activation)
│   ├── Common/
│   │   ├── BaseEntity.cs (Generic base entity)
│   │   ├── IntEntity.cs (Integer ID base entity)
│   │   ├── StringEntity.cs (String ID base entity)
│   │   ├── Enums/ (All domain enums)
│   │   │   ├── OrderStatus.cs (Pending, InProgress, Finished, ReadyForDelivery, Cancelled)
│   │   │   ├── CategoryType.cs (Component, Garment)
│   │   │   ├── WorkerType.cs (Tailor, Staff)
│   │   │   ├── MeasurementType.cs (Chest, Waist, Length, etc.)
│   │   │   ├── UnitType.cs (Meter, Centimeter, etc.)
│   │   │   ├── GarmentType.cs
│   │   │   ├── GarmentOptionType.cs
│   │   │   ├── FormFieldType.cs
│   │   │   ├── CollarShape.cs
│   │   │   ├── SleeveDesign.cs
│   │   │   ├── ButtonPattern.cs
│   │   │   ├── PocketStyle.cs
│   │   │   ├── SlitStyle.cs
│   │   │   ├── FabricType.cs
│   │   │   ├── EmbroideryType.cs
│   ├── Application.Domain.csproj
│
├── Application.Shared/ (Shared Constants & Utilities)
│   ├── Consts/
│   │   ├── ApiSettings.cs
│   │   ├── OrderBy.cs
│   ├── Attributes/
│   │   ├── EnumValidationAttribute.cs
│   │   ├── AllowedExtensionsAttribute.cs
│   │   ├── AllowedFileSizeAttribute.cs
│   ├── FilesOptions.cs
│   ├── FlagResponses.cs
│   ├── Application.Shared.csproj
```

---

## 4. DOMAIN MODEL & ENTITY RELATIONSHIPS

### Core Entities and Their Relationships

**1. Order (Main Aggregate Root)**
- **Properties**: Id (int), TailorId (string), AdminNotes, CategoryId (int), CustomerId (int), TotalPrice, Discount, Status, Finished, CreateAt, DeliveryAfter, ArchivedAt
- **Relationships**:
  - FK to ApplicationUser (Tailor) - 1:1
  - FK to Category - 1:1
  - FK to Customer - 1:N
  - 1:N with OrderDesign (design choices)
  - 1:N with OrderComponent (consumed materials)
  - 1:N with OrderMeasurement (customer sizes)
  - 1:N with OrderEditHistory (audit trail)

**2. ApplicationUser (extends IdentityUser)**
- **Properties**: Id (string), FirstName, LastName, (inherited: UserName, Email, PhoneNumber, etc.)
- **Roles**: Can be Admin, Tailor, Staff
- **Relationships**:
  - 1:N with Order (as Tailor)
  - 1:1 with WorkerProfile (optional)
  - 1:N with RefreshToken

**3. Customer**
- **Properties**: Id (int), Name, Phone
- **Relationships**:
  - 1:N with Order

**4. Category**
- **Properties**: Id (int), Name, Type (Component or Garment), CreatedAt
- **Relationships**:
  - 1:N with Component
  - 1:N with ComponentAttribute
  - 1:N with GarmentAttribute
  - 1:N with GarmentMeasurements

**5. Component (Materials/Fabrics)**
- **Properties**: Id (int), Name, imageFileName, CategoryId, StockQuantity, Unit (UnitType), UnitPrice, CreateAt
- **Relationships**:
  - FK to Category - 1:N
  - 1:N with ComponentAttribute
  - 1:N with CategoryComponent
  - 1:N with OrderComponent

**6. ComponentAttribute & ComponentAttributeValue**
- **ComponentAttribute**: Id, Name, DataType (FormFieldType)
- **ComponentAttributeValue**: Id, Value, FK to ComponentAttribute
- **Relationships**: N:N mapping of attributes to components

**7. GarmentAttribute (Design Options)**
- **Properties**: Id (int), Name, ImageUrl, CategoryId
- **Relationships**:
  - FK to Category - 1:N
  - 1:N with GarmentAttributeOption

**8. GarmentAttributeOption (Specific Design Choices)**
- **Properties**: Id (int), Value (e.g., "V-Neck", "Round", "Button"), ImageUrl, AdditionalQuantity (extra cost), FK to GarmentAttribute
- **Relationships**:
  - 1:N with OrderDesign

**9. OrderDesign (Design Choices per Order)**
- **Properties**: Id (int), OrderId, GarmentAttributeOptionId
- **Relationships**:
  - FK to Order
  - FK to GarmentAttributeOption

**10. OrderComponent (Materials Consumed)**
- **Properties**: Id (int), OrderId, ComponentId, Quantity, UnitPrice (captured at order time)
- **Relationships**:
  - FK to Order
  - FK to Component

**11. OrderMeasurement (Customer Sizes)**
- **Properties**: Id (int), OrderId, MeasurementName (type), Value
- **Relationships**:
  - FK to Order

**12. OrderEditHistory (Audit Trail)**
- **Properties**: Id (int), OrderId, UserId, FieldName, OldValue, NewValue, ChangedAt
- **Purpose**: Track all changes to orders for accountability and debugging

**13. WorkerProfile (Tailor/Staff Information)**
- **Properties**: Id (int), UserId (FK to ApplicationUser), FullName, Phone, Type (Tailor/Staff), JobTitle, HireDate, Salary, Address, IsActive, ImageFileName
- **Relationships**:
  - FK to ApplicationUser - 1:1
  - 1:N with WorkerActivationPin

**14. WorkerActivationPin**
- **Properties**: Id (int), UserId, Pin, IsUsed, ExpiresAt
- **Purpose**: PIN-based worker account activation

**15. Measurements**
- **Properties**: Id (int), Name (MeasurementType enum), ImageUrl
- **Relationships**:
  - 1:N with GarmentMeasurements

**16. GarmentMeasurements (Size Charts)**
- **Properties**: Id (int), CategoryId, Measurements (JSON or serialized)
- **Relationships**:
  - FK to Category

**17. CategoryComponent (Mapping)**
- **Properties**: Id (int), CategoryId, ComponentId
- **Purpose**: Map which components are available for each category

**18. RefreshToken**
- **Properties**: Id (string), UserId, Token, ExpiresAt, IsRevoked
- **Purpose**: Store refresh tokens for JWT authentication

### Entity Diagram Summary:
```
ApplicationUser (IdentityUser)
├── Has Many: Order (as Tailor)
├── Has Many: RefreshToken
└── Has One: WorkerProfile

Order (Aggregate Root)
├── Belongs To: ApplicationUser (Tailor)
├── Belongs To: Category
├── Belongs To: Customer
├── Has Many: OrderDesign
├── Has Many: OrderComponent
├── Has Many: OrderMeasurement
└── Has Many: OrderEditHistory

Category
├── Has Many: Component
├── Has Many: ComponentAttribute
├── Has Many: GarmentAttribute
└── Has Many: GarmentMeasurements

Component
├── Belongs To: Category
├── Has Many: ComponentAttribute
├── Has Many: OrderComponent
└── Has Many: CategoryComponent

GarmentAttribute
├── Belongs To: Category
└── Has Many: GarmentAttributeOption

GarmentAttributeOption
├── Belongs To: GarmentAttribute
└── Has Many: OrderDesign

OrderDesign
├── Belongs To: Order
└── Belongs To: GarmentAttributeOption

OrderComponent
├── Belongs To: Order
└── Belongs To: Component

OrderMeasurement
└── Belongs To: Order

OrderEditHistory
└── Belongs To: Order
```

---

## 5. SERVICES ARCHITECTURE

### Service Layer Overview

Services are organized by domain concern and implement corresponding interfaces from Application.Core.IServices:

**1. OrderService (IOrderService)**
- **Responsibilities**: Order CRUD, status transitions, order details retrieval
- **Key Methods**:
  - `getAsync(int id, string? baseUrl)` - Get order details with full object graph
  - `getOrderByTailorAsync(int id, string tailorId, string baseUrl)` - Get order for specific tailor
  - `UpdateOrderAsync(int orderId, UpdateOrderDto dto, string currentUserId, IList<string> roles)` - Update with audit trail
  - `UpdateOrderStatus(int id, OrderStatus status)` - Transition order status with validation
- **Business Rules Enforced**:
  - Status transitions: Pending → InProgress → Finished or Cancelled
  - Discount and price updates tracked in OrderEditHistory
  - Only admins can reassign tailors
  - Authorization based on user role

**2. CategoryService (ICategoryService)**
- **Responsibilities**: Category management (CRUD)
- **Key Methods**:
  - `GetPagedAsync(int pageNumber, int pageSize, string? search)` - Paginated listing with search
  - `GetByIdAsync(int id)` - Get category details with component/attribute counts
  - `CreateAsync(CreateCategoryDto dto)` - Create new category with uniqueness validation
  - `UpdateAsync(int id, UpdateCategoryDto dto)` - Update category
  - `DeleteAsync(int id)` - Delete category
  - `IsNameUniqueAsync(string name, int? excludeId)` - Validate unique names

**3. ComponentService (IComponentService)**
- **Responsibilities**: Component (fabric/material) inventory management
- **Key Methods**:
  - `CreateAsync(CreateComponentDto dto, IFormFile? file)` - Create component with image upload
  - Image uploading with file validation (jpg, png, gif, max 2MB)
  - Transaction handling for component + attributes creation
  - Stock quantity tracking

**4. GarmentAttributeService (IGarmentAttributeService)**
- **Responsibilities**: Garment design attributes and options
- **Key Methods**:
  - `GetByCategoryAsync(int categoryId)` - Get all design options for category
  - `GetByIdAsync(int id)` - Get specific attribute with options
  - `CreateAsync(CreateGarmentAttributeDto dto, List<IFormFile>? optionImages)` - Create attribute with multiple option images
  - Transaction handling for complex multi-file operations

**5. GarmentMeasurementService (IGarmentMeasurementService)**
- **Responsibilities**: Measurement type management and size charts

**6. WorkersService (IWorkersService)**
- **Responsibilities**: Worker/Tailor profile management
- **Key Methods**:
  - `GetWorkersAsync(WorkerType? type)` - Get all workers, optionally filtered by type
  - `GetWorkerByIdAsync(string userId)` - Get worker details with active PIN
  - Worker activation PIN generation and validation

**7. TailorService (ITailorService)**
- **Responsibilities**: Tailor-specific operations

**8. IdentityService (IIdentityService)**
- **Responsibilities**: Authentication (Login, Register, Password Reset)
- **Key Methods**:
  - `LoginAsync(LoginModel request)` - Authenticate user, generate JWT + RefreshToken
  - `RegisterAsync(RegisterModel request)` - Create new user account
  - `ForgetPasswordAsync(string email)` - Initiate password reset
  - `LogoutAsync()` - Clear tokens

**9. JwtService (IJwtService)**
- **Responsibilities**: JWT token generation and validation
- **Key Methods**:
  - `GenerateTokenAsync(ApplicationUser user)` - Create JWT with claims and roles
  - `ValidateToken(string token, bool validTime)` - Validate token signature and expiry
  - `GenerateRefreshTokenAsync(string userId)` - Create refresh token
  - `ValidateRefreshToken(string token)` - Validate refresh token
- **Token Composition**:
  - Claims: NameIdentifier (UserId), Email, Name, Jti (unique token ID)
  - Roles: All user roles added as Role claims
  - Permissions: Role-specific permissions added from role claims

**10. TokenManagerService (ITokenManagerService)**
- **Responsibilities**: Cookie-based token storage
- **Key Methods**:
  - `GetAccessToken()` - Retrieve access token from cookies or Authorization header
  - `GetRefreshTokenFromCookie()` - Get refresh token from cookie
  - `SetTokenToCookie(string token)` - Store access token in cookie
  - `SetRefreshTokenToCookie(string refreshToken)` - Store refresh token in cookie
  - `ResetCookies()` - Clear all authentication cookies

**11. CurrentUserService (ICurrentUserService)**
- **Responsibilities**: Current request context user information
- **Key Methods**:
  - `GetUserId()` - Extract current user ID from claims
  - `GetUserFromDbAsync()` - Load full ApplicationUser from database
  - `GetRolesFromDbAsync()` - Get user's assigned roles

**12. UploadService (IUploadService)**
- **Responsibilities**: File upload handling
- **Key Methods**:
  - `SaveImageAsync(IFormFile file, string subFolder)` - Upload image with validation
  - `DeleteImage(string fileName, string subFolder)` - Delete uploaded file
- **Constraints**:
  - Max file size: 2 MB
  - Allowed types: .jpg, .jpeg, .png, .gif
  - Files saved to wwwroot/uploads/{subFolder}/{guid}.{ext}

**13. RoleService (IRoleService)**
- **Responsibilities**: Role and permission management

---

## 6. DTOs (Data Transfer Objects)

### Purpose
DTOs are used for:
1. Input validation and binding from HTTP requests
2. Output shaping for API responses
3. Decoupling domain entities from presentation layer
4. Filtering/selecting only necessary fields

### Key DTO Groups

**Order DTOs**:
- `CreateOrderDto` - Create new order (customerId, categoryId, measurements, designOptions, components, totalPrice, discount, deliveryAfter)
- `UpdateOrderDto` - Update existing order (status, tailorId, discount, totalPrice)
- `OrderDetailsDto` - Full order view (all relationships populated)
- `OrderMeasurementDto` - Measurement data
- `OrderComponentDto` - Component selection

**Category DTOs**:
- `CategoryDto` - Category view
- `CreateCategoryDto` - Create category (name, type)
- `UpdateCategoryDto` - Update category

**Component DTOs**:
- `ComponentDto` - Component view
- `CreateComponentDto` - Create with attributes (name, categoryId, stockQuantity, unit, unitPrice, attributes)
- `UpdateComponentDto` - Update component
- `ComponentAttributeDto` - Attribute definition
- `ComponentAttributeCreateDto` - Create attribute
- `ComponentAttributeValueDto` - Attribute value

**Garment DTOs**:
- `GarmentAttributeDto` - Design option group (collar types, sleeve styles, etc.)
- `CreateGarmentAttributeDto` - Create attribute with options
- `GarmentAttributeOptionDto` - Individual design choice (V-Neck, Button, etc.)
- `CreateGarmentAttributeOptionDto` - Create option

**Worker DTOs**:
- `WorkerDto` - Worker/Tailor information
- `CreateWorkerDto` - Create worker profile
- `UpdateWorkerDto` - Update profile
- `ActivateDto` - Activate worker with PIN

**Authentication DTOs**:
- `LoginModel` - Email, Password
- `RegisterModel` - Email, Password, FirstName, LastName, PhoneNumber
- `AuthResponse` - AccessToken, RefreshToken

**Other DTOs**:
- `CustomerDto` - Customer information
- `CustomerSearchDto` - Search parameters
- `TailorDto` - Tailor info
- `HomeOverViewDto` - Dashboard statistics
- `CreateGarmentMeasurementDto` - Measurement chart
- `GarmentMeasurementDto` - Measurement view

---

## 7. ViewModels

ViewModels are used for Razor Pages rendering:

**Order ViewModels**:
- `OrderListViewModel` - List of orders with status filter
- `OrderDetailsViewModel` - Full order details for display
- `OrderEditViewModel` - Order edit form
- `OrderItemViewModel` - Single order summary item
- `CreateOrderViewModel` - Order creation form
- `MeasurementViewModel` - Customer measurement entry
- `ConsumedComponentViewModel` - Component consumption display
- `DesignOptionViewModel` - Design choice display
- `DesignEditItem` - Design edit item

**Authentication ViewModels**:
- `LoginViewModel` - Login form
- `RegistrationViewModel` - Registration form

**Other ViewModels**:
- `RoleViewModel` - Role information
- `WarehouseViewModel` - Inventory view
- `SizeViewModel` - Size/Measurement view
- `OrdersArchiveViewModel` - Archived orders list

---

## 8. API Endpoints & Controllers

### REST API Controllers (API/*)

**OrdersController** (GET, POST, PUT, DELETE for orders)
```
GET    /api/orders/{id}                      - Get order details
PUT    /api/orders/{id}                      - Update order
POST   /api/orders                           - Create order
DELETE /api/orders/{id}                      - Delete order
```

**CategoriesController** (Category CRUD)
```
GET    /api/categories                       - List all categories
POST   /api/categories                       - Create category
PUT    /api/categories/{id}                  - Update category
DELETE /api/categories/{id}                  - Delete category
```

**ComponentsController** (Component CRUD)
```
GET    /api/components                       - List components
POST   /api/components                       - Create component (with file upload)
PUT    /api/components/{id}                  - Update component
DELETE /api/components/{id}                  - Delete component
```

**GarmentAttributesController** (Design options)
```
GET    /api/garmentattributes/category/{id}  - Get attributes for category
POST   /api/garmentattributes                - Create attribute
PUT    /api/garmentattributes/{id}           - Update attribute
DELETE /api/garmentattributes/{id}           - Delete attribute
```

**GarmentMeasurementsController** (Measurement charts)
```
GET    /api/garmentmeasurements              - List measurements
POST   /api/garmentmeasurements              - Create measurement
```

**AuthController** (Authentication)
```
POST   /api/auth/login                       - User login (returns JWT)
POST   /api/auth/register                    - User registration
POST   /api/auth/refresh                     - Refresh JWT token
POST   /api/auth/logout                      - User logout
POST   /api/auth/forgot-password             - Password reset request
```

**Admin/WorkersController** (Worker management)
```
GET    /api/admin/workers                    - List workers
GET    /api/admin/workers/{id}               - Get worker details
POST   /api/admin/workers                    - Create worker
PUT    /api/admin/workers/{id}               - Update worker
DELETE /api/admin/workers/{id}               - Delete worker
```

**Admin/AdminOrdersController** (Admin order operations)
```
GET    /api/admin/orders                     - List all orders
PUT    /api/admin/orders/{id}                - Admin order update
```

**Admin/TailorsController** (Tailor management)
```
GET    /api/admin/tailors                    - List tailors
POST   /api/admin/tailors                    - Create tailor
```

**RolesController** (Role management)
```
GET    /api/roles                            - List roles
POST   /api/roles                            - Create role
PUT    /api/roles/{id}                       - Update role
DELETE /api/roles/{id}                       - Delete role
```

**EnumsController** (Enum values - for dropdowns)
```
GET    /api/enums/{enumName}                 - Get enum values
```

### MVC Controllers (for Razor Views)

**HomeController**
```
GET    /                                     - Home/Dashboard page
GET    /home/index                           - Home page
```

**OrdersController**
```
GET    /orders                               - List tailor's orders
GET    /orders/{id}                          - View order details
POST   /orders/create                        - Create new order
POST   /orders/{id}/edit                     - Edit order
POST   /orders/{id}/status                   - Update order status
```

**TailorOrdersController**
```
GET    /tailororders                         - Tailor-specific orders
```

**CategoriesController**
```
GET    /categories                           - List categories
GET    /categories/{id}                      - Category details
```

**AccountController** (Authentication)
```
GET    /account/login                        - Login page
POST   /account/login                        - Process login
GET    /account/registration                 - Registration page
POST   /account/registration                 - Process registration
GET    /account/logout                       - Logout
```

**RolesController** (Role management)
```
GET    /roles                                - List roles
POST   /roles/create                         - Create role
```

**ProfileController**
```
GET    /profile                              - User profile page
```

---

## 9. Middleware

**JwtRefreshMiddleware**
- **Location**: `Source/Middleware/JwtRefreshMiddleware.cs`
- **Purpose**: Automatically refresh expired JWT tokens on API requests
- **Execution**: Runs before each API request (checks `/api/*` paths)
- **Logic**:
  1. Check if API request
  2. Retrieve access token and refresh token from cookies
  3. If access token valid → pass through
  4. If access token expired but refresh token valid → generate new access token, update cookie, inject into request
  5. If refresh token invalid/expired → clear cookies, pass through (will fail at authorization)
- **Location in Pipeline**: After `UseCors()`, before `UseAuthentication()`

---

## 10. Dependency Injection

### Infrastructure DependencyInjection.cs
- **Auto-wires all services** using Scrutor assembly scanning
- **Pattern**: Scans for classes ending with "Service", implements all interfaces, registers as Scoped
- **DbContext**: Registered as Scoped
- **Identity**: Configured with password requirements (8+ chars, digits)
- **Roles**: Enabled for role-based authorization

### Application.App DependencyInjection.cs
- **Registers** JwtRefreshMiddleware as Scoped
- **Minimal setup** - most services registered in Infrastructure

### Key Registrations:
```csharp
// DbContext
services.AddScoped<IApplicationDbContext>(provider =>
    provider.GetRequiredService<ApplicationDbContext>());

// Services (via Scrutor)
services.Scan(scan => scan
    .FromAssemblies(Assembly.GetExecutingAssembly())
    .AddClasses(classes => classes
        .Where(c => c.Name.EndsWith("Service"))
        .WithoutAttribute<ServiceIgnoreAttribute>())
    .AsImplementedInterfaces()
    .WithScopedLifetime());

// Identity
services.AddIdentityCore<ApplicationUser>(options =>
{
    options.Password.RequireDigit = true;
    options.Password.RequiredLength = 8;
    options.Password.RequireNonAlphanumeric = false;
    options.User.RequireUniqueEmail = true;
})
.AddRoles<IdentityRole>()
.AddEntityFrameworkStores<ApplicationDbContext>();

// AutoMapper
services.AddAutoMapper(Assembly.GetExecutingAssembly());
```

---

## 11. Authentication & Authorization

### Authentication Flow

1. **User Login**:
   - User submits email + password
   - IdentityService validates credentials against AspNetCore.Identity
   - JwtService generates access token (15 minutes) and refresh token (7 days)
   - Both tokens stored in secure cookies
   - Response: `AuthResponse { AccessToken, RefreshToken }`

2. **API Requests**:
   - Client sends request with `Authorization: Bearer {token}` header or cookie
   - JwtRefreshMiddleware intercepts, validates token expiry
   - If expired, uses refresh token to generate new access token
   - New token injected into request and stored in cookie

3. **Token Validation**:
   - Parameters: Issuer, Audience, Key match (HS256)
   - Claims extracted: UserId, Email, Roles, Permissions
   - ClockSkew: Zero (strict expiry)

### Authorization

**Role-Based Access Control (RBAC)**:
- Users assigned roles: Admin, Tailor, Staff, Customer (inferred by not having any role)
- Roles stored in AspNetCore.Identity

**Claim-Based Permissions**:
- Permissions stored as role claims
- Each permission encoded in JWT as Claim
- Services check claims for specific operations

**Service-Level Authorization**:
- OrderService: Only admins can reassign tailors, only users can update own status
- WorkersService: Only admins can manage workers

### Cookies Configuration

**Access Token Cookie**:
- Name: From JwtSettings.TokenCookieName
- Expiry: 15 minutes
- HttpOnly: True (implicit in cookie service)
- Secure: True (for HTTPS)
- SameSite: Strict

**Refresh Token Cookie**:
- Name: From JwtSettings.RefreshTokenCookieName
- Expiry: 7 days
- HttpOnly: True
- Secure: True
- SameSite: Strict

---

## 12. Database Structure

### SQL Server Configuration
- **Connection String**: From appsettings.json `DefaultConnection`
- **Migrations Assembly**: Application.Infrastructure
- **ORM**: Entity Framework Core 8.0.10

### Key Database Features

**Fluent API Configurations** (in Data/Configurations/):
- Foreign key relationships
- Primary keys (int for domain entities, string for Identity)
- Indexes for performance
- Constraints (Required, MaxLength)
- Cascade delete policies
- Shadow properties where needed

**Migrations**:
1. `20260611132327_InitialCreate` - Schema creation
2. `20260613150653_e-c-order-ConversionStatus` - Order status enum conversion
3. `20260617163155_a-t-EditorderHistory` - Add OrderEditHistory tracking
4. `20260622111933_add-WorkerProfile` - Add WorkerProfile entity
5. `20260623163143_WorkerActivationPin` - Add WorkerActivationPin

### Relationships Implemented:
- Orders → Tailor (ApplicationUser)
- Orders → Category → Components
- Orders → Customer
- Orders → OrderDesigns → GarmentAttributeOptions
- Orders → OrderComponents → Components
- Orders → OrderMeasurements
- Orders → OrderEditHistory
- Components → ComponentAttributes
- Garment Attributes → Options

### Indexes (for performance):
- TailorId on Orders (fast tailor lookup)
- UserId on WorkerProfile (unique tailor)
- CategoryId on Category-related tables
- OrderId on Order-related tables

---

## 13. Business Workflows

### Workflow 1: Order Creation
1. User navigates to /orders/create
2. Selects category (Shirt, Pants, etc.)
3. Selects customer (existing or create new)
4. Enters measurements (Chest, Waist, Length)
5. Selects design options (Collar: V-Neck, Sleeves: Long, etc.)
6. Selects components (Fabric: Cotton, Buttons: 5, etc.)
7. System calculates total price based on component quantities and design options
8. User confirms discount (if applicable)
9. System creates Order with status=Pending
10. Assigns to default tailor or selected tailor
11. Creates OrderEditHistory entry

### Workflow 2: Order Processing by Tailor
1. Tailor logs in and views /orders
2. Sees orders assigned to them, filtered by status
3. Views order details (/orders/{id})
4. Can transition status: Pending → InProgress → Finished
5. Cannot transition backwards (no Cancelled from Finished)
6. System records status change in OrderEditHistory

### Workflow 3: Admin Order Management
1. Admin accesses /admin/orders
2. Can view all orders (not just assigned)
3. Can reassign to different tailor
4. Can modify discount, price
5. Can mark as ReadyForDelivery or Cancelled
6. All changes tracked in OrderEditHistory

### Workflow 4: Worker/Tailor Management
1. Admin creates worker profile with email
2. System generates activation PIN
3. Worker receives PIN (email delivery not implemented yet)
4. Worker uses PIN to activate account
5. User can change password after activation

### Workflow 5: Inventory Management
1. Admin creates categories (Garment types)
2. Admin adds components (fabric, buttons, etc.) to categories
3. Admin sets component attributes (color, grade, etc.)
4. Admin defines garment design attributes (collar type, sleeve style)
5. Admin adds options for each attribute with images and additional costs
6. System tracks stock quantity per component

---

## 14. Validation Rules

### At Entity Level
- Required fields marked with [Required]
- String length limits enforced with [MaxLength]
- Numeric ranges validated

### At DTO Level
- Input validation via data annotations
- Custom validators (AllowedExtensions, AllowedFileSize, EnumValidation)

### At Service Level
- Business rule validation:
  - Order status transitions validated (can't skip states)
  - Duplicate checking for Category names, Component names
  - Role authorization checks
  - File size and type validation (2MB max, jpg/png/gif only)
  - Unique email validation for user registration

### At Database Level
- Unique indexes on user emails (AspNetCore.Identity)
- Unique constraints on category names
- Foreign key constraints to prevent orphaned records

---

## 15. Mapping Profiles (AutoMapper)

**OrderProfile.cs**:
- Maps `Order` ↔ `OrderViewModel`
- Maps `OrderDetailsDto` ↔ `OrderDetailsViewModel`
- Ignores inaccessible properties

**ApplicationUserProfile.cs**:
- Maps `ApplicationUser` ↔ `WorkerDto`
- Includes nested WorkerProfile mapping

**PublicProfile.cs**:
- Public-facing DTOs and models

---

## 16. Configuration Management

### JwtSettings (appsettings.json)
```json
{
  "JwtSettings": {
    "Key": "YourVeryLongSecretKeyHereAtLeast256Bits",
    "Issuer": "YourAppName",
    "Audience": "YourAppUsers",
    "LifeInMinutes": 15,
    "LifeInDays": 7,
    "TokenCookieName": "access_token",
    "RefreshTokenCookieName": "refresh_token"
  }
}
```

### File Upload Configuration
- **Max Size**: 2 MB (configurable in UploadService)
- **Allowed Extensions**: .jpg, .jpeg, .png, .gif
- **Storage Path**: wwwroot/uploads/{subfolder}/{guid}.{ext}

### CORS Configuration (for potential Angular frontend)
- **Allowed Origin**: https://localhost:4200
- **Methods**: All (GET, POST, PUT, DELETE)
- **Headers**: All
- **Credentials**: Allowed (for cookie-based auth)

---

## 17. Error Handling & Logging

### Error Response Pattern (Result<T>)

All API endpoints return standardized response:
```csharp
{
  "status": true/false,
  "data": {...},  // nullable
  "message": "...",
  "messages": [...],  // for multiple errors
  "statusCode": 200/400/401/403/404,
  "errors": {"field": "error message"},  // validation errors
  "traceId": "guid",  // for logging/debugging
  "responseTime": "2025-01-20T10:30:00Z",
  "pagination": null  // for list endpoints
}
```

### HTTP Status Codes Used:
- 200: Success
- 201: Created
- 204: No Content
- 400: Bad Request (validation error)
- 401: Unauthorized (no auth token)
- 403: Forbidden (insufficient permissions)
- 404: Not Found

### Exception Handling:
- JwtRefreshMiddleware catches and logs JWT processing errors
- Services throw exceptions for critical errors or return Result.Fail()
- API base controller converts Result to ActionResult with appropriate status codes

---

## 18. File Upload & Storage

### Upload Service
- Validates file type (whitelist: jpg, jpeg, png, gif)
- Validates file size (max 2 MB)
- Generates unique filename (Guid.NewGuid() + extension)
- Saves to wwwroot/uploads/{subFolder}/
- Returns filename for database storage
- Supports deletion (cleanup)

### Upload Locations:
- Components: `wwwroot/uploads/components/`
- Garment Attributes: `wwwroot/uploads/GarmentAttribute/`
- Workers: `wwwroot/uploads/workers/`

### Image URLs in Responses:
- Returned as relative paths: `~/uploads/components/{filename}`
- Frontend responsibility to resolve to absolute URL

---

## 19. Current Implementation Status

### Completed Modules:
✅ **Database Schema**:
- All entities defined and configured
- Relationships established
- 5 migrations completed

✅ **Authentication & Authorization**:
- JWT token generation and validation
- Token refresh mechanism
- Cookie-based token storage
- Role-based authorization
- Current user context extraction

✅ **Order Management**:
- Order creation with measurements, designs, components
- Order status transitions with validation
- Order update with audit trail (OrderEditHistory)
- Order details retrieval with full object graph
- Tailor-specific order filtering

✅ **Category Management**:
- CRUD operations
- Paginated listing with search
- Unique name validation

✅ **Component Management**:
- Component creation with image upload
- Component attributes (flexible key-value pairs)
- Inventory tracking

✅ **Garment Design System**:
- Garment attributes (collar types, sleeve styles, etc.)
- Attribute options with images and additional costs
- Category-specific design options

✅ **Worker Management**:
- Worker profile creation
- Worker activation via PIN
- Worker type classification (Tailor, Staff)

✅ **File Upload**:
- Image validation and upload
- File type and size restrictions
- Unique filename generation

✅ **API Controllers**:
- Base controller with Result handling
- Order, Category, Component, Garment, Worker controllers
- Admin-specific controllers

✅ **Razor Pages Views**:
- Layout and shared components
- Authentication views (Login, Registration)
- Order management views
- Category views
- Basic navigation

### Partially Implemented:
⚠️ **Email Functionality**:
- Password reset email sending not implemented
- Worker PIN email notification not implemented
- Placeholder code exists but SMTP not configured

⚠️ **View Components**:
- DeepSeek view components for multi-step forms exist
- Integration with order creation may need refinement

⚠️ **Order Archive**:
- ArchivedAt field exists on Order
- Archive functionality not fully implemented

### Not Implemented/TODO:
❌ **Search & Filtering**:
- Advanced order search (by customer, date range, status, tailor)
- Component search/filtering by category

❌ **Reporting**:
- No reports generated (order statistics, tailor performance, etc.)
- Dashboard/KPI calculations incomplete

❌ **Notifications**:
- In-app notifications not implemented
- Email notifications not configured

❌ **Mobile Responsive**:
- Views use Tailwind CSS but may not be fully responsive
- Touch-friendly interactions for mobile may be lacking

❌ **Payment Integration**:
- No payment processing (Stripe, PayPal, etc.)
- Order pricing is manual

❌ **Customer Portal**:
- No customer-facing order tracking
- All operations are admin/tailor-only

❌ **Audit Logging**:
- OrderEditHistory is tracked but audit of other operations is not

❌ **Data Export**:
- No export to Excel, CSV, PDF

❌ **Backup & Recovery**:
- No backup strategy documented

---

## 20. Known Issues & Technical Debt

1. **Token Cookie Names**: `TokenCookieName` and `RefreshTokenCookieName` not extracted to constants, hardcoded in places
2. **Error Messages**: Mostly English with some Arabic mixed in; should standardize to one language
3. **Seeding**: SeedData class exists but seeding logic not fully implemented
4. **UnitOfWork**: Defined but services bypass it and use DbContext directly
5. **ViewModels vs DTOs**: Some duplication between ViewModels and DTOs; could consolidate
6. **Magic Strings**: Folder paths like "uploads/components" hardcoded in multiple places
7. **Transactions**: ComponentService uses transaction but OrderService doesn't consistently
8. **Validation Attributes**: Custom attributes like AllowedExtensions defined but may not be fully utilized
9. **Swagger/OpenAPI**: No API documentation generated; Swagger not configured
10. **Localization**: No i18n support for multi-language; Arabic strings hardcoded
11. **Rate Limiting**: No throttling configured for API endpoints
12. **Input Sanitization**: No XSS protection on user inputs
13. **SQL Injection**: Parameterized queries used (EF Core) but custom SQL queries (if any) need review

---

## 21. Coding Conventions

### Naming Conventions
- **Classes**: PascalCase (OrderService, CategoryDto)
- **Methods**: PascalCase (GetByIdAsync, CreateAsync)
- **Properties**: PascalCase (FirstName, TotalPrice)
- **Private Fields**: camelCase with underscore prefix (_context, _logger)
- **Local Variables**: camelCase (userId, orderStatus)
- **Constants**: UPPERCASE (MaxFileSize, DefaultTimeout)
- **Interfaces**: IPascalCase (IOrderService, IApplicationDbContext)
- **Enums**: PascalCase values (Pending, InProgress, Finished)

### Async/Await Conventions
- All I/O operations (database, file, HTTP) are async
- Methods performing async work suffixed with `Async` (GetByIdAsync)
- Task and Task<T> return types explicitly annotated

### DTOs/ViewModels Naming
- Input DTOs: Create{Entity}Dto, Update{Entity}Dto
- Output DTOs: {Entity}Dto
- ViewModels: {Entity}ViewModel or {Purpose}ViewModel
- Avoid entity class names in DTO layers to prevent confusion

### Service Conventions
- Services implement single interface (no multiple inheritance)
- Constructor injection via dependency injection
- Async-first API (prefer Task over sync)
- Return Result<T> for success/failure standardization
- No direct HttpContext access; use ICurrentUserService or IHttpContextAccessor

### Repository/Data Access
- Generic repository: IBaseRepository<T>, BaseRepository<T>
- Query operations return IQueryable<T> for composition
- Materialization via .ToListAsync(), .FirstOrDefaultAsync()
- No N+1 queries; use .Include() for related entities

### Error Handling
- Avoid bare throws; wrap in Result.Failure(message, code)
- Log exceptions in middleware/top-level handlers
- User-facing errors in user's language (currently mixed)
- System errors logged for debugging

### Authorization
- [Authorize] attribute on controller classes or methods
- Role checks: `roles.Contains("Admin")`
- Permission checks: `claims.Any(c => c.Type == "Permission" && c.Value == "...")`

---

## 22. Design Patterns Used

1. **Repository Pattern**: BaseRepository<T>, IBaseRepository<T> for data access abstraction
2. **Unit of Work Pattern**: UnitOfWork class manages multiple repositories
3. **Service Layer Pattern**: Services encapsulate business logic
4. **Dependency Injection**: Constructor injection of services, DbContext
5. **Factory Pattern**: Result<T> factory methods (Success, Failure, Created, etc.)
6. **Strategy Pattern**: Different service implementations for same interface
7. **Adapter Pattern**: AutoMapper adapts entities to DTOs
8. **Middleware Pattern**: JwtRefreshMiddleware intercepts requests
9. **Decorator Pattern**: Base classes (BaseEntity, BaseService) decorate functionality
10. **Observer Pattern**: Implicit in Entity Framework change tracking

---

## 23. SOLID Principles Implementation

**Single Responsibility Principle**:
- Each service handles one domain concern (OrderService → Orders, CategoryService → Categories)
- Each DTO represents one data shape

**Open/Closed Principle**:
- Services are open for extension (implement IOrderService), closed for modification (interface defines contract)
- Base classes (BaseRepository, BaseService) provide extension points

**Liskov Substitution Principle**:
- All implementations of IOrderService, ICategoryService, etc. are substitutable
- Services follow the interface contract

**Interface Segregation Principle**:
- Fine-grained interfaces: IJwtService, ITokenManagerService, ICookieService (not one monolithic auth interface)
- IApplicationDbContext exposes only necessary DbSets

**Dependency Inversion Principle**:
- Controllers depend on service interfaces, not implementations
- Services depend on IApplicationDbContext, not ApplicationDbContext directly
- Middleware depends on JWT service abstraction

---

## 24. Critical Files & Sensitive Areas

### Critical Files (Core to functionality):
1. `Application.App/Program.cs` - Application startup, middleware registration, DI configuration
2. `Application.Infrastructure/Data/ApplicationDbContext.cs` - Database context
3. `Application.Infrastructure/Services/Identity/JwtService.cs` - Token generation/validation
4. `Application.Infrastructure/Services/OrderService.cs` - Core business logic
5. `Application.Core/Result.cs` - Response envelope pattern
6. `Application.Infrastructure/DependencyInjection.cs` - Service registration

### Sensitive Areas (Modify with caution):
1. **JWT Secret Key**: In appsettings.json, must be strong and kept secure
2. **Database Connection String**: Sensitive credentials
3. **CORS Configuration**: Controls which origins can access API
4. **Authorization Logic**: In services and middleware; ensure no bypass vulnerabilities
5. **File Upload Path**: If modified, must maintain security constraints
6. **Entity Configurations**: Foreign keys and constraints; changes can break relationships
7. **Migration Operations**: Database schema changes can cause data loss

### Files That Should Not Be Modified:
1. Migration designer files (*.Designer.cs) - auto-generated
2. ApplicationDbContextModelSnapshot.cs - auto-generated
3. Compiled assemblies in obj/ - auto-generated
4. Global using statements files - auto-generated

---

## 25. Development Guidelines

### Adding a New Entity
1. Define entity in Application.Domain/Entities/
2. Create DbSet<T> property in ApplicationDbContext
3. Define configuration in Application.Infrastructure/Data/Configurations/
4. Create migration: `Add-Migration {MigrationName}`
5. Update or create service interface in Application.Core/IServices/
6. Implement service in Application.Infrastructure/Services/
7. Create DTOs in Application.Core/DTOs/
8. Create API controller or Razor page
9. Register service in DependencyInjection.cs

### Adding a New API Endpoint
1. Define API contract: Method, Route, Input DTO, Output DTO
2. Implement endpoint in API controller (inherit APIControllerBase)
3. Use `HandleResult(result)` to convert Result<T> to ActionResult
4. Add authorization attributes if needed: `[Authorize]`, `[AllowAnonymous]`
5. Document with XML comments
6. Test with Postman or similar tool

### Adding Authentication to a Razor Page
1. Add `[Authorize]` attribute to controller or action
2. Use `User.FindFirstValue(ClaimTypes.NameIdentifier)` to get current user ID
3. Inject `ICurrentUserService` for user context
4. Validate user permissions in controller before rendering view

### File Upload Implementation
1. Inject IUploadService into service class
2. Call `SaveImageAsync(file, subFolder)` to upload
3. Check Result.Status; if success, store returned filename in database
4. When deleting, call `DeleteImage(filename, subFolder)` to clean up

### Database Query Best Practices
1. Use async queries: `.ToListAsync()`, `.FirstOrDefaultAsync()`
2. Use `.Include()` to load related entities (avoid N+1)
3. Use projections (`.Select()`) to fetch only needed columns
4. Apply `.Where()` filters before materializing
5. Use pagination for large result sets

### Transaction Usage
1. For multi-step operations with potential failure points
2. Use `await _context.BeginTransactionAsync()`
3. Perform operations
4. Call `await _context.Database.CommitTransactionAsync()` on success
5. Call `await _context.Database.RollbackTransactionAsync()` on error
6. Don't force transactions for single-entity operations (EF handles atomicity)

### Error Handling in Services
```csharp
// Check preconditions
if (entity == null) 
    return Result<T>.Failure("Not found", 404);

// Business rule validation
if (!IsValidTransition(oldStatus, newStatus))
    return Result<T>.Failure("Invalid transition", 400);

// Authorization
if (userId != entity.OwnerId && !isAdmin)
    return Result<T>.Failure("Unauthorized", 403);

// Return success
return Result<T>.Success(data, "Operation completed");
```

---

## 26. Best Practices Implemented

✅ **Separation of Concerns**: Clear layering with domain, infrastructure, and presentation
✅ **Async/Await**: All I/O operations are asynchronous
✅ **DTOs**: Data transfer objects decouple domains from presentations
✅ **Result Pattern**: Standardized response envelope for all API operations
✅ **Dependency Injection**: Constructor injection eliminates tight coupling
✅ **AutoMapper**: Reduces boilerplate for entity-to-DTO mapping
✅ **EF Core**: Parameterized queries prevent SQL injection
✅ **Transactions**: Used for multi-step operations with rollback capability
✅ **Role-Based Authorization**: ASP.NET Core Identity for user and role management
✅ **JWT Tokens**: Stateless authentication with token refresh
✅ **Secure Cookies**: HttpOnly, Secure, SameSite flags for token storage
✅ **Audit Trail**: OrderEditHistory tracks changes for accountability
✅ **File Validation**: Type and size restrictions on uploads
✅ **Unique Constraints**: Prevent duplicate entries at database level
✅ **Scalability**: Pagination support for large datasets

---

## 27. Performance Considerations

1. **Indexes**: Consider adding indexes on frequently queried columns:
   - Order.TailorId (for tailor-specific queries)
   - Order.CustomerId (for customer-specific queries)
   - Order.Status (for status filtering)
   - Component.CategoryId (for category queries)

2. **Lazy Loading vs Eager Loading**:
   - Currently using explicit `.Include()` (good)
   - Review circular references (Order → Category → Components → OrderComponents → Order)

3. **Query Optimization**:
   - Avoid loading entire Order with all related entities if only summary needed
   - Use projections in SELECT clauses to fetch only required columns

4. **Caching**:
   - Categories and GarmentAttributes change infrequently; consider caching
   - OrderEditHistory grows indefinitely; may need archiving strategy

5. **Connection Pooling**:
   - EF Core handles by default; verify pool size in production

6. **Database Maintenance**:
   - Regular backups of SQL Server database
   - Index maintenance for optimal query performance
   - Archival of old orders to keep main table size manageable

---

## 28. Security Considerations

1. **Secrets Management**:
   - JWT Key stored in appsettings.json (use Secret Manager in development, environment variables in production)
   - Database connection string should use integrated auth or encrypted connection strings

2. **HTTPS Enforcement**:
   - Middleware has `app.UseHttpsRedirection()` - good
   - Ensure production deployment uses HTTPS

3. **CSRF Protection**:
   - ASP.NET Core enables by default; `[ValidateAntiForgeryToken]` on POST requests

4. **XSS Protection**:
   - Razor views auto-escape by default
   - Review any `@Html.Raw()` or `@Html.Encode()` usage

5. **SQL Injection**:
   - Protected by EF Core parameterized queries
   - Avoid raw SQL if possible

6. **Authentication Token Security**:
   - Tokens stored in HttpOnly cookies (can't be accessed by JavaScript)
   - Refresh token rotation on each refresh (best practice)
   - Token expiry: 15 minutes (short-lived)

7. **Authorization**:
   - No hardcoded role names; use constants
   - Always check authorization, don't rely on UI hiding

8. **Input Validation**:
   - DTOs with validation attributes
   - File type/size validation on upload
   - Enum validation for enumerated types

9. **Data Protection**:
   - Sensitive data (salary, phone numbers) not exposed in public DTOs
   - Passwords hashed by ASP.NET Core Identity

10. **Logging**:
    - Middleware logs JWT errors
    - Avoid logging sensitive data (passwords, tokens)

---

## 29. Deployment Considerations

1. **Configuration Management**:
   - Use environment variables or Secret Manager for sensitive data
   - Different appsettings for development, staging, production
   - Database connection string from environment

2. **Database**:
   - Run migrations on deployment: `dotnet ef database update`
   - Backup database before each deployment
   - Test rollback procedure

3. **Static Files**:
   - Upload folder (wwwroot/uploads) must be writable
   - Consider cloud storage (Azure Blob Storage) for production scalability
   - Implement file cleanup/archival strategy

4. **Logging**:
   - Use centralized logging service (Application Insights, Seq, etc.)
   - Log level: Warning or Error in production
   - Monitor middleware errors

5. **Performance**:
   - Enable response caching for static content
   - Consider CDN for images
   - Monitor database query performance

6. **Monitoring**:
   - Set up alerts for API errors and performance degradation
   - Track user registration, login success/failure rates
   - Monitor file upload failures

---

## 30. Testing Recommendations

Currently, the project does not include unit tests or integration tests. Recommended test coverage:

### Unit Tests (Services):
- OrderService: Status transitions, authorization checks
- CategoryService: Uniqueness validation
- ComponentService: File upload validation
- JwtService: Token generation and validation

### Integration Tests:
- Full order creation workflow with multiple related entities
- JWT token refresh cycle
- File upload with cleanup

### API Tests:
- Each endpoint with valid and invalid inputs
- Authorization failures
- Not found responses

### UI Tests:
- Order creation form
- Login/registration flow
- Order status updates

---

## 31. Future Roadmap

1. **Phase 1: Core Stability**
   - Add comprehensive unit and integration tests
   - Configure Swagger/OpenAPI documentation
   - Implement proper error logging and monitoring

2. **Phase 2: Customer Portal**
   - Customer-facing order creation and tracking
   - Payment processing integration
   - Email notifications

3. **Phase 3: Advanced Features**
   - Advanced reporting and analytics dashboard
   - Tailor performance metrics
   - Customer reviews and ratings
   - Appointment scheduling

4. **Phase 4: Scalability**
   - Migrate to cloud (Azure App Service, SQL Database)
   - Implement caching (Redis)
   - Async background jobs (Hangfire)
   - File storage to Azure Blob Storage

5. **Phase 5: Mobile**
   - Mobile app (iOS/Android native or React Native)
   - Real-time notifications (SignalR)
   - Offline capability

---

## 32. Support & Documentation

### Code Documentation
- XML comments on public classes and methods
- README files in major folders explaining purpose
- Architecture diagrams in documentation folder

### Database
- EF Core migrations document schema evolution
- Migration comments explain data changes
- Database diagram generated from context

### API
- Swagger documentation (recommended addition)
- Postman collection for testing
- API endpoint inventory spreadsheet

### Deployment
- Deployment checklist
- Environment configuration guide
- Backup and recovery procedures

---

## SUMMARY

This Tailor Management System is a well-structured ASP.NET Core 8 Razor Pages + REST API application built on Clean Architecture principles. It manages the complete lifecycle of custom garment orders, from creation through completion, with support for multi-user roles (Admin, Tailor, Customer), JWT-based authentication, and complex order data including measurements, designs, and material components.

The codebase demonstrates solid software engineering practices: clear separation of concerns, dependency injection, async/await patterns, standardized responses, and audit trail tracking. The data model is comprehensive with proper relationships and configurations.

Key areas for future improvement include comprehensive testing, API documentation, customer portal development, payment processing, advanced analytics, and cloud migration for scalability.

For any modifications, follow the established patterns and conventions documented above to maintain consistency and quality.
