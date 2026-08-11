using System.Text.Json.Serialization;
using EEPUM.Application;
using EEPUM.Infrastructure;
using EEPUM.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// ==================== Controllers ====================
builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(
            new JsonStringEnumConverter());
    });

// ==================== Swagger ====================
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// ==================== Application Layer ====================
builder.Services.AddApplication();

// ==================== Infrastructure Layer ====================
// (includes Database, UnitOfWork, Identity, JWT)
builder.Services.AddInfrastructure(builder.Configuration);

// ==================== CORS ====================
const string FrontEndCors = "FrontEndCors";

builder.Services.AddCors(options =>
{
    options.AddPolicy(FrontEndCors, policy =>
    {
        policy.WithOrigins(
                "http://localhost:4200",
                "http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// ==================== Auto Migrate Database ====================
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider
                         .GetRequiredService<EepumDbContext>();
    dbContext.Database.Migrate();
    await DbSeeder.SeedAsync(app.Services);
    await UniversitySeeder.SeedAsync(dbContext);
    await EducationCodeSeeder.SeedAsync(dbContext);
    await JobCodeSeeder.SeedAsync(dbContext);
    await LocationSeeder.SeedAsync(dbContext);
}

// ==================== Middleware Pipeline ====================
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// app.UseHttpsRedirection();

app.UseCors(FrontEndCors);

app.UseAuthentication();   // ← MUST be before UseAuthorization
app.UseAuthorization();

app.MapControllers();

app.Run();