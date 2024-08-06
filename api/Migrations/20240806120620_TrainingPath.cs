using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SecureEnergy.Migrations
{
    /// <inheritdoc />
    public partial class TrainingPath : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Path",
                table: "TrainingContents",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Path",
                table: "TrainingContents");
        }
    }
}
