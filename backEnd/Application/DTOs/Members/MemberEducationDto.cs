
namespace EEPUM.DTOs.Members;


public class MemberEducationDto
{
    public int Id { get; set; }
    public int MemberId { get; set; }

    public int EducationCodeId { get; set; }
    public string EducationType { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;           // from EducationCode.Code
    public string Achievement { get; set; } = string.Empty;

    public int UniversityId { get; set; }
    public string UniversityName { get; set; } = string.Empty;
    public string UniversityCode { get; set; } = string.Empty; // from University.Code

    public DateTime Date { get; set; }
    public string? Remark { get; set; }
}