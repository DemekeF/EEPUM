

using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace EEPUM.Application.Features.Universities.Queries.GetUniversities;

public class GetUniversitiesQueryHandler 
    : IRequestHandler<GetUniversitiesQuery, List<UniversityDto>>
{
    private readonly IUnitOfWork _unitOfWork;

    public GetUniversitiesQueryHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<List<UniversityDto>> Handle(
        GetUniversitiesQuery request,
        CancellationToken cancellationToken)
    {
        var repo = _unitOfWork.Repository<University>();

        return await repo.GetQueryable()
            .Select(x => new UniversityDto
            {
                Id = x.Id,
                UniversityName = x.UniversityName,
                Code = x.Code
            })
            .ToListAsync(cancellationToken);
    }
}