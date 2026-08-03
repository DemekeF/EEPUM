using EEPUM.Domain.Entities;

public class MemberPension
{
    public int Id { get; set; }
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;
    public string PensionNumber { get; set; } = string.Empty;           //	auto-generated
    public DateTime ContributionStartDate { get; set; }
    public decimal MonthlyEmployeeContribution { get; set; }
    public decimal MonthlyEmployerContribution { get; set; }
    public decimal TotalContributed { get; set; }                                                           //	kept	in	sync	as	contributions	are	added
    public PensionStatus Status { get; set; } = PensionStatus.Active;
    public DateTime? RetirementDate { get; set; }
    public string? BeneficiaryName { get; set; }
    public string? BeneficiaryRelationship { get; set; }
    public string? Notes { get; set; }
    public List<PensionContribution> Contributions { get; set; } = new();
}
public class PensionContribution
{
    public int Id { get; set; }
    public int MemberPensionId { get; set; }
    public MemberPension MemberPension { get; set; } = null!;
    public DateTime ContributionDate { get; set; }
    public decimal EmployeeAmount { get; set; }
    public decimal EmployerAmount { get; set; }
    public string? Notes { get; set; }
}