// Infrastructure/Persistence/UniversitySeeder.cs
using Microsoft.EntityFrameworkCore;
using EEPUM.Domain.Entities;

namespace EEPUM.Infrastructure.Persistence;

public static class UniversitySeeder
{
    public static async Task SeedAsync(EepumDbContext db)
    {
        if (await db.Universities.AnyAsync())
            return;

        var universities = new List<University>
        {
            new() { UniversityName = "Addis Ababa University", Code = "AAU" },
            new() { UniversityName = "Bahir Dar University", Code = "BDU" },
            new() { UniversityName = "Hawassa University", Code = "HU" },
            new() { UniversityName = "Jimma University", Code = "JU" },
            new() { UniversityName = "Mekelle University", Code = "MU" },
            new() { UniversityName = "Adama Science and Technology University", Code = "ASTU" },
            new() { UniversityName = "Arba Minch University", Code = "AMU" },
            new() { UniversityName = "Gondar University", Code = "GU" },
            new() { UniversityName = "Haramaya University", Code = "HRU" },
            new() { UniversityName = "Wollo University", Code = "WU" },
            new() { UniversityName = "Kotebe University of Education", Code = "KUE" },
            new() { UniversityName = "Ethiopian Civil Service University", Code = "ECSU" },
            new() { UniversityName = "Unity University", Code = "UU" },
            new() { UniversityName = "St. Mary's University", Code = "SMU" },
            new() { UniversityName = "Rift Valley University", Code = "RVU" },
            new() { UniversityName = "Other / Not Listed", Code = "OTHER" }
        };

        db.Universities.AddRange(universities);
        await db.SaveChangesAsync();
    }
}