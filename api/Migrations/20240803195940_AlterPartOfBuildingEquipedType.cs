using Microsoft.EntityFrameworkCore.Migrations;

namespace SecureEnergy.Migrations
{
    public partial class AlterPartOfBuildingEquipedType : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Alter the column type from float (real) to double (float)
            migrationBuilder.AlterColumn<double>(
                name: "PartOfBuildingEquiped",
                table: "SolarInstallations",
                type: "float",
                nullable: false,
                oldClrType: typeof(float),
                oldType: "real");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // Revert the column type back to float (real)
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
