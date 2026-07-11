namespace Application.Core.DTOs.Worker
{
    public class ActivateDto
    {

        [Required, EmailAddress] public string Email { get; set; } = string.Empty;
        [Required] public string Pin { get; set; } = string.Empty;
        [Required] public string NewPassword { get; set; } = string.Empty;
    }

}
