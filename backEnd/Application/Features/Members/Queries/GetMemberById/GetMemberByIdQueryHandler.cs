using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using EEPUM.DTOs.Members;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace EEPUM.Application.Features.Members.Queries.GetMemberById;

public class GetMemberByIdQueryHandler
    : IRequestHandler<GetMemberByIdQuery, MemberDto?>
{
    private readonly IUnitOfWork _unitOfWork;

    public GetMemberByIdQueryHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<MemberDto?> Handle(
        GetMemberByIdQuery request,
        CancellationToken cancellationToken)
    {
        var repository = _unitOfWork.Repository<Member>();

        var member = await repository
            .GetQueryable()
            .Where(m => m.Id == request.Id)
            .Select(m => new MemberDto
            {
                // ===== Personal Info =====
                Id = m.Id,
                MemberIdNumber = m.MemberIdNumber,
                FullName = m.FullName,
                Sex = m.Sex,
                GFatherName = m.GFatherName,
                BirthDate = m.BirthDate,
                StartingDate = m.StartingDate,
                Email = m.Email,
                MobilePhone = m.MobilePhone,
                PhotoUrl = m.PhotoUrl,
                Status = m.Status,

                // ===== Location =====
                LocationId = m.LocationId,
                LocationName = m.Location != null ? m.Location.LocationName : null,
                LocationCode = m.Location != null ? m.Location.Code : null,

                // ===== Job Code =====
                JobCodeId = m.JobCodeId,
                JobName = m.JobCode != null ? m.JobCode.JobName : null,
                JobCode = m.JobCode != null ? m.JobCode.Code : null,

                // ===== Education =====
                Education = m.Education.Select(e => new MemberEducationDto
                {
                    Id = e.Id,
                    MemberId = e.MemberId,
                    EducationCodeId = e.EducationCodeId,
                    EducationType = e.EducationCode != null ? e.EducationCode.EducationType : null,
                    Code = e.EducationCode != null ? e.EducationCode.Code : null,
                    Achievement = e.EducationCode != null ? e.EducationCode.Achievement : null,
                    UniversityId = e.UniversityId,
                    UniversityName = e.University != null ? e.University.UniversityName : null,
                    UniversityCode = e.University != null ? e.University.Code : null,
                    Date = e.Date,
                    Remark = e.Remark
                }).ToList(),

                // ===== Training =====
                Training = m.Training.Select(t => new MemberTrainingDto
                {
                    Id = t.Id,
                    TypeOfTraining = t.TypeOfTraining,
                    NameOfInstitution = t.NameOfInstitution,
                    BeginningDate = t.BeginningDate,
                    EndingDate = t.EndingDate
                }).ToList(),

                // ===== Other Experience =====
                OtherExperience = m.OtherExperience.Select(o => new MemberOtherExperienceDto
                {
                    Id = o.Id,
                    JobTitle = o.JobTitle,
                    CompanyRegionCityWorda = o.CompanyRegionCityWorda,
                    BeginningDate = o.BeginningDate,
                    EndingDate = o.EndingDate,
                    ServiceYearsExperience = o.ServiceYearsExperience
                }).ToList(),

                // ===== Leadership =====
                LeadershipServices = m.LeadershipServices.Select(l => new MemberLeadershipServiceDto
                {
                    Id = l.Id,
                    TypeOfExperience = l.TypeOfExperience,
                    CompanyRegionCityWorda = l.CompanyRegionCityWorda,
                    BeginningDate = l.BeginningDate,
                    EndingDate = l.EndingDate,
                    Salary = l.Salary
                }).ToList(),

                // ===== Rewards =====
                Rewards = m.Rewards.Select(r => new MemberRewardDto
                {
                    Id = r.Id,
                    TypeOfReward = r.TypeOfReward,
                    RewardBy = r.RewardBy,
                    DateOfReward = r.DateOfReward,
                    ReasonForReward = r.ReasonForReward
                }).ToList()
            })
            .FirstOrDefaultAsync(cancellationToken);

        return member;
    }
}