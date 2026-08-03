namespace EEPUM.DTOs.Members;

public class MemberOtherExperienceDto
{
    public int Id { get; set; }
    public string JobTitle { get; set; } = string.Empty;
    public string CompanyRegionCityWorda { get; set; } = string.Empty;
    public DateTime BeginningDate { get; set; }
    public DateTime? EndingDate { get; set; }
    public string? ServiceYearsExperience { get; set; }
}