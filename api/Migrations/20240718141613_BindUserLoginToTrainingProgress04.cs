using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SecureEnergy.Migrations
{
    /// <inheritdoc />
    public partial class BindUserLoginToTrainingProgress04 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Page",
                table: "TrainingProgresses");

            migrationBuilder.RenameColumn(
                name: "Progression",
                table: "TrainingProgresses",
                newName: "CurrentPageIndex");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "CurrentPageIndex",
                table: "TrainingProgresses",
                newName: "Progression");

            migrationBuilder.AddColumn<int>(
                name: "Page",
                table: "TrainingProgresses",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }
    }
}
