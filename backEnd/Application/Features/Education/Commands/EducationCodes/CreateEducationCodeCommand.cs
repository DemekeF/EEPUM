// CreateEducationCodeCommand.cs
using MediatR;

namespace EEPUM.Application.Features.Education.Commands.EducationCodes;

public class CreateEducationCodeCommand : IRequest<int>
{
    public string EducationType { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public string Achievement { get; set; } = string.Empty;
}