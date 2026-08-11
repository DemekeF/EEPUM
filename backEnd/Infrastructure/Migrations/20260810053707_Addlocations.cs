using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace EEPUM.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class Addlocations : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Members_JobCode_JobCodeId",
                table: "Members");

            migrationBuilder.DropPrimaryKey(
                name: "PK_JobCode",
                table: "JobCode");

            migrationBuilder.RenameTable(
                name: "JobCode",
                newName: "JobCodes");

            migrationBuilder.AddPrimaryKey(
                name: "PK_JobCodes",
                table: "JobCodes",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Members_JobCodes_JobCodeId",
                table: "Members",
                column: "JobCodeId",
                principalTable: "JobCodes",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Members_JobCodes_JobCodeId",
                table: "Members");

            migrationBuilder.DropPrimaryKey(
                name: "PK_JobCodes",
                table: "JobCodes");

            migrationBuilder.RenameTable(
                name: "JobCodes",
                newName: "JobCode");

            migrationBuilder.AddPrimaryKey(
                name: "PK_JobCode",
                table: "JobCode",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_Members_JobCode_JobCodeId",
                table: "Members",
                column: "JobCodeId",
                principalTable: "JobCode",
                principalColumn: "Id");
        }
    }
}
