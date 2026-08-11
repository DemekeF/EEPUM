// GetUniversitiesQuery.cs
using EEPUM.Application.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.Universities.Queries.GetUniversities;

public record GetUniversitiesQuery : IRequest<List<UniversityDto>>;