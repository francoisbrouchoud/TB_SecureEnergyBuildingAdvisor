using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SecureEnergy.Migrations
{
    /// <inheritdoc />
    public partial class AddBuildingCO2DataCorrectly : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "BuildingCO2Data",
                columns: table => new
                {
                    EGID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    GWAERZH1 = table.Column<int>(type: "int", nullable: true),
                    GENH1 = table.Column<int>(type: "int", nullable: true),
                    GWAERSCEH1 = table.Column<int>(type: "int", nullable: true),
                    CO2_CLASS = table.Column<int>(type: "int", nullable: true),
                    CO2_RANGE = table.Column<string>(type: "nvarchar(max)", nullable: true) // Correction ici, nullable: true
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BuildingCO2Data", x => x.EGID);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "BuildingCO2Data");
        }
    }
}
