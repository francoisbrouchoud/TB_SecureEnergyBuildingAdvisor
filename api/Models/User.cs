using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;

namespace EnergyAdvisor.Models
{
    public class User:IdentityUser
    {
        //[Key]
      //  public int UserId { get; set; }
        public string? FullName { get; set; }
       // public string? Lastname { get; set; }
       // public string Email { get; set; }
       // public string Type { get; set; }
       // public string Password { get; set; }
       // public ICollection<TrainingProgress>? TrainingProgresses { get; set; }
    }
}
