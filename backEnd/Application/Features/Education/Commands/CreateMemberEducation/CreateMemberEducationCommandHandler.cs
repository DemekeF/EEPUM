// CreateMemberEducationCommandHandler.cs
using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;
namespace EEPUM.Application.Features.Education.Commands.CreateMemberEducation;

public class CreateMemberEducationCommandHandler 
    : IRequestHandler<CreateMemberEducationCommand, Unit>
{
    private readonly IUnitOfWork _unitOfWork;

    public CreateMemberEducationCommandHandler(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<Unit> Handle(
        CreateMemberEducationCommand request,
        CancellationToken cancellationToken)
    {
        var repo = _unitOfWork.Repository<MemberEducation>();

        var entity = new MemberEducation
        {
            MemberId = request.MemberId,
            EducationCodeId = request.EducationCodeId,
            UniversityId = request.UniversityId,
            Date = request.Date,
            Remark = request.Remark
        };

        await repo.AddAsync(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Unit.Value;
    }
}