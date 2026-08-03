namespace YourProject.DTOs.Pensions;

public class MemberPensionDto
{
    public int Id { get; set; }
    public int MemberId { get; set; }
    public string PensionNumber { get; set; } = string.Empty;
    public DateTime ContributionStartDate { get; set; }
    public decimal MonthlyEmployeeContribution { get; set; }
    public decimal MonthlyEmployerContribution { get; set; }
    public decimal TotalContributed { get; set; }
    public PensionStatus Status { get; set; }
    public DateTime? RetirementDate { get; set; }
    public string? BeneficiaryName { get; set; }
    public string? BeneficiaryRelationship { get; set; }
    public string? Notes { get; set; }
    public List<PensionContributionDto> Contributions { get; set; } = new();
}