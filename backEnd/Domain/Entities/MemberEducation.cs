namespace EEPUM.Domain.Entities;

public class MemberEducation
{
    public int Id { get; set; }
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;

    public string EducationType { get; set; } = string.Empty;
    public string Achievement { get; set; } = string.Empty;
    public string SchoolCollegeUniversity { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    public string? Remark { get; set; }
}