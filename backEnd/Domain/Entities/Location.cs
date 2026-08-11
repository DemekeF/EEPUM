namespace EEPUM.Domain.Entities;

public class Location
{
    public int Id { get; set; }
    public string LocationName { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public List<Member> Members { get; set; } = new();
    
}
