using MediatR;


namespace EEPUM.Application.Features.Members.Commands.DeleteMember;


public record DeleteMemberCommand(int Id)
    : IRequest<Unit>;