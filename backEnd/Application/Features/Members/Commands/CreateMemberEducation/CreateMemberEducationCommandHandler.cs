// using EEPUM.Application.Interfaces;
// using EEPUM.Domain.Entities;
// using MediatR;

// namespace EEPUM.Application.Features.Members.Commands.CreateMemberEducation;



// public class CreateMemberEducationCommandHandler 
//     : IRequestHandler<CreateMemberEducationCommand, Unit>
// {
//     private readonly IUnitOfWork _unitOfWork;

//     public CreateMemberEducationCommandHandler(IUnitOfWork unitOfWork)
//     {
//         _unitOfWork = unitOfWork;
//     }

//     public async Task<Unit> Handle(
//         CreateMemberEducationCommand request,
//         CancellationToken cancellationToken)
//     {
//         // 1. Check if Member exists
//         var memberRepo = _unitOfWork.Repository<Member>();
//         var memberExists = await memberRepo.AnyAsync(m => m.Id == request.MemberId);

//         if (!memberExists)
//             throw new Exception($"Member with Id {request.MemberId} not found.");

//         // 2. Create the education record
//         var education = new MemberEducation
//         {
//             MemberId = request.MemberId,
//             // EducationType = request.EducationType,
//             // Achievement = request.Achievement,
//             // SchoolCollegeUniversity = request.SchoolCollegeUniversity,
//             Date = request.Date,
//             Remark = request.Remark
//         };

//         // 3. Save using Generic Repository
//         var educationRepo = _unitOfWork.Repository<MemberEducation>();
//         await educationRepo.AddAsync(education);
//         await _unitOfWork.SaveChangesAsync(cancellationToken);

//         return Unit.Value;
//     }
// }
