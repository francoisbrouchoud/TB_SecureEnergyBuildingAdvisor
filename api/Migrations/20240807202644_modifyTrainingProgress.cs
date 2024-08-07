using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SecureEnergy.Migrations
{
    /// <inheritdoc />
    public partial class modifyTrainingProgress : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CurrentPageIndex",
                table: "TrainingProgresses");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "CurrentPageIndex",
                table: "TrainingProgresses",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }
    }
}
