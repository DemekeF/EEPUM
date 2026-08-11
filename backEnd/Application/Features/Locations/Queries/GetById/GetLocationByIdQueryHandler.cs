using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace EEPUM.Application.Features.Locations.Queries.GetById;

public class GetLocationByIdQueryHandler : IRequestHandler<GetLocationByIdQuery, LocationDto?>
{
    private readonly IUnitOfWork _uow;

    public GetLocationByIdQueryHandler(IUnitOfWork uow) => _uow = uow;

    public async Task<LocationDto?> Handle(GetLocationByIdQuery request, CancellationToken ct)
    {
        return await _uow.Repository<Location>()
            .GetQueryable()
            .Where(l => l.Id == request.Id)
            .Select(l => new LocationDto
            {
                Id = l.Id,
                LocationName = l.LocationName,
                Code = l.Code
            })
            .FirstOrDefaultAsync(ct);
    }
}
