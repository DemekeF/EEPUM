using MediatR;

namespace EEPUM.Application.Features.Members.Commands.CreateMemberLeadershipService;

public class CreateMemberLeadershipServiceCommand : IRequest<Unit>
{
    public int MemberId { get; set; }
    public string TypeOfExperience { get; set; } = string.Empty;
    public string CompanyRegionCityWorda { get; set; } = string.Empty;
    public DateTime BeginningDate { get; set; }
    public DateTime? EndingDate { get; set; }
    public decimal? Salary { get; set; }
}