namespace EEPUM.DTOs.Members;

public class MemberEducationDto
{
    public int Id { get; set; }
    public string EducationType { get; set; } = string.Empty;
    public string Achievement { get; set; } = string.Empty;
    public string SchoolCollegeUniversity { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    public string? Remark { get; set; }
}