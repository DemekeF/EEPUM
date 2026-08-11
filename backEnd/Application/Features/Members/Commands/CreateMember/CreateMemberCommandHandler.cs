using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;

namespace EEPUM.Application.Features.Members.Commands.CreateMember;

public class CreateMemberCommandHandler 
    : IRequestHandler<CreateMemberCommand, CreateMemberResponse>
{
    private readonly IUnitOfWork _unitOfWork;

    public CreateMemberCommandHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<CreateMemberResponse> Handle(
        CreateMemberCommand request,
        CancellationToken cancellationToken)
    {
        var memberRepository = _unitOfWork.Repository<Member>();

        var member = new Member
        {
            MemberIdNumber = request.MemberIdNumber,
            FullName = request.FullName,
            Sex = request.Sex,
            GFatherName = request.GFatherName,
            BirthDate = request.BirthDate,
            StartingDate = request.StartingDate,
            Email = request.Email,
            MobilePhone = request.MobilePhone,
            PhotoUrl = request.PhotoUrl,
            LocationId = request.LocationId,
            JobCodeId = request.JobCodeId
        };

        await memberRepository.AddAsync(member);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return new CreateMemberResponse
        {
            Id = member.Id,
            MemberIdNumber = member.MemberIdNumber,
            FullName = member.FullName
        };
    }
}