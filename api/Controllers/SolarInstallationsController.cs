using EnergyAdvisor.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EnergyAdvisor.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SolarInstallationsController : ControllerBase
    {
        private readonly SecureEnergyDbContext _context;

        public SolarInstallationsController(SecureEnergyDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Gets the part of the building equipped with solar installations in a town based on the OFS number.
        /// </summary>
        /// <param name="ofsNumber">The OFS number of the town.</param>
        /// <returns>The part of the building equipped with solar installations.</returns>
        [HttpGet("{ofsNumber}")]
        public async Task<ActionResult<double>> GetPartOfBuildingEquiped(int ofsNumber)
        {
            // Query the database to find the part of solar installation in the town base on the OFS number
            var solarInstallation = await _context.SolarInstallations
                .Where(s => s.OfsNumber == ofsNumber)
                .FirstOrDefaultAsync();

            if (solarInstallation == null)
            {
                return NotFound();
            }

            return solarInstallation.PartOfBuildingEquiped;
        }
    }
}
