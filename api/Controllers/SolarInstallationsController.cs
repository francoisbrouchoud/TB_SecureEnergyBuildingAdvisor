using EnergyAdvisor.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;

[Route("api/[controller]")]
[ApiController]
public class SolarInstallationsController : ControllerBase
{
    private readonly SecureEnergyDbContext _context;

    public SolarInstallationsController(SecureEnergyDbContext context)
    {
        _context = context;
    }

    // GET: api/SolarInstallations/{ofsNumber}
    [HttpGet("{ofsNumber}")]
    public async Task<ActionResult<double>> GetPartOfBuildingEquiped(int ofsNumber)
    {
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
