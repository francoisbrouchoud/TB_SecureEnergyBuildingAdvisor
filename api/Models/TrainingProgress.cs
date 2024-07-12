using System.ComponentModel.DataAnnotations;

namespace EnergyAdvisor.Models
{
    public class TrainingProgress
    {
        [Key]
        public int TrainingProgressId { get; set; }
        public int Page { get; set; }
        public int Progression { get; set; }
        public User User { get; set; }
        public TrainingContent TrainingContent { get; set; }
    }
}
