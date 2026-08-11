using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Features.Locations.Commands;
using EEPUM.Application.Features.Locations.Queries.GetAllLocation;
using EEPUM.Application.Features.Locations.Queries.GetById;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace EEPUM.Api.Controllers;

[ApiController]
[Route("api/locations")]
public class LocationsController : ControllerBase
{
    private readonly IMediator _mediator;

    public LocationsController(IMediator mediator) => _mediator = mediator;

    [HttpGet]
    public async Task<ActionResult<List<LocationDto>>> GetAll()
        => Ok(await _mediator.Send(new GetAllLocationsQuery()));

    [HttpGet("{id}")]
    public async Task<ActionResult<LocationDto>> GetById(int id)
    {
        var result = await _mediator.Send(new GetLocationByIdQuery(id));
        return result is null ? NotFound() : Ok(result);
    }

    [HttpPost]
    public async Task<ActionResult<int>> Create([FromBody] CreateLocationDto dto)
    {
        var id = await _mediator.Send(new CreateLocationCommand(dto));
        return CreatedAtAction(nameof(GetById), new { id }, id);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateLocationDto dto)
    {
        if (id != dto.Id) return BadRequest();
        var success = await _mediator.Send(new UpdateLocationCommand(dto));
        return success ? NoContent() : NotFound();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var success = await _mediator.Send(new DeleteLocationCommand(id));
        return success ? NoContent() : NotFound();
    }
}