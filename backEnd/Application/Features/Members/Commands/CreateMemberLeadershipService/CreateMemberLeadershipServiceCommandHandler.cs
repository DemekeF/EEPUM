using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.Members.Commands.CreateMemberLeadershipService;

public class CreateMemberLeadershipServiceCommandHandler
    : IRequestHandler<CreateMemberLeadershipServiceCommand, Unit>
{
    private readonly IUnitOfWork _unitOfWork;

    public CreateMemberLeadershipServiceCommandHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<Unit> Handle(
        CreateMemberLeadershipServiceCommand request,
        CancellationToken cancellationToken)
    {
        var memberRepo = _unitOfWork.Repository<Member>();
        var memberExists = await memberRepo.AnyAsync(m => m.Id == request.MemberId);

        if (!memberExists)
            throw new Exception($"Member with Id {request.MemberId} not found.");

        var leadership = new MemberLeadershipService
        {
            MemberId = request.MemberId,
            TypeOfExperience = request.TypeOfExperience,
            CompanyRegionCityWorda = request.CompanyRegionCityWorda,
            BeginningDate = request.BeginningDate,
            EndingDate = request.EndingDate,
            Salary = request.Salary
        };

        var leadershipRepo = _unitOfWork.Repository<MemberLeadershipService>();
        await leadershipRepo.AddAsync(leadership);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Unit.Value;
    }
}