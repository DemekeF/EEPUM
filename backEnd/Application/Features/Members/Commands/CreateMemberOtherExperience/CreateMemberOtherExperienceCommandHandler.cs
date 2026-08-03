using MediatR;
using EEPUM.Application.Interfaces;

namespace EEPUM.Application.Features.Members.Commands.CreateMemberOtherExperience;

public class CreateMemberOtherExperienceCommandHandler : IRequestHandler<CreateMemberOtherExperienceCommand, Unit>

{
    private readonly IUnitOfWork _unitOfWork;
    public CreateMemberOtherExperienceCommandHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }
    public async Task<Unit> Handle(CreateMemberOtherExperienceCommand request, CancellationToken cancellationToken)
    {
        var memberRepo = _unitOfWork.Repository<Domain.Entities.Member>();
        var memberExists = await memberRepo.AnyAsync(m => m.Id == request.MemberId);

        if (!memberExists)
            throw new Exception($"Member with Id {request.MemberId} not found.");

        var experience = new MemberOtherExperience
        {
            MemberId = request.MemberId,
            JobTitle = request.JobTitle,
            CompanyRegionCityWorda = request.CompanyRegionCityWorda,
            BeginningDate = request.BeginningDate,
            EndingDate = request.EndingDate,
            ServiceYearsExperience = request.ServiceYearsExperience
        };

        var repo = _unitOfWork.Repository<MemberOtherExperience>();
        await repo.AddAsync(experience);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Unit.Value;
    }
}