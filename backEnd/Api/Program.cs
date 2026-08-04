using System.Text.Json.Serialization;
using EEPUM.Application;
using EEPUM.Infrastructure;
using Microsoft.EntityFrameworkCore;
var builder = WebApplication.CreateBuilder(args);
// Controllers + Enum support
builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(
            new JsonStringEnumConverter()
        );
    });
// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
// Application Layer
builder.Services.AddApplication();

// Infrastructure Layer
builder.Services.AddInfrastructure(
    builder.Configuration
);
// CORS
const string FrontEndCors = "FrontEndCors";
builder.Services.AddCors(options =>
{
    options.AddPolicy(
        FrontEndCors,
        policy =>
        {
            policy.WithOrigins("http://localhost:4200","http://localhost:5173")
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});
var app = builder.Build();
// Apply EF Core migrations automatically
using (var scope = app.Services.CreateScope())
{
    var dbContext =
        scope.ServiceProvider
             .GetRequiredService<EepumDbContext>();
             dbContext.Database.Migrate();
}
// Swagger
app.UseSwagger();
app.UseSwaggerUI();
// app.UseHttpsRedirection();
app.UseCors(FrontEndCors);
app.UseAuthorization();
app.MapControllers();
app.Run();