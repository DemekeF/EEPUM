using EEPUM.Domain.Entities;

public class MemberReward
{
    public int Id { get; set; }
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;
    public string TypeOfReward { get; set; } = string.Empty;
    public string RewardBy { get; set; } = string.Empty;
    public DateTime DateOfReward { get; set; }
    public string? ReasonForReward { get; set; }
}