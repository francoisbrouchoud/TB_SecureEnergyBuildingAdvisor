using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SecureEnergy.Migrations
{
    /// <inheritdoc />
    public partial class BindUserLoginToTrainingProgress05 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_TrainingProgresses_AspNetUsers_UserId",
                table: "TrainingProgresses");

            migrationBuilder.DropIndex(
                name: "IX_TrainingProgresses_UserId",
                table: "TrainingProgresses");

            migrationBuilder.AlterColumn<string>(
                name: "UserId",
                table: "TrainingProgresses",
                type: "nvarchar(max)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(450)");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "UserId",
                table: "TrainingProgresses",
                type: "nvarchar(450)",
                nullable: false,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.CreateIndex(
                name: "IX_TrainingProgresses_UserId",
                table: "TrainingProgresses",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_TrainingProgresses_AspNetUsers_UserId",
                table: "TrainingProgresses",
                column: "UserId",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
