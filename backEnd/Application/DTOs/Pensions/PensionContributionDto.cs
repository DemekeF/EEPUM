namespace YourProject.DTOs.Pensions;

public class PensionContributionDto
{
    public int Id { get; set; }
    public DateTime ContributionDate { get; set; }
    public decimal EmployeeAmount { get; set; }
    public decimal EmployerAmount { get; set; }
    public string? Notes { get; set; }
}