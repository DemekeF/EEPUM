using EEPUM.Application.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.JobCodes.Queries.GetAllJobCodes;


public record GetAllJobCodesQuery() : IRequest<List<JobCodeDto>>;

