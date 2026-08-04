using EEPUM.Application.DTOs.Auth;
using MediatR;

namespace EEPUM.Application.Features.Auth.Commands.Register;

public class RegisterCommand : IRequest<AuthResponseDto?>
{
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}