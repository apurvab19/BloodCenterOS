using System.Security.Claims;
using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/screening")]
    [Authorize]
    public class ScreeningController : ControllerBase
    {
        private readonly ScreeningService _service;

        public ScreeningController(ScreeningService service) => _service = service;

        private long GetUserId() =>
            long.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "0");

        private long GetCenterId() =>
            long.TryParse(User.FindFirstValue("centerId"), out var id) ? id : 1;

        // GET /api/screening
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var screenings = await _service.GetAll(GetCenterId());
            return Ok(screenings);
        }

        // GET /api/screening/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            var screening = await _service.GetById(id);

            if (screening == null)
                return NotFound(new { message = "Screening record not found." });

            return Ok(screening);
        }

        // POST /api/screening
        [HttpPost]
        public async Task<IActionResult> Add([FromBody] Screening req)
        {
            req.CenterId = GetCenterId();

            var screeningId = await _service.Add(req, GetUserId());

            return Ok(new
            {
                message = "Screening record added successfully.",
                screeningId
            });
        }

        // PUT /api/screening/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(long id, [FromBody] Screening req)
        {
            await _service.Update(id, req, GetUserId());

            return Ok(new
            {
                message = "Screening record updated successfully."
            });
        }

        // DELETE /api/screening/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            await _service.Delete(id, GetUserId());

            return Ok(new
            {
                message = "Screening record deleted successfully."
            });
        }
    }
}