using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace EEPUM.Application.Features.JobCodes.Queries.GetAllJobCodes;

public class GetAllJobCodesQueryHandler : IRequestHandler<GetAllJobCodesQuery, List<JobCodeDto>>
{
    private readonly IUnitOfWork _uow;

    public GetAllJobCodesQueryHandler(IUnitOfWork uow) => _uow = uow;

    public async Task<List<JobCodeDto>> Handle(GetAllJobCodesQuery request, CancellationToken ct)
    {
        return await _uow.Repository<JobCode>()
            .GetQueryable()
            .Select(j => new JobCodeDto
            {
                Id = j.Id,
                JobName = j.JobName,
                Code = j.Code
            })
            .ToListAsync(ct);
    }
}
