using MediatR;
using EEPUM.DTOs.Members;


namespace EEPUM.Application.Features.Members.Queries.GetMembers;


public record GetMembersQuery 
    : IRequest<List<MemberDto>>;