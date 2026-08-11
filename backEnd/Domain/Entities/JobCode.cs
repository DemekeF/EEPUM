namespace EEPUM.Domain.Entities;

public class JobCode
{
    public int Id { get; set; }
    public string JobName { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public List<Member> Members { get; set; } = new();
}
