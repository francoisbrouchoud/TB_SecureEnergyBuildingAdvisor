using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EnergyAdvisor.Data;
using EnergyAdvisor.Models;
using System.Linq;
using System.Threading.Tasks;
using System.Collections.Generic;
/*
namespace EnergyAdvisor.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TrainingProgressesController : ControllerBase
    {
        private readonly SecureEnergyDbContext _context;

        public TrainingProgressesController(SecureEnergyDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<TrainingProgress>>> GetTrainingProgresses()
        {
            return await _context.TrainingProgresses.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<TrainingProgress>> GetTrainingProgress(int id)
        {
            var trainingProgress = await _context.TrainingProgresses.FindAsync(id);
            if (trainingProgress == null)
            {
                return NotFound();
            }
            return trainingProgress;
        }

        [HttpGet("user/{userId}/content/{contentId}")]
        public async Task<ActionResult<TrainingProgress>> GetUserTrainingProgress(int userId, int contentId)
        {
            var trainingProgress = await _context.TrainingProgresses
                .Where(tp => tp.UserId == userId && tp.TrainingContentId == contentId)
                .OrderByDescending(tp => tp.TrainingProgressId) 
                .FirstOrDefaultAsync();
        
            if (trainingProgress == null)
            {
                return NotFound();
            }
        
            return trainingProgress;
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutTrainingProgress(int id, TrainingProgress trainingProgress)
        {
            if (id != trainingProgress.TrainingProgressId)
            {
                return BadRequest();
            }

            _context.Entry(trainingProgress).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TrainingProgressExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpPost]
        public async Task<ActionResult<TrainingProgress>> PostTrainingProgress(TrainingProgress trainingProgress)
        {
            _context.TrainingProgresses.Add(trainingProgress);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetTrainingProgress), new { id = trainingProgress.TrainingProgressId }, trainingProgress);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTrainingProgress(int id)
        {
            var trainingProgress = await _context.TrainingProgresses.FindAsync(id);
            if (trainingProgress == null)
            {
                return NotFound();
            }

            _context.TrainingProgresses.Remove(trainingProgress);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        private bool TrainingProgressExists(int id)
        {
            return _context.TrainingProgresses.Any(e => e.TrainingProgressId == id);
        }
    }
   
}
 */