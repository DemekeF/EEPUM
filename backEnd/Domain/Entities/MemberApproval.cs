using EEPUM.Domain.Entities;

public class MemberApproval
{
    public int Id { get; set; }
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;
    public string? LeaderSignatureName { get; set; }
    public DateTime? LeaderApprovalDate { get; set; }
    public string? AssociationOfficerName { get; set; }
    public DateTime? AssociationOfficerDate { get; set; }
}