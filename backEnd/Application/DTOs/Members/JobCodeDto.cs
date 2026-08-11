namespace EEPUM.Application.DTOs.Members;

public class JobCodeDto
{
    public int Id { get; set; }
    public string JobName { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
}

public class CreateJobCodeDto
{
    public string JobName { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
}

public class UpdateJobCodeDto
{
    public int Id { get; set; }
    public string JobName { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
}