// Infrastructure/Persistence/EducationCodeSeeder.cs
using Microsoft.EntityFrameworkCore;
using EEPUM.Domain.Entities;

namespace EEPUM.Infrastructure.Persistence;

public static class EducationCodeSeeder
{
    public static async Task SeedAsync(EepumDbContext db)
    {
        if (await db.EducationCodes.AnyAsync())
            return;

        var educationCodes = new List<EducationCode>
        {
            new() { Code = "5301", EducationType = "(Electro Mech.)EELPA Training Center", Achievement = "Certif." },
            new() { Code = "5326", EducationType = "[10+1]", Achievement = "Certifi." },
            new() { Code = "5327", EducationType = "[10+2]", Achievement = "Certifi." },
            new() { Code = "6043", EducationType = "1st.Grade (Class)", Achievement = "Certif." },
            new() { Code = "6022", EducationType = "10th.Grade (Class)", Achievement = "Certif." },
            new() { Code = "6010", EducationType = "10th grade (EGSEC)", Achievement = "Certif." },
            new() { Code = "6021", EducationType = "11th. Grade (Class)", Achievement = "Certif." },
            new() { Code = "6011", EducationType = "12th. Grade (Class)", Achievement = "Certif." },
            new() { Code = "5075", EducationType = "12th. Grade (Class) + T.T.C.", Achievement = "Diploma" },
            new() { Code = "6042", EducationType = "2nd.Grade (Class)", Achievement = "Certif." },
            new() { Code = "6041", EducationType = "3rd.Grade (Class)", Achievement = "Certif." },
            new() { Code = "6032", EducationType = "4th.Grade (Class)", Achievement = "Certif." },
            new() { Code = "6031", EducationType = "5th.Grade (Class)", Achievement = "Certif." }
        };

        db.EducationCodes.AddRange(educationCodes);
        await db.SaveChangesAsync();
    }
}