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

        [HttpGet("completed")]
        public async Task<ActionResult<IEnumerable<TrainingContent>>> GetCompletedTrainings()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var completedTrainings = await _context.TrainingProgresses
                .Where(p => p.UserId == userId && p.IsCompleted)
                .Select(p => p.TrainingContentId)
                .ToListAsync();

            if (completedTrainings == null || !completedTrainings.Any())
            {
                return NotFound();
            }

            return Ok(completedTrainings);
        }

        [HttpPost("{trainingContentId}")]
        public async Task<ActionResult> MarkTrainingAsCompleted(int trainingContentId)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var progress = await _context.TrainingProgresses
                .FirstOrDefaultAsync(p => p.UserId == userId && p.TrainingContentId == trainingContentId);

            if (progress == null)
            {
                progress = new TrainingProgress
                {
                    UserId = userId,
                    TrainingContentId = trainingContentId,
                    IsCompleted = true
                };
                _context.TrainingProgresses.Add(progress);
            }
            else
            {
                progress.IsCompleted = true;
                _context.TrainingProgresses.Update(progress);
            }

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
