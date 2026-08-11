using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.Locations.Commands;

public record DeleteLocationCommand(int Id) : IRequest<bool>;

public class DeleteLocationCommandHandler : IRequestHandler<DeleteLocationCommand, bool>
{
    private readonly IUnitOfWork _uow;

    public DeleteLocationCommandHandler(IUnitOfWork uow) => _uow = uow;

    public async Task<bool> Handle(DeleteLocationCommand request, CancellationToken ct)
    {
        var repo = _uow.Repository<Location>();
        var entity = await repo.GetByIdAsync(request.Id);
        if (entity == null) return false;

        repo.Remove(entity);
        await _uow.SaveChangesAsync(ct);
        return true;
    }
}
