namespace EEPUM.DTOs.Members;

public class MemberRewardDto
{
    public int Id { get; set; }
    public string TypeOfReward { get; set; } = string.Empty;
    public string RewardBy { get; set; } = string.Empty;
    public DateTime DateOfReward { get; set; }
    public string? ReasonForReward { get; set; }
}