using EnergyAdvisor.Dtos;
using EnergyAdvisor.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EnergyAdvisor.Controllers
{
    [Authorize(Roles ="Admin")]
    [ApiController]
    [Route("api/[controller]")]
    public class RolesController : ControllerBase
    {
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly UserManager<User> _userManager;

        public RolesController(RoleManager<IdentityRole> roleManager, UserManager<User> userManager)
        {
            _roleManager = roleManager;
            _userManager = userManager;
        }

        /// <summary>
        /// Gets all roles.
        /// </summary>
        /// <returns>List of roles as RoleResponseDto</returns>
        [AllowAnonymous]
        [HttpGet]
        public async Task<ActionResult<IEnumerable<RoleResponseDto>>> GetRoles()
        {
            var roles = await _roleManager.Roles.ToListAsync();
            
            var roleResponses = new List<RoleResponseDto>();

            foreach (var role in roles)
            {
                roleResponses.Add(new RoleResponseDto
                {
                    Id = role.Id,
                    Name = role.Name,
                });
            }

            return Ok(roleResponses);
        }   
    }
}