using MediatR;

namespace EEPUM.Application.Features.Universities.Commands;

public class CreateUniversityCommand : IRequest<int>
{
    public string UniversityName { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
}
