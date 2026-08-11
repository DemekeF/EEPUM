namespace EEPUM.DTOs.Members;

public class MemberDto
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
    public MembershipStatus Status { get; set; }

    // Location
    public int? LocationId { get; set; }
    public string? LocationName { get; set; }
    public string? LocationCode { get; set; }

    // JobCode
    public int? JobCodeId { get; set; }
    public string? JobName { get; set; }
    public string? JobCode { get; set; }

    // Collections
    public List<MemberEducationDto> Education { get; set; } = new();
    public List<MemberTrainingDto> Training { get; set; } = new();
    public List<MemberOtherExperienceDto> OtherExperience { get; set; } = new();
    public List<MemberLeadershipServiceDto> LeadershipServices { get; set; } = new();
    public List<MemberRewardDto> Rewards { get; set; } = new();
}

public class CreateMemberDto
{
    public string MemberIdNumber { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public Sex Sex { get; set; }
    public string GFatherName { get; set; } = string.Empty;
    public DateTime BirthDate { get; set; }
    public DateTime StartingDate { get; set; }
    public string? Email { get; set; }
    public string MobilePhone { get; set; } = string.Empty;
    public string? PhotoUrl { get; set; }

    // Only the IDs are needed when creating
    public int? LocationId { get; set; }
    public int? JobCodeId { get; set; }
}

public class UpdateMemberDto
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

    // Only the IDs are needed when updating
    public int? LocationId { get; set; }
    public int? JobCodeId { get; set; }
}