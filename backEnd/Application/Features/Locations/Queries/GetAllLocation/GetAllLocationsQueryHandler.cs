using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace EEPUM.Application.Features.Locations.Queries.GetAllLocation;

public class GetAllLocationsQueryHandler : IRequestHandler<GetAllLocationsQuery, List<LocationDto>>
{
    private readonly IUnitOfWork _uow;

    public GetAllLocationsQueryHandler(IUnitOfWork uow) => _uow = uow;

    public async Task<List<LocationDto>> Handle(GetAllLocationsQuery request, CancellationToken ct)
    {
        return await _uow.Repository<Location>()
            .GetQueryable()
            .Select(l => new LocationDto
            {
                Id = l.Id,
                LocationName = l.LocationName,
                Code = l.Code
            })
            .ToListAsync(ct);
    }
}
