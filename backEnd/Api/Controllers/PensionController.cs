// using Microsoft.AspNetCore.Mvc;
// using YourProject.DTOs.Pensions;

// [ApiController]
// [Route("api/[controller]")]
// public class PensionController : ControllerBase
// {
//     private readonly IPensionService _service;
//     public PensionController(IPensionService service) => _service = service;
//     [HttpGet("member/{memberId:int}")]
//     public async Task<IActionResult> GetByMember(int memberId)
//     {
//         var result = await _service.GetByMemberIdAsync(memberId);
//         return result.Succeeded ? Ok(result.Value) : NotFound(result.Errors);
//     }
//     [HttpPost]
//     public async Task<IActionResult> Create([FromBody] MemberPensionDto dto)
//     {
//         var result = await _service.CreateAsync(dto);
//         return result.Succeeded ? Ok(result.Value) : BadRequest(result.Errors);
//     }
//     [HttpPut("{id:int}")]
//     public async Task<IActionResult> Update(int id, [FromBody] MemberPensionDto dto)
//     {
//         dto.Id = id;
//         var result = await _service.UpdateAsync(dto);
//         return result.Succeeded ? Ok(result.Value) : BadRequest(result.Errors);
//     }
//     [HttpPost("contributions")]
//     public async Task<IActionResult> AddContribution([FromBody] AddContributionDto dto)
//     {
//         var result = await _service.AddContributionAsync(dto);
//         return result.Succeeded ? Ok(result.Value) : BadRequest(result.Errors);
//     }
//     [HttpPost("{id:int}/retire")]
//     public async Task<IActionResult> Retire(int id, [FromBody] DateTime retirementDate)
//     {
//         var result = await _service.SetRetiredAsync(id, retirementDate);
//         return result.Succeeded ? Ok() : BadRequest(result.Errors);
//     }
// }
