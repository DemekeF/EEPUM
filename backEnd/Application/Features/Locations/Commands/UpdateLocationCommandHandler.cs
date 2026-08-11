using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.Locations.Commands;

public record UpdateLocationCommand(UpdateLocationDto Dto) : IRequest<bool>;

public class UpdateLocationCommandHandler : IRequestHandler<UpdateLocationCommand, bool>
{
    private readonly IUnitOfWork _uow;

    public UpdateLocationCommandHandler(IUnitOfWork uow) => _uow = uow;

    public async Task<bool> Handle(UpdateLocationCommand request, CancellationToken ct)
    {
        var repo = _uow.Repository<Location>();
        var entity = await repo.GetByIdAsync(request.Dto.Id);
        if (entity == null) return false;

        entity.LocationName = request.Dto.LocationName;
        entity.Code = request.Dto.Code;

        repo.Update(entity);
        await _uow.SaveChangesAsync(ct);
        return true;
    }
}
