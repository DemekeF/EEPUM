using EEPUM.Application.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.JobCodes.Command.CreateJobCode;

public record CreateJobCodeCommand(CreateJobCodeDto Dto) : IRequest<int>;
