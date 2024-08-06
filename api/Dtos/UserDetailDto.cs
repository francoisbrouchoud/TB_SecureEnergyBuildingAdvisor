
namespace EnergyAdvisor.Dtos
{
    public class UserDetailDto
    {
        public string? Id { get; set; }
        public string? FirstName { get; set; }
        public string? LastName{ get; set; }
        public string? Email { get; set; }
        public string[]? Roles { get; set; }

        public bool TwoFactorEnabled { get; set; }

        public int AccessFailedCount { get; set; }
        public bool IsLoginOlderThanOneYear { get; set; }

    }
}