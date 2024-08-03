using Microsoft.EntityFrameworkCore;
using EnergyAdvisor.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;

namespace EnergyAdvisor.Data
{
    public class SecureEnergyDbContext : IdentityDbContext<User>
    {
        public SecureEnergyDbContext(DbContextOptions<SecureEnergyDbContext> options) : base(options) { }

        public DbSet<TrainingContent> TrainingContents { get; set; }
        public DbSet<TrainingProgress> TrainingProgresses { get; set; }

        public DbSet<BuildingData> BuildingDatas { get; set; } 

        public DbSet<SolarInstallation> SolarInstallations { get; set; }

       
    }
}
