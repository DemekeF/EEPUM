using EEPUM.Domain.Entities;
namespace EEPUM.Application.Interfaces;
    

public interface IMemberRepository
{
    Task AddAsync(Member member);
    Task<bool> ExistsByMemberIdNumberAsync(string memberIdNumber);
    Task<Member?> GetByIdAsync(int id);
}