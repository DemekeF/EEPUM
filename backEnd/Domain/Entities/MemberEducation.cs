namespace EEPUM.Domain.Entities;

public class MemberEducation
{
    public int Id { get; set; }
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;
    public int EducationCodeId { get; set; }
    public EducationCode EducationCode { get; set; } = null!;
    public int UniversityId { get; set; }
    public University University { get; set; } = null!;
    public DateTime Date { get; set; }
    public string? Remark { get; set; }
}