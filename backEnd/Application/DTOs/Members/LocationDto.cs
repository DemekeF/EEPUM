namespace EEPUM.Application.DTOs.Members;

public class LocationDto
{
    public int Id { get; set; }
    public string LocationName { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
}

public class CreateLocationDto
{
    public string LocationName { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
}

public class UpdateLocationDto
{
    public int Id { get; set; }
    public string LocationName { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
}
