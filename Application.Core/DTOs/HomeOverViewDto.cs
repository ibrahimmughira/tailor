namespace Application.Core.Dtos
{
    public class HomeOverViewDto
    {
        public string? Workers { get; set; } = string.Empty;
        public string? Orders { get; set; } = string.Empty;
        public string? OrdersToDay { get; set; } = string.Empty;
        public string? WarehouseItems { get; set; } = string.Empty;
        public string? Designs { get; set; } = string.Empty;
        public string? DailyOutput { get; set; } = string.Empty;
        public string? OverallOutput { get; set; } = string.Empty;
    }
}
