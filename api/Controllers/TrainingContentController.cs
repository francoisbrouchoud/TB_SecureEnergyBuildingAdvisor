using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EnergyAdvisor.Data;
using EnergyAdvisor.Models;
using Microsoft.AspNetCore.Authorization;

namespace EnergyAdvisor.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TrainingContentsController : ControllerBase
    {
        private readonly SecureEnergyDbContext _context;

        public TrainingContentsController(SecureEnergyDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Get all trainings
        /// </summary>
        /// <returns>List of all training contents</returns>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TrainingContent>>> GetTrainingContents()
        {
            return await _context.TrainingContents.ToListAsync();
        }

        /// <summary>
        /// Get a training by id
        /// </summary>
        /// <param name="id">Id of training</param>
        /// <returns>Training content corresponding to the id</returns>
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

        /// <summary>
        /// Get a training by its title
        /// </summary>
        /// <param name="title">Title of training</param>
        /// <returns>Training content corresponding to the id</returns>
        [HttpGet("bytitle/{title}")]
        public async Task<ActionResult<TrainingContent>> GetTrainingContentByTitle(string title)
        {
            if (string.IsNullOrEmpty(title))
            {
                return BadRequest("Le titre ne peut pas être vide.");
            }

            var trainingContent = await _context.TrainingContents
                .FirstOrDefaultAsync(tc => tc.Title != null && tc.Title.ToLower() == title.ToLower());
            
            if (trainingContent == null)
            {
                return NotFound();
            }

            return trainingContent;
        }

        /// <summary>
        /// Get all trainings by their path
        /// </summary>
        /// <param name="path">Path of the training (theme)</param>
        /// <returns>List of all training contents by their path</returns>
        [HttpGet("path/{path}")]
        public async Task<ActionResult<IEnumerable<TrainingContent>>> GetTrainingContentsByPath(string path)
        {
            if (string.IsNullOrEmpty(path))
            {
                return BadRequest("Le chemin ne peut pas être vide.");
            }

            var trainingContents = await _context.TrainingContents
                .Where(tc => tc.Path != null && tc.Path.ToLower() == path.ToLower())
                .ToListAsync();

            if (trainingContents == null || trainingContents.Count == 0)
            {
                return NotFound();
            }

            return trainingContents;
        }

        /// <summary>
        /// Update a training content
        /// </summary>
        /// <param name="id">Id of training</param>
        /// <param name="trainingContent">Object that contains new content</param>
        /// <returns>result indicating success or failure of operation</returns>
        [Authorize(Roles = "Admin")]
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

        /// <summary>
        /// Delete a training content
        /// </summary>
        /// <param name="id">Id of training</param>
        /// <returns>result indicating success or failure of operation</returns>
        [Authorize(Roles = "Admin")]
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
}

