using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EEPUM.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class UpdateModel : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Members",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MemberIdNumber = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    FullName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Sex = table.Column<int>(type: "int", nullable: false),
                    GFatherName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BirthDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    StartingDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    MobilePhone = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PhotoUrl = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Status = table.Column<int>(type: "int", nullable: false),
                    StatusChangeReason = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    StatusChangedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Members", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "MemberApprovals",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MemberId = table.Column<int>(type: "int", nullable: false),
                    LeaderSignatureName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    LeaderApprovalDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    AssociationOfficerName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AssociationOfficerDate = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MemberApprovals", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MemberApprovals_Members_MemberId",
                        column: x => x.MemberId,
                        principalTable: "Members",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "MemberEducations",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MemberId = table.Column<int>(type: "int", nullable: false),
                    EducationType = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Achievement = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SchoolCollegeUniversity = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Date = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Remark = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MemberEducations", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MemberEducations_Members_MemberId",
                        column: x => x.MemberId,
                        principalTable: "Members",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "MemberLeadershipServices",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MemberId = table.Column<int>(type: "int", nullable: false),
                    TypeOfExperience = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CompanyRegionCityWorda = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BeginningDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    EndingDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Salary = table.Column<decimal>(type: "decimal(18,2)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MemberLeadershipServices", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MemberLeadershipServices_Members_MemberId",
                        column: x => x.MemberId,
                        principalTable: "Members",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "MemberOtherExperiences",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MemberId = table.Column<int>(type: "int", nullable: false),
                    JobTitle = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CompanyRegionCityWorda = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BeginningDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    EndingDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ServiceYearsExperience = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MemberOtherExperiences", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MemberOtherExperiences_Members_MemberId",
                        column: x => x.MemberId,
                        principalTable: "Members",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "MemberPensions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MemberId = table.Column<int>(type: "int", nullable: false),
                    PensionNumber = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    ContributionStartDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    MonthlyEmployeeContribution = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MonthlyEmployerContribution = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TotalContributed = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Status = table.Column<int>(type: "int", nullable: false),
                    RetirementDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                    BeneficiaryName = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    BeneficiaryRelationship = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MemberPensions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MemberPensions_Members_MemberId",
                        column: x => x.MemberId,
                        principalTable: "Members",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "MemberRewards",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MemberId = table.Column<int>(type: "int", nullable: false),
                    TypeOfReward = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    RewardBy = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    DateOfReward = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ReasonForReward = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MemberRewards", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MemberRewards_Members_MemberId",
                        column: x => x.MemberId,
                        principalTable: "Members",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "MemberTrainings",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MemberId = table.Column<int>(type: "int", nullable: false),
                    TypeOfTraining = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    NameOfInstitution = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BeginningDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    EndingDate = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MemberTrainings", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MemberTrainings_Members_MemberId",
                        column: x => x.MemberId,
                        principalTable: "Members",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PensionContributions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MemberPensionId = table.Column<int>(type: "int", nullable: false),
                    ContributionDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    EmployeeAmount = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    EmployerAmount = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Notes = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PensionContributions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PensionContributions_MemberPensions_MemberPensionId",
                        column: x => x.MemberPensionId,
                        principalTable: "MemberPensions",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_MemberApprovals_MemberId",
                table: "MemberApprovals",
                column: "MemberId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_MemberEducations_MemberId",
                table: "MemberEducations",
                column: "MemberId");

            migrationBuilder.CreateIndex(
                name: "IX_MemberLeadershipServices_MemberId",
                table: "MemberLeadershipServices",
                column: "MemberId");

            migrationBuilder.CreateIndex(
                name: "IX_MemberOtherExperiences_MemberId",
                table: "MemberOtherExperiences",
                column: "MemberId");

            migrationBuilder.CreateIndex(
                name: "IX_MemberPensions_MemberId",
                table: "MemberPensions",
                column: "MemberId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_MemberPensions_PensionNumber",
                table: "MemberPensions",
                column: "PensionNumber",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_MemberRewards_MemberId",
                table: "MemberRewards",
                column: "MemberId");

            migrationBuilder.CreateIndex(
                name: "IX_Members_MemberIdNumber",
                table: "Members",
                column: "MemberIdNumber",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_MemberTrainings_MemberId",
                table: "MemberTrainings",
                column: "MemberId");

            migrationBuilder.CreateIndex(
                name: "IX_PensionContributions_MemberPensionId",
                table: "PensionContributions",
                column: "MemberPensionId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "MemberApprovals");

            migrationBuilder.DropTable(
                name: "MemberEducations");

            migrationBuilder.DropTable(
                name: "MemberLeadershipServices");

            migrationBuilder.DropTable(
                name: "MemberOtherExperiences");

            migrationBuilder.DropTable(
                name: "MemberRewards");

            migrationBuilder.DropTable(
                name: "MemberTrainings");

            migrationBuilder.DropTable(
                name: "PensionContributions");

            migrationBuilder.DropTable(
                name: "MemberPensions");

            migrationBuilder.DropTable(
                name: "Members");
        }
    }
}
