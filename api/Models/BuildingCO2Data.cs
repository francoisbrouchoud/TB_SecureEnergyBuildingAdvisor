using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EnergyAdvisor.Models
{
    public class BuildingCO2Data
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.None)]
        public int EGID { get; set; }
        public int? GWAERZH1 { get; set; }
        public int? GENH1 { get; set; }
        public int? GWAERSCEH1 { get; set; }
        public int? CO2_CLASS { get; set; }
        public string CO2_RANGE { get; set; }
    }
}
