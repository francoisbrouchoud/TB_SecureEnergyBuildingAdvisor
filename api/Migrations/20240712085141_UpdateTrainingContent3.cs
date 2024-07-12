using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SecureEnergy.Migrations
{
    /// <inheritdoc />
    public partial class UpdateTrainingContent3 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Desription",
                table: "TrainingContents",
                newName: "Description");

            migrationBuilder.RenameColumn(
                name: "Content",
                table: "TrainingContents",
                newName: "ContentTest");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Description",
                table: "TrainingContents",
                newName: "Desription");

            migrationBuilder.RenameColumn(
                name: "ContentTest",
                table: "TrainingContents",
                newName: "Content");
        }
    }
}
