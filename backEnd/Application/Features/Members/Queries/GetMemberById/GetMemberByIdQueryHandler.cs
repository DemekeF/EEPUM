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
    .Include(m => m.Education)
    .Include(m => m.Training)
    .Include(m => m.OtherExperience)
    .Include(m => m.LeadershipServices)
    .Include(m => m.Rewards)
    .FirstOrDefaultAsync(m => m.Id == request.Id, cancellationToken);

        if (member == null)
            return null;

        return new MemberDto
        {
            Id = member.Id,
            MemberIdNumber = member.MemberIdNumber,
            FullName = member.FullName,
            MobilePhone = member.MobilePhone,
            Email = member.Email,

            Education = member.Education.Select(e => new MemberEducationDto
            {
                Id = e.Id,
                EducationType = e.EducationType,
                Achievement = e.Achievement,
                SchoolCollegeUniversity = e.SchoolCollegeUniversity,
                Date = e.Date,
                Remark = e.Remark
            }).ToList(),

            Training = member.Training.Select(t => new MemberTrainingDto
            {
                Id = t.Id,
                TypeOfTraining = t.TypeOfTraining,
                NameOfInstitution = t.NameOfInstitution,
                BeginningDate = t.BeginningDate,
                EndingDate = t.EndingDate
            }).ToList(),

            OtherExperience = member.OtherExperience.Select(o => new MemberOtherExperienceDto
            {
                Id = o.Id,
                JobTitle = o.JobTitle,
                CompanyRegionCityWorda = o.CompanyRegionCityWorda,
                BeginningDate = o.BeginningDate,
                EndingDate = o.EndingDate,
                ServiceYearsExperience = o.ServiceYearsExperience
            }).ToList(),

            LeadershipServices = member.LeadershipServices.Select(l => new MemberLeadershipServiceDto
            {
                Id = l.Id,
                TypeOfExperience = l.TypeOfExperience,
                CompanyRegionCityWorda = l.CompanyRegionCityWorda,
                BeginningDate = l.BeginningDate,
                EndingDate = l.EndingDate,
                Salary = l.Salary
            }).ToList(),

            Rewards = member.Rewards.Select(r => new MemberRewardDto
            {
                Id = r.Id,
                TypeOfReward = r.TypeOfReward,
                RewardBy = r.RewardBy,
                DateOfReward = r.DateOfReward,
                ReasonForReward = r.ReasonForReward
            }).ToList()
        };
    }
}