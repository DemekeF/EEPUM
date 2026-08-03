
using EEPUM.Domain.Entities;

public class MemberTraining
{
    public int Id { get; set; }
    public int MemberId { get; set; }
    public Member Member { get; set; } = null!;
    public string TypeOfTraining { get; set; } = string.Empty;
    public string NameOfInstitution { get; set; } = string.Empty;
    public DateTime BeginningDate { get; set; }
    public DateTime EndingDate { get; set; }
}