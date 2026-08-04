using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using EEPUM.DTOs.Members;
using MediatR;


namespace EEPUM.Application.Features.Members.Queries.GetMembers;


public class GetMembersQueryHandler
    : IRequestHandler<GetMembersQuery,List<MemberDto>>
{

    private readonly IUnitOfWork _unitOfWork;


    public GetMembersQueryHandler(
        IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }



    public async Task<List<MemberDto>> Handle(
        GetMembersQuery request,
        CancellationToken cancellationToken)
    {

        var repository =
            _unitOfWork.Repository<Member>();


        var members =
            await repository.GetAllAsync();



        return members.Select(x => new MemberDto
        {

            Id=x.Id,

            MemberIdNumber=x.MemberIdNumber,

            FullName=x.FullName,

            MobilePhone=x.MobilePhone,

            Email=x.Email,
 
            PhotoUrl=x.PhotoUrl,
 
            Status=x.Status

        }).ToList();

    }

}