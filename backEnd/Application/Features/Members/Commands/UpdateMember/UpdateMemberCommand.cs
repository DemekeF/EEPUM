using MediatR;

namespace EEPUM.Application.Features.Members.Commands.UpdateMember;


public record UpdateMemberCommand : IRequest<Unit>
{
    public int Id { get; set; }

    public required string MemberIdNumber { get; set; }

    public required string FullName { get; set; }

    public Sex Sex { get; set; }

    public required string GFatherName { get; set; }

    public DateTime BirthDate { get; set; }

    public DateTime StartingDate { get; set; }

    public string? Email { get; set; }

    public required string MobilePhone { get; set; }

    public string? PhotoUrl { get; set; }
}