using EEPUM.Application.Features.Education.Commands.EducationCodes;
using EEPUM.Application.Features.Education.Queries.EducationCodes;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace EEPUM.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EducationCodesController : ControllerBase
{
    private readonly IMediator _mediator;

    public EducationCodesController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var result = await _mediator.Send(new GetEducationCodesQuery(), cancellationToken);
        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreateEducationCodeCommand command,
        CancellationToken cancellationToken)
    {
        var id = await _mediator.Send(command, cancellationToken);
        return Ok(new { id });
    }
}