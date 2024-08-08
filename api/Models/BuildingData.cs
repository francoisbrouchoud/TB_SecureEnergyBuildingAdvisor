using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EnergyAdvisor.Models
{
    public class BuildingData
    {
        [Key]
        public int Id { get; set; }

        [ForeignKey("User")]
        public string? UserId { get; set; }
        public string? Address { get; set; }
        public string? Egid { get; set; }
        public string? HeatingType { get; set; }
        
        // Year of construction
        public int Year { get; set; }

    }
}
