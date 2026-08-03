using MediatR;

namespace EEPUM.Application.Features.Members.Commands.CreateMemberReward;

public class CreateMemberRewardCommand : IRequest<Unit>
{
    public int MemberId { get; set; }
    public string TypeOfReward { get; set; } = string.Empty;
    public string RewardBy { get; set; } = string.Empty;
    public DateTime DateOfReward { get; set; }
    public string? ReasonForReward { get; set; }
    
}
