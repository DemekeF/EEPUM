using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using EEPUM.Application.Interfaces;

namespace EEPUM.Infrastructure.Repositories;

public class GenericRepository<T> : IGenericRepository<T> where T : class
{
    protected readonly EepumDbContext _context;
    protected readonly DbSet<T> _dbSet;

    public GenericRepository(EepumDbContext context)
    {
        _context = context;
        _dbSet = context.Set<T>();
    }

    public async Task<T?> GetByIdAsync(int id)
    {
        return await _dbSet.FindAsync(id);
    }

    public async Task<IReadOnlyList<T>> GetAllAsync()
    {
        return await _dbSet.ToListAsync();
    }

    public async Task<IReadOnlyList<T>> FindAsync(Expression<Func<T, bool>> predicate)
    {
        return await _dbSet.Where(predicate).ToListAsync();
    }

    public async Task<bool> AnyAsync(Expression<Func<T, bool>> predicate)
    {
        return await _dbSet.AnyAsync(predicate);
    }

    public async Task AddAsync(T entity)
    {
        await _dbSet.AddAsync(entity);
    }

    public void Update(T entity)
    {
        _dbSet.Update(entity);
    }
    public IQueryable<T> GetQueryable()
{
    return _dbSet.AsQueryable();
}

    public void Remove(T entity)
    {
        _dbSet.Remove(entity);
    }
}