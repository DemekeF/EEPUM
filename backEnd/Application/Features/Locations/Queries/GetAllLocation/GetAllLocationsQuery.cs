using EEPUM.Application.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.Locations.Queries.GetAllLocation;

public record GetAllLocationsQuery() : IRequest<List<LocationDto>>;
