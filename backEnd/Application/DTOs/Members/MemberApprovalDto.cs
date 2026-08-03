namespace EEPUM.DTOs.Members;

public class MemberApprovalDto
{
    public string? LeaderSignatureName { get; set; }
    public DateTime? LeaderApprovalDate { get; set; }
    public string? AssociationOfficerName { get; set; }
    public DateTime? AssociationOfficerDate { get; set; }
}