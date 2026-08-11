namespace EEPUM.Application.DTOs.Members;

public class CreateMemberEducationDto
{ 
    public int MemberId { get; set; }
    public int EducationCodeId { get; set; }
    public int UniversityId { get; set; }
    public DateTime Date { get; set; }
    public string? Remark { get; set; }
}