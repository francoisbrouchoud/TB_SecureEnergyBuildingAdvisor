using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace EnergyAdvisor.Models
{
    public class User
    {
        [Key]
        public int UserId { get; set; }
        public string Firstname { get; set; }
        public string Lastname { get; set; }
        public string Email { get; set; }
        public string Type { get; set; }
        public string Password { get; set; }
        public ICollection<TrainingProgress>? TrainingProgresses { get; set; }
    }
}
