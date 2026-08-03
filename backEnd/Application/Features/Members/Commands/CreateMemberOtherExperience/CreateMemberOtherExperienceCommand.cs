using MediatR;

namespace EEPUM.Application.Features.Members.Commands.CreateMemberOtherExperience;

public class CreateMemberOtherExperienceCommand:IRequest<Unit>
{
    public int MemberId { get; set; }
    public string JobTitle { get; set; } = string.Empty;
    public string CompanyRegionCityWorda { get; set; } = string.Empty;
    public DateTime BeginningDate { get; set; }
    public DateTime? EndingDate { get; set; }
    public string? ServiceYearsExperience { get; set; }
    
}
