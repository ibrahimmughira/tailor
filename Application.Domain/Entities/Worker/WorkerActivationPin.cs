namespace Application.Domain.Entities.Worker
{
    public class WorkerActivationPin : IntEntity
    {
        public string UserId { get; set; } = string.Empty;
        public ApplicationUser User { get; set; } = default!;

        public string CreatedById { get; set; } = string.Empty;
        public ApplicationUser CreatedBy { get; set; } = default!;


        public string Pin { get; set; } = string.Empty;
        public DateTime ExpiresAt { get; set; } = DateTime.Now.AddHours(12);
        public bool IsUsed { get; set; } = false;
        public DateTime? UsedAt { get; set; }

        public int Attempts { get; set; } = 0;

    }
}
