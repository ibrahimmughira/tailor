namespace Application.Core.DTOs.Worker;
public class WorkerResetPasswordDto
{
    [Required] public string AdminPassword { get; set; } = string.Empty;
    [Required] public string UserId { get; set; } = string.Empty;

}