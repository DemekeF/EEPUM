using EEPUM.Application.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.Locations.Queries.GetById;

public record GetLocationByIdQuery(int Id) : IRequest<LocationDto?>;
