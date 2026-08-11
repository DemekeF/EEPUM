using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using EEPUM.DTOs.Members;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace EEPUM.Application.Features.Members.Queries.GetMembers;

public class GetMembersQueryHandler
    : IRequestHandler<GetMembersQuery, List<MemberDto>>
{
    private readonly IUnitOfWork _unitOfWork;

    public GetMembersQueryHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<List<MemberDto>> Handle(
        GetMembersQuery request,
        CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<Member>();

        var members = await repository
            .GetQueryable()
            .Select(m => new MemberDto
            {
                Id = m.Id,
                MemberIdNumber = m.MemberIdNumber,
                FullName = m.FullName,
                MobilePhone = m.MobilePhone,
                Email = m.Email,
                PhotoUrl = m.PhotoUrl,
                Status = m.Status,

                // Location
                LocationId = m.LocationId,
                LocationName = m.Location != null ? m.Location.LocationName : null,
                LocationCode = m.Location != null ? m.Location.Code : null,

                // Job Code
                JobCodeId = m.JobCodeId,
                JobName = m.JobCode != null ? m.JobCode.JobName : null,
                JobCode = m.JobCode != null ? m.JobCode.Code : null
            })
            .ToListAsync(cancellationToken);

        return members;
    }
}