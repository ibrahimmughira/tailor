namespace Application.Core.DTOs.Worker
{
    public class CreateWorkerDto
    {
        [Required] public string Email { get; set; } = string.Empty;
        [Required, MaxLength(100)] public string FullName { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public WorkerType Type { get; set; } = WorkerType.Tailor;
        public string? JobTitle { get; set; }
        public DateTime? HireDate { get; set; }
        public decimal? Salary { get; set; }
        public string? Address { get; set; }
    }

}
