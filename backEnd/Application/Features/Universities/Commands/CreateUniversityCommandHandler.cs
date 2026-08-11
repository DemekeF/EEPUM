using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.Universities.Commands;



public class CreateUniversityCommandHandler 
    : IRequestHandler<CreateUniversityCommand, int>
{
    private readonly IUnitOfWork _unitOfWork;

    public CreateUniversityCommandHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<int> Handle(
        CreateUniversityCommand request,
        CancellationToken cancellationToken)
    {
        var repo = _unitOfWork.Repository<University>();

        var entity = new University
        {
            UniversityName = request.UniversityName,
            Code = request.Code
        };

        await repo.AddAsync(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return entity.Id;
    }
}
