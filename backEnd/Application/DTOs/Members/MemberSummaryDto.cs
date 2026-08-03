namespace EEPUM.DTOs.Members;

public class MemberSummaryDto
{
    public int Id { get; set; }
    public string MemberIdNumber { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public MembershipStatus Status { get; set; }
}