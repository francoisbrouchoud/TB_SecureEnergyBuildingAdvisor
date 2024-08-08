using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EnergyAdvisor.Models
{
    public class TrainingProgress
    {
        [Key]
        public int TrainingProgressId { get; set; }

        [ForeignKey("User")]
        public string? UserId { get; set; }

        [ForeignKey("TrainingContent")]
        public int TrainingContentId { get; set; }

        // Used to mark if training is completed
        public bool IsCompleted { get; set; }
    }
}
