using FluentValidation;
using YourProject.DTOs.Pensions;

public class MemberPensionValidator : AbstractValidator<MemberPensionDto>
{
    public MemberPensionValidator()
    {
        RuleFor(p => p.MemberId).GreaterThan(0);
        RuleFor(p => p.MonthlyEmployeeContribution).GreaterThanOrEqualTo(0);
        RuleFor(p => p.MonthlyEmployerContribution).GreaterThanOrEqualTo(0);
    }
}