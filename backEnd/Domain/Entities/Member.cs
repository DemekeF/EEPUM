namespace EEPUM.Domain.Entities;

public class Member
{
    public int Id { get; set; }
    public string MemberIdNumber { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public Sex Sex { get; set; }
    public string GFatherName { get; set; } = string.Empty;
    public DateTime BirthDate { get; set; }
    public DateTime StartingDate { get; set; }
    public string? Email { get; set; }
    public string MobilePhone { get; set; } = string.Empty;
    public string? PhotoUrl { get; set; }
    public MembershipStatus Status { get; set; } = MembershipStatus.Active;
    public string? StatusChangeReason { get; set; }
    public DateTime? StatusChangedAt { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; set; }

    // Collections stay empty for now
    public List<MemberEducation> Education { get; set; } = new();
    public List<MemberTraining> Training { get; set; } = new();
    public List<MemberOtherExperience> OtherExperience { get; set; } = new();
    public List<MemberLeadershipService> LeadershipServices { get; set; } = new();
    public List<MemberReward> Rewards { get; set; } = new();
    public MemberApproval? Approval { get; set; }
    public MemberPension? Pension { get; set; }
}