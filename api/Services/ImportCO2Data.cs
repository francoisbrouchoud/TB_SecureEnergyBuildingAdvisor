using System.Globalization;
using System.IO;
using CsvHelper;
using CsvHelper.Configuration;
using EnergyAdvisor.Data;
using EnergyAdvisor.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace EnergyAdvisor.Services
{
    public class ImportCO2Data
    {
        private readonly SecureEnergyDbContext _context;
        private readonly ILogger<ImportCO2Data> _logger;

        public ImportCO2Data(SecureEnergyDbContext context, ILogger<ImportCO2Data> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task ImportDataAsync(string filePath)
        {
            var config = new CsvConfiguration(CultureInfo.InvariantCulture)
            {
                Delimiter = "\t",
                HasHeaderRecord = true,
            HeaderValidated = null, 
                PrepareHeaderForMatch = args => args.Header.ToLower() 
            };

            using (var reader = new StreamReader(filePath))
            using (var csv = new CsvReader(reader, config))
            {
                

                var records = csv.GetRecords<BuildingCO2Data>().ToList();

                using (var transaction = await _context.Database.BeginTransactionAsync())
                {
                    try
                    {
                        await _context.Database.ExecuteSqlRawAsync("SET IDENTITY_INSERT dbo.BuildingCO2Data ON");

                        _context.BuildingCO2Data.AddRange(records);
                        await _context.SaveChangesAsync();

                        await _context.Database.ExecuteSqlRawAsync("SET IDENTITY_INSERT dbo.BuildingCO2Data OFF");

                        await transaction.CommitAsync();
                    }
                    catch
                    {
                        await transaction.RollbackAsync();
                        throw;
                    }
                }

                _logger.LogInformation("Data imported successfully from {FilePath}", filePath);
            }
        }
    }
}
