using System;
using EEPUM.DTOs.Members;
using FluentValidation;

public class MemberValidator : AbstractValidator<MemberDto>
{
    public MemberValidator()
    {
        RuleFor(m => m.MemberIdNumber).NotEmpty();
        RuleFor(m => m.FullName).NotEmpty().MaximumLength(150);
        RuleFor(m => m.MobilePhone).NotEmpty().Matches(@"^\+?[0-9]{9,13}$");
        RuleFor(m => m.Email).EmailAddress().When(m => !string.IsNullOrWhiteSpace(m.Email));
        RuleFor(m => m.BirthDate).LessThan(DateTime.Today.AddYears(-18));
    }
}