using EEPUM.Application.Features.Members.Commands.CreateMember;
using EEPUM.Application.Features.Members.Commands.CreateMemberTraining;
using EEPUM.Application.Features.Members.Commands.CreateMemberOtherExperience;
using EEPUM.Application.Features.Members.Commands.CreateMemberLeadershipService;
using EEPUM.Application.Features.Members.Commands.CreateMemberReward;
using EEPUM.Application.Features.Members.Commands.UpdateMember;
using EEPUM.Application.Features.Members.Commands.DeleteMember;
using EEPUM.Application.Features.Members.Queries.GetMembers;
using EEPUM.Application.Features.Members.Queries.GetMemberById;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using EEPUM.Application.Features.Education.Commands.CreateMemberEducation;
using EEPUM.Application.Features.Education.Queries.GetMemberEducations;

namespace EEPUM.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MembersController : ControllerBase
{
    private readonly IMediator _mediator;

    public MembersController(IMediator mediator)
    {
        _mediator = mediator;
    }

    // ==================== MEMBER ====================

    [HttpPost]
    public async Task<IActionResult> CreateMember(
        [FromBody] CreateMemberCommand command,
        CancellationToken cancellationToken)
    {
        var result = await _mediator.Send(command, cancellationToken);
        return Ok(result);
    }

    [HttpGet]
    public async Task<IActionResult> GetMembers(CancellationToken cancellationToken)
    {
        var result = await _mediator.Send(new GetMembersQuery(), cancellationToken);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetMemberById(
        int id,
        CancellationToken cancellationToken)
    {
        var result = await _mediator.Send(new GetMemberByIdQuery(id), cancellationToken);

        if (result == null)
            return NotFound();

        return Ok(result);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateMember(
        int id,
        [FromBody] UpdateMemberCommand command,
        CancellationToken cancellationToken)
    {
        if (id != command.Id)
            return BadRequest("Id mismatch.");

        await _mediator.Send(command, cancellationToken);
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteMember(
        int id,
        CancellationToken cancellationToken)
    {
        await _mediator.Send(new DeleteMemberCommand(id), cancellationToken);
        return NoContent();
    }

    // ==================== EDUCATION ====================

    [HttpGet("{memberId:int}/educations")]
    public async Task<IActionResult> GetMemberEducations(
        int memberId,
        CancellationToken cancellationToken)
    {
        var result = await _mediator.Send(
            new GetMemberEducationsQuery(memberId),
            cancellationToken);

        return Ok(result);
    }

    [HttpPost("{memberId:int}/educations")]
    public async Task<IActionResult> CreateMemberEducation(
        int memberId,
        [FromBody] CreateMemberEducationCommand command,
        CancellationToken cancellationToken)
    {
        command.MemberId = memberId;
        await _mediator.Send(command, cancellationToken);
        return NoContent();
    }

    // ==================== TRAINING ====================

    [HttpPost("{memberId:int}/trainings")]
    public async Task<IActionResult> CreateMemberTraining(
        int memberId,
        [FromBody] CreateMemberTrainingCommand command,
        CancellationToken cancellationToken)
    {
        command.MemberId = memberId;
        await _mediator.Send(command, cancellationToken);
        return NoContent();
    }

    // ==================== OTHER EXPERIENCE ====================

    [HttpPost("{memberId:int}/other-experiences")]
    public async Task<IActionResult> CreateMemberOtherExperience(
        int memberId,
        [FromBody] CreateMemberOtherExperienceCommand command,
        CancellationToken cancellationToken)
    {
        command.MemberId = memberId;
        await _mediator.Send(command, cancellationToken);
        return NoContent();
    }

    // ==================== LEADERSHIP ====================

    [HttpPost("{memberId:int}/leadership-services")]
    public async Task<IActionResult> CreateMemberLeadershipService(
        int memberId,
        [FromBody] CreateMemberLeadershipServiceCommand command,
        CancellationToken cancellationToken)
    {
        command.MemberId = memberId;
        await _mediator.Send(command, cancellationToken);
        return NoContent();
    }

    // ==================== REWARD ====================

    [HttpPost("{memberId:int}/rewards")]
    public async Task<IActionResult> CreateMemberReward(
        int memberId,
        [FromBody] CreateMemberRewardCommand command,
        CancellationToken cancellationToken)
    {
        command.MemberId = memberId;
        await _mediator.Send(command, cancellationToken);
        return NoContent();
    }
}