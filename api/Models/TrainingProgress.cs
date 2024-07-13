using System.ComponentModel.DataAnnotations;

namespace EnergyAdvisor.Models
{
    public class TrainingProgress
    {
        [Key]
        public int TrainingProgressId { get; set; }
        public int Page { get; set; }
        public int Progression { get; set; }
        public int UserId { get; set; }
        public int TrainingContentId { get; set; }
    }
}
