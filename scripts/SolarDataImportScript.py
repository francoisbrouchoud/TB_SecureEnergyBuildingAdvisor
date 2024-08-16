import csv
import os

csv_file_path = 'solar.csv'
output_dir = 'sql_files'

os.makedirs(output_dir, exist_ok=True)

batch_size = 1000
file_index = 1
rows_processed = 0

#Scipt permettant de créer des fichiers SQL pour l'insertion des données dans la table SolarInstallations à partir d'un fichier CSV
def create_sql_file(file_index, rows):
    sql_file_path = os.path.join(output_dir, f"solar_part_{file_index}.sql")
    with open(sql_file_path, mode='w', encoding='utf-8') as sqlfile:
        sqlfile.write("-- Insertion des données dans la table SolarInstallations\n")
        sqlfile.write("INSERT INTO SolarInstallations (OfsNumber, PartOfBuildingEquiped) VALUES\n")
        for i, row in enumerate(rows):
            if i != 0:
                sqlfile.write(",\n")
            sqlfile.write(f"({row['OfsNumber']}, {row['PartOfBuildingEquiped']:.4f})")
        sqlfile.write(";\n")

with open(csv_file_path, mode='r', newline='', encoding='utf-8') as csvfile:
    reader = csv.DictReader(csvfile)
    batch_rows = []

    for row in reader:
        total_solar_installations = int(row['TotalSolarInstallations'])
        total_number_buildings = int(row['TotalNumberBuildings'])
        part_of_building_equiped = total_solar_installations / total_number_buildings if total_number_buildings != 0 else 0
        
        batch_rows.append({
            'OfsNumber': row['OfsNumber'],
            'PartOfBuildingEquiped': part_of_building_equiped
        })
        rows_processed += 1

        if rows_processed % batch_size == 0:
            create_sql_file(file_index, batch_rows)
            file_index += 1
            batch_rows = []

    if batch_rows:
        create_sql_file(file_index, batch_rows)

