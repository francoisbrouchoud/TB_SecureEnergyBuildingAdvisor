using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SecureEnergy.Migrations
{
    /// <inheritdoc />
    public partial class UpdatePartOfBuildingEquipedType : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Alter the column type from float to double
            migrationBuilder.AlterColumn<double>(
                name: "PartOfBuildingEquiped",
                table: "SolarInstallations",
                type: "float",
                nullable: false,
                oldClrType: typeof(float),
                oldType: "real");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Revert the column type back to float
            migrationBuilder.AlterColumn<float>(
                name: "PartOfBuildingEquiped",
                table: "SolarInstallations",
                type: "real",
                nullable: false,
                oldClrType: typeof(double),
                oldType: "float");
        }
    }
}
