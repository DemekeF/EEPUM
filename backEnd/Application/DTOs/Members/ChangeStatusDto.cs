namespace YourProject.DTOs.Members;

public class ChangeStatusDto
{
    public int MemberId { get; set; }
    public MembershipStatus NewStatus { get; set; }
    public string Reason { get; set; } = string.Empty;
}