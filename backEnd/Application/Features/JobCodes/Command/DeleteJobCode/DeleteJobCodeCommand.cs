using MediatR;

namespace EEPUM.Application.Features.JobCodes.Command.DeleteJobCode;

public record DeleteJobCodeCommand(int Id) : IRequest<bool>;


