using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.Members.Commands.CreateMemberTraining;

public class CreateMemberTrainingCommandHandler
    : IRequestHandler<CreateMemberTrainingCommand, Unit>
{
    private readonly IUnitOfWork _unitOfWork;

    public CreateMemberTrainingCommandHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<Unit> Handle(
        CreateMemberTrainingCommand request,
        CancellationToken cancellationToken)
    {
        var memberRepo = _unitOfWork.Repository<Member>();
        var memberExists = await memberRepo.AnyAsync(m => m.Id == request.MemberId);

        if (!memberExists)
            throw new Exception($"Member with Id {request.MemberId} not found.");

        var training = new MemberTraining
        {
            MemberId = request.MemberId,
            TypeOfTraining = request.TypeOfTraining,
            NameOfInstitution = request.NameOfInstitution,
            BeginningDate = request.BeginningDate,
            EndingDate = request.EndingDate
        };

        var trainingRepo = _unitOfWork.Repository<MemberTraining>();
        await trainingRepo.AddAsync(training);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Unit.Value;
    }
}