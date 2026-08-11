using EEPUM.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace EEPUM.Infrastructure.Persistence;

public static class LocationSeeder
{
    public static async Task SeedAsync(EepumDbContext context)
    {
        if (await context.Locations.AnyAsync())
            return; // already seeded

        var locations = new List<Location>
        {
            // ===== Generation / Wind / HPP =====
            new() { LocationName = "Adama I Wind", Code = "ADAMA1-W" },
            new() { LocationName = "Adama II Wind", Code = "ADAMA2-W" },
            new() { LocationName = "Aysha II Wind", Code = "AYSHA2-W" },
            new() { LocationName = "Ayisha WPP", Code = "AYISHA-WPP" },
            new() { LocationName = "Awash 7 Killo", Code = "AWASH7K" },
            new() { LocationName = "Fincha Amerit", Code = "FINCHA-AM" },
            new() { LocationName = "Fincha HPP", Code = "FINCHA-HPP" },
            new() { LocationName = "Genale Dawa III", Code = "GENALE-D3" },
            new() { LocationName = "Grand Ethiopian Renaissance", Code = "GERD" },
            new() { LocationName = "Gibe I HPP", Code = "GIBE1-HPP" },
            new() { LocationName = "Gibe II HPP", Code = "GIBE2-HPP" },
            new() { LocationName = "Gibe III HPP", Code = "GIBE3-HPP" },

            // ===== Substations =====
            new() { LocationName = "Debrezeit II Substation", Code = "DBZT2-SUB" },
            new() { LocationName = "Nazareth II Substation", Code = "NAZ2-SUB" },
            new() { LocationName = "Gelan I Substation", Code = "GELAN1-SUB" },
            new() { LocationName = "Abasamuel Substation", Code = "ABAS-SUB" },
            new() { LocationName = "Geguregucha Substation", Code = "GEGU-SUB" },
            new() { LocationName = "Debre Birhan Substation", Code = "DBBN-SUB" },
            new() { LocationName = "Gereria Substation", Code = "GERERIA-SUB" },
            new() { LocationName = "Sululta Substation", Code = "SULULTA-SUB" },
            new() { LocationName = "Shegole Substation", Code = "SHEGOLE-SUB" },
            new() { LocationName = "Holeta Substation", Code = "HOLETA-SUB" },
            new() { LocationName = "Kaliti I Substation", Code = "KALITI1-SUB" },

            // ===== Regions (if you want them as locations) =====
            new() { LocationName = "Central Region I", Code = "CR1" },
            new() { LocationName = "Central Region II", Code = "CR2" },
            new() { LocationName = "Central Region III", Code = "CR3" },
            new() { LocationName = "East Region I (Dire Dawa)", Code = "ER1-DD" },
        };

        await context.Locations.AddRangeAsync(locations);
        await context.SaveChangesAsync();
    }
}
