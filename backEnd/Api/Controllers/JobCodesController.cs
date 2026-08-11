using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Features.JobCodes.Command.CreateJobCode;
using EEPUM.Application.Features.JobCodes.Command.DeleteJobCode;
using EEPUM.Application.Features.JobCodes.Command.UpdateJobCode;
using EEPUM.Application.Features.JobCodes.Queries.GetAllJobCodes;
using EEPUM.Application.Features.JobCodes.Queries.GetById;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace EEPUM.Api.Controllers;

[ApiController]
[Route("api/jobcodes")]
public class JobCodesController : ControllerBase
{
    private readonly IMediator _mediator;

    public JobCodesController(IMediator mediator) => _mediator = mediator;

    [HttpGet]
    public async Task<ActionResult<List<JobCodeDto>>> GetAll()
        => Ok(await _mediator.Send(new GetAllJobCodesQuery()));

    [HttpGet("{id}")]
    public async Task<ActionResult<JobCodeDto>> GetById(int id)
    {
        var result = await _mediator.Send(new GetJobCodeByIdQuery(id));
        return result is null ? NotFound() : Ok(result);
    }

    [HttpPost]
    public async Task<ActionResult<int>> Create([FromBody] CreateJobCodeDto dto)
    {
        var id = await _mediator.Send(new CreateJobCodeCommand(dto));
        return CreatedAtAction(nameof(GetById), new { id }, id);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateJobCodeDto dto)
    {
        if (id != dto.Id) return BadRequest();
        var success = await _mediator.Send(new UpdateJobCodeCommand(dto));
        return success ? NoContent() : NotFound();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var success = await _mediator.Send(new DeleteJobCodeCommand(id));
        return success ? NoContent() : NotFound();
    }
}
