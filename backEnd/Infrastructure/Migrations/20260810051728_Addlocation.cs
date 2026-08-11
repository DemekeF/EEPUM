using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EEPUM.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class Addlocation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "JobCodeId",
                table: "Members",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "LocationId",
                table: "Members",
                type: "int",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "JobCode",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    JobName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_JobCode", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Members_JobCodeId",
                table: "Members",
                column: "JobCodeId");

            migrationBuilder.CreateIndex(
                name: "IX_Members_LocationId",
                table: "Members",
                column: "LocationId");

            migrationBuilder.AddForeignKey(
                name: "FK_Members_JobCode_JobCodeId",
                table: "Members",
                column: "JobCodeId",
                principalTable: "JobCode",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Members_Locations_LocationId",
                table: "Members",
                column: "LocationId",
                principalTable: "Locations",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Members_JobCode_JobCodeId",
                table: "Members");

            migrationBuilder.DropForeignKey(
                name: "FK_Members_Locations_LocationId",
                table: "Members");

            migrationBuilder.DropTable(
                name: "JobCode");

            migrationBuilder.DropIndex(
                name: "IX_Members_JobCodeId",
                table: "Members");

            migrationBuilder.DropIndex(
                name: "IX_Members_LocationId",
                table: "Members");

            migrationBuilder.DropColumn(
                name: "JobCodeId",
                table: "Members");

            migrationBuilder.DropColumn(
                name: "LocationId",
                table: "Members");
        }
    }
}
