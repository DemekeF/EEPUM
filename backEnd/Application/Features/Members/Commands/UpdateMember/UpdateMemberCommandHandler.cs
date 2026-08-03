using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;


namespace EEPUM.Application.Features.Members.Commands.UpdateMember;


public class UpdateMemberCommandHandler 
    : IRequestHandler<UpdateMemberCommand, Unit>
{

    private readonly IUnitOfWork _unitOfWork;


    public UpdateMemberCommandHandler(
        IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }



    public async Task<Unit> Handle(
        UpdateMemberCommand request,
        CancellationToken cancellationToken)
    {

        var repository =
            _unitOfWork.Repository<Member>();


        var member = await repository.GetByIdAsync(
            request.Id);



        if(member == null)
            throw new Exception("Member not found");



        member.MemberIdNumber = request.MemberIdNumber;
        member.FullName = request.FullName;
        member.Sex = request.Sex;
        member.GFatherName = request.GFatherName;
        member.BirthDate = request.BirthDate;
        member.StartingDate = request.StartingDate;
        member.Email = request.Email;
        member.MobilePhone = request.MobilePhone;
        member.PhotoUrl = request.PhotoUrl;



        repository.Update(member);



        await _unitOfWork.SaveChangesAsync(
            cancellationToken);



        return Unit.Value;

    }
}