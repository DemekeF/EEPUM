namespace EEPUM.DTOs.Members;

public class MemberTrainingDto
{
    public int Id { get; set; }
    public string TypeOfTraining { get; set; } = string.Empty;
    public string NameOfInstitution { get; set; } = string.Empty;
    public DateTime BeginningDate { get; set; }
    public DateTime EndingDate { get; set; }
}