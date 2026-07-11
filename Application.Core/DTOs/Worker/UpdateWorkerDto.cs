namespace Application.Core.DTOs.Worker
{
    public class UpdateWorkerDto
    {
        public string? FullName { get; set; }
        public string? Phone { get; set; }
        public WorkerType? Type { get; set; }
        public string? JobTitle { get; set; }
        public decimal? Salary { get; set; }
        public string? Address { get; set; }
        public bool? IsActive { get; set; }
    }
}
