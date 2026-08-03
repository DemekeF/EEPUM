using EEPUM.Application.Interfaces;
using MediatR;

namespace EEPUM.Application.Features.Members.Commands.CreateMemberReward;

public class CreateMemberRewardCommandHandler : IRequestHandler<CreateMemberRewardCommand, Unit>
{
    private readonly IUnitOfWork _unitOfWork;
    public CreateMemberRewardCommandHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }
    public async Task<Unit> Handle(CreateMemberRewardCommand request, CancellationToken cancellationToken)
    {
        var memberRepo = _unitOfWork.Repository<Domain.Entities.Member>();
        var memberExists = await memberRepo.AnyAsync(m => m.Id == request.MemberId);

        if (!memberExists)
            throw new Exception($"Member with Id {request.MemberId} not found.");

       var reward = new MemberReward
        {
            MemberId = request.MemberId,
            TypeOfReward = request.TypeOfReward,
            RewardBy = request.RewardBy,
            DateOfReward = request.DateOfReward,
            ReasonForReward = request.ReasonForReward
        };

        var repo = _unitOfWork.Repository<MemberReward>();
        await repo.AddAsync(reward);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Unit.Value;
    }
}