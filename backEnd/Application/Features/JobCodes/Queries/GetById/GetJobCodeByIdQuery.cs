using EEPUM.Application.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.JobCodes.Queries.GetById;

public record GetJobCodeByIdQuery(int Id) : IRequest<JobCodeDto?>;