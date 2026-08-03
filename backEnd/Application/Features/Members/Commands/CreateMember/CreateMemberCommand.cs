using EEPUM.Application.DTOs.Members;
using EEPUM.DTOs.Members;
using MediatR;

namespace EEPUM.Application.Features.Members.Commands.CreateMember;

public class CreateMemberCommand : CreateMemberDto, IRequest<CreateMemberResponse>
{
}