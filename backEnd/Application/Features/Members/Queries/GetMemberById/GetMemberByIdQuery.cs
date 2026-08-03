using EEPUM.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.Members.Queries.GetMemberById;

public record GetMemberByIdQuery(int Id) : IRequest<MemberDto?>;