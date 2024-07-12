using Microsoft.EntityFrameworkCore;
using EnergyAdvisor.Models;

namespace EnergyAdvisor.Data
{
    public class SecureEnergyDbContext : DbContext
    {
        public SecureEnergyDbContext(DbContextOptions<SecureEnergyDbContext> options) : base(options) { }

        public DbSet<TrainingContent> TrainingContents { get; set; }
        public DbSet<TrainingProgress> TrainingProgresses { get; set; }
        public DbSet<User> Users { get; set; }
    }
}
