namespace Application.Domain.Entities.Worker
{
    public class WorkerProfile : IntEntity
    {
        [Required]
        public string UserId { get; set; } = string.Empty;
        public ApplicationUser User { get; set; } = default!;

        [Required, MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        [MaxLength(20)]
        public string? Phone { get; set; }

        public WorkerType Type { get; set; } = WorkerType.Tailor;

        [MaxLength(100)]
        public string JobTitle { get; set; } = "خياط";

        public DateTime HireDate { get; set; } = DateTime.UtcNow;

        public decimal? Salary { get; set; }

        [MaxLength(250)]
        public string? Address { get; set; }

        public bool IsActive { get; set; } = true;

        [MaxLength(500)]
        public string? ImageFileName { get; set; }
    }

}
