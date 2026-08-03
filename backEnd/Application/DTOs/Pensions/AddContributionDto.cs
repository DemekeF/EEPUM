namespace YourProject.DTOs.Pensions;

public class AddContributionDto
{
    public int MemberPensionId { get; set; }
    public DateTime ContributionDate { get; set; }
    public decimal EmployeeAmount { get; set; }
    public decimal EmployerAmount { get; set; }
    public string? Notes { get; set; }
}