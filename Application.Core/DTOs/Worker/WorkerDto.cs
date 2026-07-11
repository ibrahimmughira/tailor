using Application.Domain.Common.Enums;

namespace Application.Core.DTOs.Worker
{
    public class WorkerDto
    {
        public string Id { get; set; } = string.Empty;
        public string FullName { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public WorkerType Type { get; set; }
        public string JobTitle { get; set; } = string.Empty;
        public DateTime HireDate { get; set; }
        public decimal? Salary { get; set; }
        public bool IsActive { get; set; }
        public string? ImageUrl { get; set; }
        public string ActivationPin { get; set; } = string.Empty;
    }
}
