using System.Data;
using Backend.Data;
using Backend.Models;
using Dapper;

namespace Backend.Services
{
    public class ScreeningService
    {
        private readonly DbHelper _db;

        public ScreeningService(DbHelper db) => _db = db;

        public async Task<IEnumerable<Screening>> GetAll(long centerId)
        {
            using var conn = _db.CreateConnection();

            return await conn.QueryAsync<Screening>(
                "sp_Screening_CRUD",
                new
                {
                    Action = "GETALL",
                    CenterId = centerId
                },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task<Screening?> GetById(long donorHealthHistoryId)
        {
            using var conn = _db.CreateConnection();

            return await conn.QueryFirstOrDefaultAsync<Screening>(
                "sp_Screening_CRUD",
                new
                {
                    Action = "GETBYID",
                    DonorHealthHistoryId = donorHealthHistoryId
                },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task<long> Add(Screening req, long createdBy)
        {
            using var conn = _db.CreateConnection();

            return await conn.ExecuteScalarAsync<long>(
                "sp_Screening_CRUD",
                new
                {
                    Action = "INSERT",

                    req.CenterId,
                    req.DonorId,
                    req.VisitDate,
                    req.WeightKg,
                    req.Temperature,
                    req.BloodPressure,
                    req.Hemoglobin,
                    req.PulseRate,
                    req.Remarks,

                    RecordedBy = createdBy,

                    req.Result,
                    req.DeferralReason,
                    req.DeferralUntil
                },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task Update(long donorHealthHistoryId, Screening req, long updatedBy)
        {
            using var conn = _db.CreateConnection();

            await conn.ExecuteAsync(
                "sp_Screening_CRUD",
                new
                {
                    Action = "UPDATE",

                    DonorHealthHistoryId = donorHealthHistoryId,

                    req.WeightKg,
                    req.Temperature,
                    req.BloodPressure,
                    req.Hemoglobin,
                    req.PulseRate,
                    req.Remarks,

                    UpdatedBy = updatedBy
                },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task Delete(long donorHealthHistoryId, long updatedBy)
        {
            using var conn = _db.CreateConnection();

            await conn.ExecuteAsync(
                "sp_Screening_CRUD",
                new
                {
                    Action = "DELETE",
                    DonorHealthHistoryId = donorHealthHistoryId,
                    UpdatedBy = updatedBy
                },
                commandType: CommandType.StoredProcedure
            );
        }
    }
}