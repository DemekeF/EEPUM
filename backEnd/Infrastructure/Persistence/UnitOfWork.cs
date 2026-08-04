using EEPUM.Application.Interfaces;
using EEPUM.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;

namespace EEPUM.Infrastructure.Repositories;

public class UnitOfWork : IUnitOfWork
{

    private readonly EepumDbContext _context;


    private readonly Dictionary<Type, object> _repositories = new();


    private IDbContextTransaction? _transaction;



    public UnitOfWork(EepumDbContext context)
    {
        _context = context;
    }



    public IGenericRepository<T> Repository<T>() 
        where T : class
    {

        var type = typeof(T);


        if (!_repositories.ContainsKey(type))
        {
            var repository = new GenericRepository<T>(_context);

            _repositories[type] = repository;
        }


        return (IGenericRepository<T>)_repositories[type];

    }



    public async Task<int> SaveChangesAsync(
        CancellationToken cancellationToken = default)
    {
        try
        {
            return await _context.SaveChangesAsync(cancellationToken);
        }
        catch(DbUpdateConcurrencyException)
        {
            throw new Exception(
              "Data was modified by another user.");
        }
    }




    public async Task BeginTransactionAsync(
        CancellationToken cancellationToken = default)
    {
        _transaction =
            await _context.Database.BeginTransactionAsync(
                cancellationToken);
    }




    public async Task CommitTransactionAsync(
        CancellationToken cancellationToken = default)
    {

        if(_transaction != null)
        {
            await _transaction.CommitAsync(
                cancellationToken);

            await _transaction.DisposeAsync();
        }

    }





    public async Task RollbackTransactionAsync(
        CancellationToken cancellationToken = default)
    {

        if(_transaction != null)
        {
            await _transaction.RollbackAsync(
                cancellationToken);

            await _transaction.DisposeAsync();
        }

    }




    public void Dispose()
    {
        _transaction?.Dispose();

        _context.Dispose();

        GC.SuppressFinalize(this);
    }

}