using EEPUM.Domain.Entities;
using Microsoft.EntityFrameworkCore;

public class EepumDbContext : DbContext
{
    public EepumDbContext(DbContextOptions<EepumDbContext> options) : base(options) { }
    public DbSet<Member> Members => Set<Member>();
    public DbSet<MemberEducation> MemberEducations => Set<MemberEducation>();
    public DbSet<MemberTraining> MemberTrainings => Set<MemberTraining>();
    public DbSet<MemberOtherExperience> MemberOtherExperiences => Set<MemberOtherExperience>();
    public DbSet<MemberLeadershipService> MemberLeadershipServices => Set<MemberLeadershipService>();
    public DbSet<MemberReward> MemberRewards => Set<MemberReward>();
    public DbSet<MemberApproval> MemberApprovals => Set<MemberApproval>();
    public DbSet<MemberPension> MemberPensions => Set<MemberPension>();
    public DbSet<PensionContribution> PensionContributions => Set<PensionContribution>();
    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<Member>(e =>
        {
            e.HasIndex(m => m.MemberIdNumber).IsUnique();
            e.HasMany(m => m.Education).WithOne(x => x.Member).HasForeignKey(x => x.MemberId).OnDelete(DeleteBehavior.Cascade);
            e.HasMany(m => m.Training).WithOne(x => x.Member).HasForeignKey(x => x.MemberId).OnDelete(DeleteBehavior.Cascade);
            e.HasMany(m => m.OtherExperience).WithOne(x => x.Member).HasForeignKey(x => x.MemberId).OnDelete(DeleteBehavior.Cascade);
            e.HasMany(m => m.LeadershipServices).WithOne(x => x.Member).HasForeignKey(x => x.MemberId).OnDelete(DeleteBehavior.Cascade);
            e.HasMany(m => m.Rewards).WithOne(x => x.Member).HasForeignKey(x => x.MemberId).OnDelete(DeleteBehavior.Cascade);
            e.HasOne(m => m.Approval).WithOne(x => x.Member).HasForeignKey<MemberApproval>(x => x.MemberId);
            e.HasOne(m => m.Pension).WithOne(x => x.Member).HasForeignKey<MemberPension>(x => x.MemberId);
        });
        b.Entity<MemberPension>(e =>
        {
            e.HasIndex(p => p.PensionNumber).IsUnique();
            e.HasMany(p => p.Contributions).WithOne(c => c.MemberPension)
                                        .HasForeignKey(c => c.MemberPensionId).OnDelete(DeleteBehavior.Cascade);
        });
        base.OnModelCreating(b);
    }
}