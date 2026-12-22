using System.Data;
using Backend.Data;
using Backend.Models;
using Dapper;

namespace Backend.Services
{
    public class DashboardService
    {
        private readonly DbHelper _db;
        public DashboardService(DbHelper db) => _db = db;

        public async Task<DashboardStats> GetStats(long centerId)
        {
            using var conn = _db.CreateConnection();
            return await conn.QueryFirstAsync<DashboardStats>(
                "sp_Dashboard_Stats",
                new { CenterId = centerId },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task<IEnumerable<RecentDonor>> GetRecentDonors(long centerId)
        {
            using var conn = _db.CreateConnection();
            return await conn.QueryAsync<RecentDonor>(
                @"SELECT TOP 8
                    d.DonorId, d.DonorCode,
                    d.FirstName + ' ' + ISNULL(d.LastName,'') AS DonorName,
                    d.BloodGroup, d.Phone,
                    d.CreatedAt AS RegisteredAt
                  FROM DonorMaster d
                  WHERE d.CenterId = @CenterId
                  ORDER BY d.CreatedAt DESC",
                new { CenterId = centerId }
            );
        }
    }
}
