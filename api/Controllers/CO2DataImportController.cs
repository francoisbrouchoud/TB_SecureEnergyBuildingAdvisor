using EnergyAdvisor.Models;
using EnergyAdvisor.Services;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace EnergyAdvisor.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CO2DataImportController : ControllerBase
    {
        private readonly Services.ImportCO2Data _buildingCO2DataService;

        public CO2DataImportController(Services.ImportCO2Data dataImportService)
        {
            _buildingCO2DataService = dataImportService;
        }

        [HttpPost]
        public async Task<IActionResult> ImportData([FromBody] ImportDataRequest request)
        {
            if (string.IsNullOrEmpty(request.FilePath))
            {
                return BadRequest(new { Message = "File path is required." });
            }

            await _buildingCO2DataService.ImportDataAsync(request.FilePath);
            return Ok(new { Message = "Data imported successfully." });
        }
    }

    public class ImportDataRequest
    {
        public string FilePath { get; set; }
    }
}
