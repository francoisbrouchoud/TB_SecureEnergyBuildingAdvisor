using System.ComponentModel.DataAnnotations;

namespace EnergyAdvisor.Models
{
    public class SolarInstallation
    {
        [Key]
        public int Id { get; set; }
        public int OfsNumber { get; set; }
        
        // Ratio in percentage of building equipped with solar panels in a town
        public double PartOfBuildingEquiped { get; set; }
    }
}
