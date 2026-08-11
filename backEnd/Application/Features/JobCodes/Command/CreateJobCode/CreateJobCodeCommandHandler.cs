using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;
using EEPUM.Application.Features.JobCodes.Command.CreateJobCode;

namespace EEPUM.Application.Features.JobCodes.Command.CreateJobCode;


public class CreateJobCodeCommandHandler : IRequestHandler<CreateJobCodeCommand, int>
{
    private readonly IUnitOfWork _uow;

    public CreateJobCodeCommandHandler(IUnitOfWork uow) => _uow = uow;

    public async Task<int> Handle(CreateJobCodeCommand request, CancellationToken ct)
    {
        var entity = new JobCode
        {
            JobName = request.Dto.JobName,
            Code = request.Dto.Code
        };

        await _uow.Repository<JobCode>().AddAsync(entity);
        await _uow.SaveChangesAsync(ct);
        return entity.Id;
    }
}