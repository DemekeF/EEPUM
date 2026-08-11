using EEPUM.Application.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.JobCodes.Command.UpdateJobCode;

public record UpdateJobCodeCommand(UpdateJobCodeDto Dto) : IRequest<bool>;
