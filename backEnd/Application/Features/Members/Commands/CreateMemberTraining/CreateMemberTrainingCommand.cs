using MediatR;

namespace EEPUM.Application.Features.Members.Commands.CreateMemberTraining;

public class CreateMemberTrainingCommand : IRequest<Unit>
{
    public int MemberId { get; set; }
    public string TypeOfTraining { get; set; } = string.Empty;
    public string NameOfInstitution { get; set; } = string.Empty;
    public DateTime BeginningDate { get; set; }
    public DateTime EndingDate { get; set; }
}