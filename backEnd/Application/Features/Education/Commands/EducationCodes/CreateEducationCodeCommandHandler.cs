// CreateEducationCodeCommandHandler.cs

using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.Education.Commands.EducationCodes;


public class CreateEducationCodeCommandHandler 
    : IRequestHandler<CreateEducationCodeCommand, int>
{
    private readonly IUnitOfWork _unitOfWork;

    public CreateEducationCodeCommandHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<int> Handle(CreateEducationCodeCommand request, CancellationToken cancellationToken)
    {
        var repo = _unitOfWork.Repository<EducationCode>();

        var entity = new EducationCode
        {
            EducationType = request.EducationType,
            Code = request.Code,
            Achievement = request.Achievement
        };

        await repo.AddAsync(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return entity.Id;
    }
}