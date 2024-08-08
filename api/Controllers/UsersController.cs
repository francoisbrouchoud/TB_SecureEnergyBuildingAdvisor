using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EnergyAdvisor.Data;
using EnergyAdvisor.Models;
using Microsoft.AspNetCore.Identity;
using EnergyAdvisor.Dtos;
using System.Text;
using System.Security.Claims;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.IdentityModel.Tokens;
using Microsoft.AspNetCore.Authorization;


namespace EnergyAdvisor.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly SecureEnergyDbContext _context;
        private readonly UserManager<User> _userManager;
        private readonly IConfiguration _configuration;

        public UsersController(UserManager<User> userManager, IConfiguration configuration, SecureEnergyDbContext context)
        {
            _context = context;
            _userManager = userManager;
            _configuration = configuration;
        }

        /// <summary>
        /// Registers a new user
        /// </summary>
        /// <param name="registerDto">Registration details</param>
        /// <returns>success message or validation errors</returns>
        [AllowAnonymous]
        [HttpPost("register")]
        public async Task<ActionResult<string>> Register(RegisterDto registerDto)
        {
            if(!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var user = new User{
                Email = registerDto.Email,
                FirstName = registerDto.FirstName,
                LastName = registerDto.LastName,
                UserName = registerDto.Email

            };

            var result = await _userManager.CreateAsync(user, registerDto.Password);

            if(!result.Succeeded)
            {
                return BadRequest(result.Errors);
            }

            if(registerDto.Roles is null){
                await _userManager.AddToRoleAsync(user, "User");
            }else{
                foreach(var role in registerDto.Roles){
                   await _userManager.AddToRoleAsync(user, role);
                }
            }

            return Ok(new AuthResponseDto{
                IsSuccess = true,
                Message = "Compte créé avec succès."
            });
        }

        
        /// <summary>
        /// Authenticates a user and returns a JWT token if the credentials are valid
        /// </summary>
        /// <param name="loginDto">Email and pwd</param>
        /// <returns>authentication response with a JWT token if successful or an error message if it fails</returns>
        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<ActionResult<AuthResponseDto>> Login(LoginDto loginDto)
        {
            if(!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var user = await _userManager.FindByEmailAsync(loginDto.Email);

            if(user is null){
                return Unauthorized(new AuthResponseDto{
                    IsSuccess = false,
                    Message = "Utilisateur inexistant.",
                });
            }

             if (await _userManager.IsLockedOutAsync(user))
            {
                return Unauthorized(new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Votre compte est verrouillé. Réessayez plus tard.",
                });
            }

            var result = await _userManager.CheckPasswordAsync(user, loginDto.Password);

            if(!result){
                await _userManager.AccessFailedAsync(user);

                if (await _userManager.IsLockedOutAsync(user))
                {
                    return Unauthorized(new AuthResponseDto
                    {
                        IsSuccess = false,
                        Message = "Suite à trop de tentatives de connexion, votre compte est vérouillé pendant un moment.",
                    });
                }

                return Unauthorized(new AuthResponseDto
                {
                    IsSuccess = false,
                    Message = "Mot de passe incorrect.",
                });
            }

            await _userManager.ResetAccessFailedCountAsync(user);

            
            user.LastLogin = DateTime.UtcNow;
            await _userManager.UpdateAsync(user);


            var token = GenerateToken(user);

            return Ok(new AuthResponseDto{
                Token = token,
                IsSuccess = true,
                Message = "Connexion réussie."
            });
        }

        /// <summary>
        /// Generates a JWT token for the specified user.
        /// </summary>
        /// <param name="user">the user for whom the token id being generated<./param>
        /// <returns>A JWT token</returns>
        private string GenerateToken(User user){
            var tokenHandler = new JwtSecurityTokenHandler();

            var key = Encoding.ASCII.GetBytes(_configuration.GetSection("Jwt").GetSection("Key").Value!);

            var roles = _userManager.GetRolesAsync(user).Result;

            List<Claim> claims =
            [
                new (JwtRegisteredClaimNames.Email, user.Email ?? ""),
                new (JwtRegisteredClaimNames.GivenName, user.FirstName ?? ""),
                new (JwtRegisteredClaimNames.FamilyName, user.LastName ?? ""),
                new (JwtRegisteredClaimNames.NameId, user.Id ?? ""),
                new (JwtRegisteredClaimNames.Aud,_configuration.GetSection("Jwt").GetSection("Audience").Value!),
                new (JwtRegisteredClaimNames.Iss,_configuration.GetSection("Jwt").GetSection("Issuer").Value!),
            ];

            foreach(var role in roles){
               claims.Add(new Claim(ClaimTypes.Role, role));
            }

            var tokenDescriptor = new SecurityTokenDescriptor{
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddDays(1),
                SigningCredentials = new SigningCredentials(
                    new SymmetricSecurityKey(key), 
                    SecurityAlgorithms.HmacSha256Signature
                )
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);

        }


        /// <summary>
        /// Get the details of the authenticated user
        /// </summary>
        /// <returns>Detail of the authenticated user</returns>
        [Authorize]
        [HttpGet("detail")]
        public async Task<ActionResult<UserDetailDto>> GetUserDetail()
        {
            var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var user = await _userManager.FindByIdAsync(currentUserId!);

            if(user is null){
                return NotFound(
                    new AuthResponseDto{
                        IsSuccess = false,
                        Message = "Utilisateur inexistant"
                    }
                );
            }

            return Ok(new UserDetailDto
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                Roles = [..await _userManager.GetRolesAsync(user)],
                AccessFailedCount = user.AccessFailedCount
            });
        }


        [HttpGet]
        public async Task<ActionResult<IEnumerable<UserDetailDto>>> GetUsers()
        {
            var users = await _userManager.Users
                .Select(user => new UserDetailDto
                {
                    Id = user.Id,
                    Email = user.Email,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    IsLoginOlderThanOneYear = user.LastLogin.HasValue && (DateTime.UtcNow - user.LastLogin.Value).TotalDays > 365
                })
                .ToListAsync();

            foreach (var user in users)
            {
                var roles = await _userManager.GetRolesAsync(await _userManager.FindByIdAsync(user.Id));
                user.Roles = roles.ToArray();
            }

            return Ok(users);
        }

        /// <summary>
        /// Deletes a user
        /// </summary>
        /// <param name="id">The id of the user to delete</param>
        /// <returns>Success or failed</returns>
        [HttpDelete("{id}")]
        public async Task<ActionResult<UserDetailDto>> DeleteUser(string id)
        {
            var user = await _userManager.FindByIdAsync(id);

            if (user == null)
            {
                return NotFound();
            }

            await _userManager.DeleteAsync(user);

            return Ok(new UserDetailDto
            {
                Id = user.Id,
                Email = user.Email,
                FirstName = user.FirstName,
                LastName = user.LastName
            });
        }

        /// <summary>
        /// Get a user by id
        /// </summary>
        /// <param name="id">The id of the user to get</param>
        /// <returns>the user to get</returns>
        [HttpGet("{id}")]
        public async Task<ActionResult<UserDetailDto>> GetUserById(string id)
        {
            var user = await _userManager.FindByIdAsync(id);
            if (user == null)
            {
                return NotFound();
            }

            return Ok(new UserDetailDto
            {
                Id = user.Id,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Email = user.Email,
                Roles = (await _userManager.GetRolesAsync(user)).ToArray(),
                AccessFailedCount = user.AccessFailedCount,
                TwoFactorEnabled = user.TwoFactorEnabled,
                IsLoginOlderThanOneYear = user.LastLogin.HasValue && (DateTime.UtcNow - user.LastLogin.Value).TotalDays > 365
            });
        }

        /// <summary>
        /// Saves building data for the authenticated user.
        /// </summary>
        /// <param name="buildingDataDto">The building data to save.</param>
        /// <returns>Success message or error details</returns>
        [Authorize]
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
                    Address = buildingDataDto.Address,
                    Egid = buildingDataDto.Egid,
                    HeatingType = buildingDataDto.HeatingType,
                    Year = buildingDataDto.Year
                };
                _context.BuildingDatas.Add(buildingData);
            }
            else
            {
                buildingData.Address = buildingDataDto.Address;
                buildingData.Egid = buildingDataDto.Egid;
                buildingData.HeatingType = buildingDataDto.HeatingType;
                buildingData.Year = buildingDataDto.Year;
            }

            await _context.SaveChangesAsync();

            return Ok(new { Message = "Données sauvegardées avec succès." });
        }

        /// <summary>
        /// Get building data for the authenticated user.
        /// </summary>
        /// <returns>Building data to get</returns>
        [Authorize]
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
