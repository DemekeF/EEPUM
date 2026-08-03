using EEPUM.Domain.Entities;

public class MemberOtherExperience
{
    public int Id { get; set; }
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;
    public string JobTitle { get; set; } = string.Empty;
    public string CompanyRegionCityWorda { get; set; } = string.Empty;
    public DateTime BeginningDate { get; set; }
    public DateTime? EndingDate { get; set; }
    public string? ServiceYearsExperience { get; set; }
}