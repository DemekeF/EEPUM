using EEPUM.Domain.Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace EEPUM.Infrastructure.Persistence;

public class EepumDbContext : IdentityDbContext<ApplicationUser>
{
    public EepumDbContext(DbContextOptions<EepumDbContext> options)
        : base(options)
    {
    }
    // ==================== DbSets ====================
    public DbSet<Member> Members => Set<Member>();
    public DbSet<MemberEducation> MemberEducations => Set<MemberEducation>();
    public DbSet<MemberTraining> MemberTrainings => Set<MemberTraining>();
    public DbSet<MemberOtherExperience> MemberOtherExperiences => Set<MemberOtherExperience>();
    public DbSet<MemberLeadershipService> MemberLeadershipServices => Set<MemberLeadershipService>();
      public DbSet<MemberReward> MemberRewards => Set<MemberReward>();
    public DbSet<EducationCode> EducationCodes => Set<EducationCode>();
    public DbSet<University> Universities  =>Set<University>();
      public DbSet<Location> Locations => Set<Location>();
      public DbSet<JobCode> JobCodes => Set<JobCode>();

    

    // ==================== Configurations ====================
    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);   // Important: call base first for Identity

        // ---------- Member ----------
        builder.Entity<Member>(entity =>
        {
            entity.HasKey(m => m.Id);

            entity.Property(m => m.MemberIdNumber)
                  .IsRequired()
                  .HasMaxLength(50);

            entity.Property(m => m.FullName)
                  .IsRequired()
                  .HasMaxLength(200);

            entity.Property(m => m.MobilePhone)
                  .IsRequired()
                  .HasMaxLength(20);

            entity.HasIndex(m => m.MemberIdNumber)
                  .IsUnique();

            // One-to-Many relationships
            entity.HasMany(m => m.Education)
                  .WithOne(e => e.Member)
                  .HasForeignKey(e => e.MemberId)
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasMany(m => m.Training)
                  .WithOne(t => t.Member)
                  .HasForeignKey(t => t.MemberId)
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasMany(m => m.OtherExperience)
                  .WithOne(o => o.Member)
                  .HasForeignKey(o => o.MemberId)
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasMany(m => m.LeadershipServices)
                  .WithOne(l => l.Member)
                  .HasForeignKey(l => l.MemberId)
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasMany(m => m.Rewards)
                  .WithOne(r => r.Member)
                  .HasForeignKey(r => r.MemberId)
                  .OnDelete(DeleteBehavior.Cascade);
            });

        builder.Entity<MemberTraining>(entity =>
        {
            entity.Property(t => t.TypeOfTraining).IsRequired().HasMaxLength(100);
            entity.Property(t => t.NameOfInstitution).IsRequired().HasMaxLength(200);
        });

        builder.Entity<MemberOtherExperience>(entity =>
        {
            entity.Property(o => o.JobTitle).IsRequired().HasMaxLength(150);
            entity.Property(o => o.CompanyRegionCityWorda).IsRequired().HasMaxLength(200);
        });

        builder.Entity<MemberLeadershipService>(entity =>
        {
            entity.Property(l => l.TypeOfExperience).IsRequired().HasMaxLength(100);
            entity.Property(l => l.CompanyRegionCityWorda).IsRequired().HasMaxLength(200);
        });

        builder.Entity<MemberReward>(entity =>
        {
            entity.Property(r => r.TypeOfReward).IsRequired().HasMaxLength(100);
            entity.Property(r => r.RewardBy).IsRequired().HasMaxLength(150);
        });
    }
}