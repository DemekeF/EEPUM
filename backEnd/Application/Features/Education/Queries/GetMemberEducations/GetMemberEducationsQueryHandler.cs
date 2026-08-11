using EEPUM.Application.Interfaces;
using Microsoft.EntityFrameworkCore;
using EEPUM.Domain.Entities;
using EEPUM.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.Education.Queries.GetMemberEducations;



public class GetMemberEducationsQueryHandler 
    : IRequestHandler<GetMemberEducationsQuery, List<MemberEducationDto>>
{
    private readonly IUnitOfWork _unitOfWork;

    public GetMemberEducationsQueryHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<List<MemberEducationDto>> Handle(
        GetMemberEducationsQuery request,
        CancellationToken cancellationToken)
    {
        var repo = _unitOfWork.Repository<MemberEducation>();

        return await repo.GetQueryable()
            .Where(x => x.MemberId == request.MemberId)
            .Select(x => new MemberEducationDto
            {
                Id = x.Id,
                MemberId = x.MemberId,
                EducationCodeId = x.EducationCodeId,
                EducationType = x.EducationCode.EducationType,
                Code = x.EducationCode.Code,
                Achievement = x.EducationCode.Achievement,

                UniversityId = x.UniversityId,
                UniversityName = x.University.UniversityName,
                UniversityCode = x.University.Code,

                Date = x.Date,
                Remark = x.Remark
            })
            .ToListAsync(cancellationToken);
    }
}