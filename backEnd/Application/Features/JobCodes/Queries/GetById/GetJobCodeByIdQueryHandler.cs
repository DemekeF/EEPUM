using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;
namespace EEPUM.Application.Features.JobCodes.Queries.GetById;


public class GetJobCodeByIdQueryHandler : IRequestHandler<GetJobCodeByIdQuery, JobCodeDto?>
{
    private readonly IUnitOfWork _uow;

    public GetJobCodeByIdQueryHandler(IUnitOfWork uow) => _uow = uow;

    public Task<JobCodeDto?> Handle(GetJobCodeByIdQuery request, CancellationToken ct)
    {
        return _uow.Repository<JobCode>()
            .GetQueryable()
            .Where(j => j.Id == request.Id)
            .Select(j => new JobCodeDto
            {
                Id = j.Id,
                JobName = j.JobName,
                Code = j.Code
            })
            .FirstOrDefaultAsync(ct);
    }
}