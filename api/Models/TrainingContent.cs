using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EnergyAdvisor.Models
{
    public class TrainingContent
    {
        [Key]
        public int TrainingContentId { get; set; }
        public string? Title { get; set; }
        public string? ImagePath { get; set;}
        public string? ImageSource { get; set; }
        public string? Theme {get; set;}

        // Shorter theme to locate the training
        public string? Path { get; set; }
        public string? Description { get; set; }

        // Content of the training
        public string? PagesContent { get; set; }
        public ICollection<TrainingProgress>? TrainingProgresses { get; set; }
    }
}
