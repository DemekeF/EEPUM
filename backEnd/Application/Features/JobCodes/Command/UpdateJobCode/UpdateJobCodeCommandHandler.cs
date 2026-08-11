using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.JobCodes.Command.UpdateJobCode;


public class UpdateJobCodeCommandHandler : IRequestHandler<UpdateJobCodeCommand, bool>
{
    private readonly IUnitOfWork _uow;

    public UpdateJobCodeCommandHandler(IUnitOfWork uow) => _uow = uow;

    public async Task<bool> Handle(UpdateJobCodeCommand request, CancellationToken ct)
    {
        var repo = _uow.Repository<JobCode>();
        var entity = await repo.GetByIdAsync(request.Dto.Id);
        if (entity == null) return false;

        entity.JobName = request.Dto.JobName;
        entity.Code = request.Dto.Code;

        repo.Update(entity);
        await _uow.SaveChangesAsync(ct);
        return true;
    }
}
