using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EnergyAdvisor.Data;
using EnergyAdvisor.Models;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace EnergyAdvisor.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class TrainingProgressController : ControllerBase
    {
        private readonly SecureEnergyDbContext _context;

        public TrainingProgressController(SecureEnergyDbContext context)
        {
            _context = context;
        }

        [HttpGet("{trainingContentId}")]
        public async Task<ActionResult<TrainingProgress>> GetProgress(int trainingContentId)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var progress = await _context.TrainingProgresses
                .FirstOrDefaultAsync(p => p.UserId == userId && p.TrainingContentId == trainingContentId);

            if (progress == null)
            {
                return NotFound();
            }

            return progress;
        }

        [HttpPost]
        public async Task<ActionResult> UpdateProgress([FromBody] TrainingProgress progress)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var existingProgress = await _context.TrainingProgresses
                .FirstOrDefaultAsync(p => p.UserId == userId && p.TrainingContentId == progress.TrainingContentId);

            if (existingProgress == null)
            {
                progress.UserId = userId;
                _context.TrainingProgresses.Add(progress);
            }
            else
            {
                existingProgress.CurrentPageIndex = progress.CurrentPageIndex;
                _context.TrainingProgresses.Update(existingProgress);
            }

            await _context.SaveChangesAsync();

            return NoContent();
        }


        [HttpGet("all")]
        public async Task<ActionResult<IEnumerable<TrainingProgress>>> GetAllProgresses()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var progresses = await _context.TrainingProgresses
                .Where(p => p.UserId == userId)
                .ToListAsync();

            return Ok(progresses);
        }

    }
}
