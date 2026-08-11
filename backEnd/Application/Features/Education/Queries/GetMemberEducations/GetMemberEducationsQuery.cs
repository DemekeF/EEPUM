namespace EEPUM.Application.Features.Education.Queries.GetMemberEducations;

using EEPUM.DTOs.Members;

// GetMemberEducationsQuery.cs
using MediatR;


public record GetMemberEducationsQuery(int MemberId) 
    : IRequest<List<MemberEducationDto>>;