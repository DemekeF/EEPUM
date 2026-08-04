using EEPUM.Application.Interfaces;
using EEPUM.Infrastructure.Configurations;
using EEPUM.Infrastructure.Persistence;
using EEPUM.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
namespace EEPUM.Infrastructure;
public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {


        services.AddDbContext<EepumDbContext>(options =>
        {
            options.UseSqlServer(
                configuration.GetConnectionString("DefaultConnection"));
        });
        services.AddDbContext<EepumDbContext>(options =>
        {
            var connectionString =
                configuration.GetConnectionString("Default");

            options.UseSqlServer(connectionString);
        });


        // Unit Of Work
        services.AddScoped<IUnitOfWork, UnitOfWork>();


        // Generic Repository
        services.AddScoped(
            typeof(IGenericRepository<>),
            typeof(GenericRepository<>));
       services.AddAuthServices(configuration);



        return services;
    }

}