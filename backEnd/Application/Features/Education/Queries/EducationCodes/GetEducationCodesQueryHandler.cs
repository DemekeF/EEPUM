using EEPUM.Application.DTOs.Members;
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;
using Microsoft.EntityFrameworkCore;
namespace EEPUM.Application.Features.Education.Queries.EducationCodes;
public class GetEducationCodesQueryHandler 
    : IRequestHandler<GetEducationCodesQuery, List<EducationCodeDto>>
{
    private readonly IUnitOfWork _unitOfWork;

    public GetEducationCodesQueryHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<List<EducationCodeDto>> Handle(
        GetEducationCodesQuery request,
        CancellationToken cancellationToken)
    {
        var repo = _unitOfWork.Repository<EducationCode>();

        return await repo.GetQueryable()
            .Select(x => new EducationCodeDto
            {
                Id = x.Id,
                EducationType = x.EducationType,
                Code = x.Code,
                Achievement = x.Achievement
            })
            .ToListAsync<EducationCodeDto>(cancellationToken);
    }
}