using System.Data;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Backend.Data;
using Backend.Models;
using Dapper;
using Microsoft.IdentityModel.Tokens;

namespace Backend.Services
{
    public class AuthService
    {
        private readonly DbHelper _db;
        private readonly IConfiguration _config;

        public AuthService(DbHelper db, IConfiguration config)
        {
            _db = db;
            _config = config;
        }

        // Hash password using SHA256 + salt
        public (string hash, string salt) HashPassword(string password)
        {
            var salt = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));
            var hash = Convert.ToBase64String(
                SHA256.HashData(Encoding.UTF8.GetBytes(password + salt))
            );
            return (hash, salt);
        }

        public bool VerifyPassword(string password, string hash, string salt)
        {
            var computed = Convert.ToBase64String(
                SHA256.HashData(Encoding.UTF8.GetBytes(password + salt))
            );
            return computed == hash;
        }

        public async Task<LoginResponse?> Login(LoginRequest request)
        {
            using var conn = _db.CreateConnection();

            var user = await conn.QueryFirstOrDefaultAsync<User>(
                "sp_User_CRUD",
                new { Action = "LOGIN", request.UserName },
                commandType: CommandType.StoredProcedure
            );

            if (user == null) return null;
            if (user.IsLocked) return null;
            if (!VerifyPassword(request.Password, user.PasswordHash!, user.PasswordSalt!))
                return null;

            var token = GenerateToken(user);

            return new LoginResponse
            {
                Token = token,
                UserId = user.UserId,
                UserName = user.UserName,
                DisplayName = user.DisplayName,
                CenterId = user.CenterId
            };
        }

        public async Task<long> CreateUser(User user, string password)
        {
            var (hash, salt) = HashPassword(password);
            using var conn = _db.CreateConnection();

            var result = await conn.ExecuteScalarAsync<long>(
                "sp_User_CRUD",
                new
                {
                    Action = "INSERT",
                    user.CenterId,
                    user.UserName,
                    user.DisplayName,
                    user.Email,
                    user.Phone,
                    PasswordHash = hash,
                    PasswordSalt = salt
                },
                commandType: CommandType.StoredProcedure
            );

            return result;
        }

        private string GenerateToken(User user)
        {
            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_config["Jwt:Key"]!)
            );
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.UserId.ToString()),
                new Claim(ClaimTypes.Name, user.UserName),
                new Claim("centerId", user.CenterId?.ToString() ?? ""),
                new Claim("displayName", user.DisplayName ?? user.UserName)
            };

            var token = new JwtSecurityToken(
                issuer:   _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims:   claims,
                expires:  DateTime.UtcNow.AddHours(8),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
