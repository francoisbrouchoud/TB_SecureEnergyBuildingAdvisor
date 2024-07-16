using System.ComponentModel.DataAnnotations;

public class CreateRoleDto
{
    [Required(ErrorMessage = "Role est demandé")]
    public string RoleName { get; set; } = null!;
}