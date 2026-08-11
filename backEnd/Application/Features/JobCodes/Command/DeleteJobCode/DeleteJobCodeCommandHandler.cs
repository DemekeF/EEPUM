using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.JobCodes.Command.DeleteJobCode;

public class DeleteJobCodeCommandHandler : IRequestHandler<DeleteJobCodeCommand, bool>
{
    private readonly IUnitOfWork _uow;

    public DeleteJobCodeCommandHandler(IUnitOfWork uow) => _uow = uow;

    public async Task<bool> Handle(DeleteJobCodeCommand request, CancellationToken ct)
    {
        var repo = _uow.Repository<JobCode>();
        var entity = await repo.GetByIdAsync(request.Id);
        if (entity == null) return false;

        repo.Remove(entity);
        await _uow.SaveChangesAsync(ct);
        return true;
    }
}