using System.Security.Claims;
using Backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/dashboard")]
    [Authorize]
    public class DashboardController : ControllerBase
    {
        private readonly DashboardService _service;
        public DashboardController(DashboardService service) => _service = service;

        private long GetCenterId() =>
            long.TryParse(User.FindFirstValue("centerId"), out var id) ? id : 1;

        // GET /api/dashboard/stats
        [HttpGet("stats")]
        public async Task<IActionResult> GetStats() =>
            Ok(await _service.GetStats(GetCenterId()));

        // GET /api/dashboard/recent-donors
        [HttpGet("recent-donors")]
        public async Task<IActionResult> GetRecentDonors() =>
            Ok(await _service.GetRecentDonors(GetCenterId()));
    }
}
