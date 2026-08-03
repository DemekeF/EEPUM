using EEPUM.Application.Interfaces;
using EEPUM.Domain.Entities;
using MediatR;


namespace EEPUM.Application.Features.Members.Commands.DeleteMember;


public class DeleteMemberCommandHandler
    : IRequestHandler<DeleteMemberCommand, Unit>
{

    private readonly IUnitOfWork _unitOfWork;


    public DeleteMemberCommandHandler(
        IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }




    public async Task<Unit> Handle(
        DeleteMemberCommand request,
        CancellationToken cancellationToken)
    {

        var repository =
            _unitOfWork.Repository<Member>();


        var member =
            await repository.GetByIdAsync(request.Id);



        if(member == null)
            throw new Exception("Member not found");



        repository.Remove(member);



        await _unitOfWork.SaveChangesAsync(
            cancellationToken);



        return Unit.Value;

    }

}