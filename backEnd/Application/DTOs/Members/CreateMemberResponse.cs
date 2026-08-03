namespace EEPUM.Application.DTOs.Members;
public class CreateMemberResponse
{
    public int Id { get; set; }
    public string MemberIdNumber { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
}