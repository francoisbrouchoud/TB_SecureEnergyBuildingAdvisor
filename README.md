# README

## Description

Ce travail de bachelor porte sur le développement d’une application web destinée à conseiller
les particuliers sur les aspects énergétiques de leurs bâtiments. Il est développé
en Angular et en ASP.NET Core.

## Structure du projet

- **API** : Le backend de l'application, développé en .NET, est situé dans le dossier `api`.
- **Frontend** : L'interface utilisateur, développée avec Angular, est située dans le dossier `ui`.
- **Script Python** : Un script d'importation de données pour la base de données SolarData est également fourni dans le dossier `scripts`.

## Prérequis

- .NET SDK 8.0 ou supérieur
- Node.js 14.x ou supérieur

## Bibliothèques et versions utilisées

### API (.NET)

- **Microsoft.AspNetCore.Authentication.JwtBearer** : 8.0.7
- **Microsoft.AspNetCore.Identity.EntityFrameworkCore** : 8.0.7
- **Microsoft.AspNetCore.OpenApi** : 8.0.4
- **Microsoft.EntityFrameworkCore** : 8.0.7
- **Microsoft.EntityFrameworkCore.Design** : 8.0.7
- **Microsoft.EntityFrameworkCore.SqlServer** : 8.0.7
- **Microsoft.EntityFrameworkCore.Tools** : 8.0.7
- **Swashbuckle.AspNetCore** : 6.4.0

### Frontend (Angular)

- **@angular/animations** : ^18.0.0
- **@angular/cdk** : ^18.1.2
- **@angular/common** : ^18.0.0
- **@angular/compiler** : ^18.0.0
- **@angular/core** : ^18.0.0
- **@angular/forms** : ^18.0.0
- **@angular/material** : ^18.1.2
- **@angular/platform-browser** : ^18.0.0
- **@angular/platform-browser-dynamic** : ^18.0.0
- **@angular/router** : ^18.0.0
- **dompurify** : ^3.1.6
- **jwt-decode** : ^4.0.0
- **rxjs** : ~7.8.0
- **tslib** : ^2.3.0
- **zone.js** : ~0.14.3

## Instructions d'installation

### 1. API (.NET)

1. Aller dans le dossier `api`.
2. Installer les dépendances avec `dotnet restore`.
2. Compiler avec `dotnet run`.

### 2. Frontend (Angular)

1. Aller dans le dossier `ui`.
2. Installez les dépendances avec `npm install`.
3. Comiler avec `ng serve`.

### 3. Connexion à la base de données et authentification

La base de données utilisée est SQL Server sur Azure. Pour obtenir la connexionString et le token d'authentification, veuillez contacter François Brouchoud (francois@brouchoud.ch).

