using Microsoft.AspNetCore.Identity;

namespace EEPUM.Domain.Entities;

public class ApplicationUser:IdentityUser
{
    public string FullName { get; set; }
}
