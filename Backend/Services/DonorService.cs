using System.Data;
using Backend.Data;
using Backend.Models;
using Dapper;

namespace Backend.Services
{
    public class DonorService
    {
        private readonly DbHelper _db;

        public DonorService(DbHelper db) => _db = db;

        public async Task<IEnumerable<Donor>> GetAll(long centerId)
        {
            using var conn = _db.CreateConnection();
            return await conn.QueryAsync<Donor>(
                "sp_Donor_CRUD",
                new { Action = "GETALL", CenterId = centerId },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task<Donor?> GetById(long donorId)
        {
            using var conn = _db.CreateConnection();
            return await conn.QueryFirstOrDefaultAsync<Donor>(
                "sp_Donor_CRUD",
                new { Action = "GETBYID", DonorId = donorId },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task<IEnumerable<Donor>> Search(long centerId, string searchTerm)
        {
            using var conn = _db.CreateConnection();
            return await conn.QueryAsync<Donor>(
                "sp_Donor_CRUD",
                new { Action = "SEARCH", CenterId = centerId, SearchTerm = searchTerm },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task<long> Add(DonorRequest req, long createdBy)
        {
            using var conn = _db.CreateConnection();
            return await conn.ExecuteScalarAsync<long>(
                "sp_Donor_CRUD",
                new
                {
                    Action            = "INSERT",
                    req.CenterId,
                    req.FirstName,
                    req.LastName,
                    req.Gender,
                    req.DateOfBirth,
                    req.BloodGroup,
                    req.Phone,
                    req.Email,
                    req.AadhaarNumber,
                    req.AddressLine1,
                    req.AddressLine2,
                    req.City,
                    req.Pincode,
                    req.Occupation,
                    req.PreferredLanguage,
                    CreatedBy = createdBy
                },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task Update(long donorId, DonorRequest req, long updatedBy)
        {
            using var conn = _db.CreateConnection();
            await conn.ExecuteAsync(
                "sp_Donor_CRUD",
                new
                {
                    Action            = "UPDATE",
                    DonorId           = donorId,
                    req.FirstName,
                    req.LastName,
                    req.Gender,
                    req.DateOfBirth,
                    req.BloodGroup,
                    req.Phone,
                    req.Email,
                    req.AadhaarNumber,
                    req.AddressLine1,
                    req.AddressLine2,
                    req.City,
                    req.Pincode,
                    req.Occupation,
                    req.PreferredLanguage,
                    UpdatedBy = updatedBy
                },
                commandType: CommandType.StoredProcedure
            );
        }

        public async Task Delete(long donorId, long updatedBy)
        {
            using var conn = _db.CreateConnection();
            await conn.ExecuteAsync(
                "sp_Donor_CRUD",
                new { Action = "DELETE", DonorId = donorId, UpdatedBy = updatedBy },
                commandType: CommandType.StoredProcedure
            );
        }
    }
}
