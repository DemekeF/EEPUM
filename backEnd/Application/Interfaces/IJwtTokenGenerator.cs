using EEPUM.Domain.Entities;

namespace EEPUM.Application.Interfaces;

public interface IJwtTokenGenerator
{
    string GenerateToken(ApplicationUser user, out DateTime expiration);
}