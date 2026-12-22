using System.Security.Claims;
using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/donor")]
    [Authorize]
    public class DonorController : ControllerBase
    {
        private readonly DonorService _service;

        public DonorController(DonorService service) => _service = service;

        private long GetUserId() =>
            long.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "0");

        private long GetCenterId() =>
            long.TryParse(User.FindFirstValue("centerId"), out var id) ? id : 1;

        // GET /api/donor
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var donors = await _service.GetAll(GetCenterId());
            return Ok(donors);
        }

        // GET /api/donor/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var donor = await _service.GetById(id);
            if (donor == null) return NotFound(new { message = "Donor not found." });
            return Ok(donor);
        }

        // GET /api/donor/search?q=rahul
        [HttpGet("search")]
        public async Task<IActionResult> Search([FromQuery] string q)
        {
            if (string.IsNullOrWhiteSpace(q))
                return BadRequest(new { message = "Search term is required." });

            var results = await _service.Search(GetCenterId(), q);
            return Ok(results);
        }

        // POST /api/donor
        [HttpPost]
        public async Task<IActionResult> Add([FromBody] DonorRequest req)
        {
            req.CenterId = GetCenterId();
            var donorId = await _service.Add(req, GetUserId());
            return Ok(new { message = "Donor registered successfully.", donorId });
        }

        // PUT /api/donor/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(long id, [FromBody] DonorRequest req)
        {
            await _service.Update(id, req, GetUserId());
            return Ok(new { message = "Donor updated successfully." });
        }

        // DELETE /api/donor/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            await _service.Delete(id, GetUserId());
            return Ok(new { message = "Donor deleted successfully." });
        }
    }
}
