using System.ComponentModel.DataAnnotations;

public class SolarInstallation
{
    [Key]
    public int Id { get; set; }
    public int OfsNumber { get; set; }
    public double PartOfBuildingEquiped { get; set; }
}
