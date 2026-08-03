namespace EEPUM.Application.DTOs.Members;

public class CreateMemberEducationDto
{
    public string EducationType { get; set; } = string.Empty;
    public string Achievement { get; set; } = string.Empty;
    public string SchoolCollegeUniversity { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    public string? Remark { get; set; }
}