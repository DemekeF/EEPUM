// CreateMemberEducationCommand.cs
using MediatR;

namespace EEPUM.Application.Features.Education.Commands.CreateMemberEducation;

public class CreateMemberEducationCommand : IRequest<Unit>
{
    public int MemberId { get; set; }
    public int EducationCodeId { get; set; }
    public int UniversityId { get; set; }
    public DateTime Date { get; set; }
    public string? Remark { get; set; }
}