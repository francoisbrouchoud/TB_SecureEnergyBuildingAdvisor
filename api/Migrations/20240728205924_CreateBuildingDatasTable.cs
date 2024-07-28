using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SecureEnergy.Migrations
{
    /// <inheritdoc />
    public partial class CreateBuildingDatasTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "BuildingCO2Data");

            migrationBuilder.CreateTable(
                name: "BuildingDatas",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserId = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Address = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Egid = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    HeatingType = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Year = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BuildingDatas", x => x.Id);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "BuildingDatas");

            migrationBuilder.CreateTable(
                name: "BuildingCO2Data",
                columns: table => new
                {
                    EGID = table.Column<int>(type: "int", nullable: false),
                    CO2_CLASS = table.Column<int>(type: "int", nullable: true),
                    CO2_RANGE = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GENH1 = table.Column<int>(type: "int", nullable: true),
                    GWAERSCEH1 = table.Column<int>(type: "int", nullable: true),
                    GWAERZH1 = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BuildingCO2Data", x => x.EGID);
                });
        }
    }
}
