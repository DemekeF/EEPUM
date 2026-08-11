using EEPUM.Application.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.Education.Queries.EducationCodes;
public record GetEducationCodesQuery : IRequest<List<EducationCodeDto>>;