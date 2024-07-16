using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EnergyAdvisor.Data;
using EnergyAdvisor.Models;
using System.Threading.Tasks;
using System.Collections.Generic;

namespace EnergyAdvisor.Controllers
{
    /*
    [Route("api/[controller]")]
    [ApiController]
    public class TrainingContentsController : ControllerBase
    {
        private readonly SecureEnergyDbContext _context;

        public TrainingContentsController(SecureEnergyDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<TrainingContent>>> GetTrainingContents()
        {
            return await _context.TrainingContents.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<TrainingContent>> GetTrainingContent(int id)
        {
            var trainingContent = await _context.TrainingContents.FindAsync(id);
            if (trainingContent == null)
            {
                return NotFound();
            }
            return trainingContent;
        }

        [HttpGet("bytitle/{title}")]
        public async Task<ActionResult<TrainingContent>> GetTrainingContentByTitle(string title)
        {
            var trainingContent = await _context.TrainingContents
                .FirstOrDefaultAsync(tc => tc.Title.ToLower() == title.ToLower());
            
            if (trainingContent == null)
            {
                return NotFound();
            }

            return trainingContent;
        }

        [HttpGet("bytitleid/{title}")]
        public async Task<ActionResult<int>> GetTrainingContentIdByTitle(string title)
        {
            var trainingContent = await _context.TrainingContents
                .FirstOrDefaultAsync(tc => tc.Title.ToLower() == title.ToLower());
            
            if (trainingContent == null)
            {
                return NotFound();
            }

            return trainingContent.TrainingContentId;
        }

        [HttpGet("theme/{theme}")]
        public async Task<ActionResult<IEnumerable<TrainingContent>>> GetTrainingContentsByTheme(string theme)
        {
            var trainingContents = await _context.TrainingContents
                .Where(tc => tc.Theme.ToLower() == theme.ToLower())
                .ToListAsync();

            if (trainingContents == null || trainingContents.Count == 0)
            {
                return NotFound();
            }

            return trainingContents;
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> PutTrainingContent(int id, TrainingContent trainingContent)
        {
            if (id != trainingContent.TrainingContentId)
            {
                return BadRequest();
            }

            _context.Entry(trainingContent).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TrainingContentExists(id))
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
        public async Task<ActionResult<TrainingContent>> PostTrainingContent(TrainingContent trainingContent)
        {
            _context.TrainingContents.Add(trainingContent);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetTrainingContent), new { id = trainingContent.TrainingContentId }, trainingContent);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTrainingContent(int id)
        {
            var trainingContent = await _context.TrainingContents.FindAsync(id);
            if (trainingContent == null)
            {
                return NotFound();
            }

            _context.TrainingContents.Remove(trainingContent);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        private bool TrainingContentExists(int id)
        {
            return _context.TrainingContents.Any(e => e.TrainingContentId == id);
        }
    }
    */
}

