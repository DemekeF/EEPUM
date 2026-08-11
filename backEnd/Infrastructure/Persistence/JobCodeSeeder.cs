using EEPUM.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace EEPUM.Infrastructure.Persistence;

public static class JobCodeSeeder
{
    public static async Task SeedAsync(EepumDbContext context)
    {
        if (await context.JobCodes.AnyAsync()) return;

        var jobs = new List<JobCode>
        {
            new() { JobName = "Electrical Engineer", Code = "EE" },
            new() { JobName = "Technician", Code = "TECH" },
            new() { JobName = "Operator", Code = "OPR" },
            new() { JobName = "Supervisor", Code = "SUP" },
            // add more...
        };

        await context.JobCodes.AddRangeAsync(jobs);
        await context.SaveChangesAsync();
    }
}