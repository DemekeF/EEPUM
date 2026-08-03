namespace EEPUM.DTOs.Members;

public class MemberLeadershipServiceDto
{
    public int Id { get; set; }
    public string TypeOfExperience { get; set; } = string.Empty;
    public string CompanyRegionCityWorda { get; set; } = string.Empty;
    public DateTime BeginningDate { get; set; }
    public DateTime? EndingDate { get; set; }
    public decimal? Salary { get; set; }
}