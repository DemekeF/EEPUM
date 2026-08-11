using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.Locations.Commands;

// Features/Locations/Commands/CreateLocation/CreateLocationCommand.cs
public record CreateLocationCommand(CreateLocationDto Dto) : IRequest<int>;

public class CreateLocationCommandHandler : IRequestHandler<CreateLocationCommand, int>
{
    private readonly IUnitOfWork _uow;

    public CreateLocationCommandHandler(IUnitOfWork uow) => _uow = uow;

    public async Task<int> Handle(CreateLocationCommand request, CancellationToken ct)
    {
        var entity = new Location
        {
            LocationName = request.Dto.LocationName,
            Code = request.Dto.Code
        };

        await _uow.Repository<Location>().AddAsync(entity);
        await _uow.SaveChangesAsync(ct);
        return entity.Id;
    }
}