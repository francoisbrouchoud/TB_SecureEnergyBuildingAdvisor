using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EnergyAdvisor.Data;
using EnergyAdvisor.Models;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using EnergyAdvisor.Dtos;

namespace EnergyAdvisor.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class BuildingDataSaveController : ControllerBase
    {
        private readonly SecureEnergyDbContext _context;

        public BuildingDataSaveController(SecureEnergyDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Saves building data for the authenticated user.
        /// </summary>
        /// <param name="buildingDataDto">The building data to save.</param>
        /// <returns>Success message or error details</returns>
        [HttpPost("saveBuildingData")]
        public async Task<IActionResult> SaveBuildingData([FromBody] BuildingDataDto buildingDataDto)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var buildingData = await _context.BuildingDatas.FirstOrDefaultAsync(b => b.UserId == userId);

            if (buildingData == null)
            {
                buildingData = new BuildingData
                {
                    UserId = userId,
                    Address = buildingDataDto.Address ?? "",
                    Egid = buildingDataDto.Egid ?? "",
                    HeatingType = buildingDataDto.HeatingType ?? "",
                    Year = buildingDataDto.Year != null ? buildingDataDto.Year : 0
                };
                _context.BuildingDatas.Add(buildingData);
            }
            else
            {
                buildingData.Address = buildingDataDto.Address ?? "";
                buildingData.Egid = buildingDataDto.Egid ?? "";
                buildingData.HeatingType = buildingDataDto.HeatingType ?? "";
                buildingData.Year = buildingDataDto.Year != null ? buildingDataDto.Year : 0;
            }

            await _context.SaveChangesAsync();

            return Ok(new { Message = "Données sauvegardées avec succès." });
        }

        /// <summary>
        /// Get building data for the authenticated user.
        /// </summary>
        /// <returns>Building data to get</returns>
        [HttpGet("getBuildingData")]
        public async Task<ActionResult<BuildingDataDto>> GetBuildingData()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var buildingData = await _context.BuildingDatas.FirstOrDefaultAsync(b => b.UserId == userId);

            if (buildingData == null)
            {
                return NotFound();
            }

            var buildingDataDto = new BuildingDataDto
            {
                Address = buildingData.Address,
                Egid = buildingData.Egid,
                HeatingType = buildingData.HeatingType,
                Year = buildingData.Year
            };

            return Ok(buildingDataDto);
        }
    }
}
