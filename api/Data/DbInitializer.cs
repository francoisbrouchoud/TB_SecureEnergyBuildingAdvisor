using EnergyAdvisor.Data;
using EnergyAdvisor.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;

public static class DbInitializer
{
    public static void Initialize(SecureEnergyDbContext context)
    {
        context.Database.Migrate();

        if (context.TrainingContents.Any())
        {
            return;
        }

        var users = new User[]
        {
            new User { Firstname = "John", Lastname = "Doe", Email = "john.doe@example.com", Type = "Admin", Password = "password" },
            new User { Firstname = "Jane", Lastname = "Doe", Email = "jane.doe@example.com", Type = "User", Password = "password" }
        };

        context.Users.AddRange(users);
        context.SaveChanges();

        var trainingContents = new List<TrainingContent>
        {
            new TrainingContent
            {
                Title = "solaire",
                Theme = "electricite",
                Description = "Introduction et fonctionnement de l'énergie solaire.",
                PagesContent = @"
                [
                    {
                        ""title"": ""Introduction à l'Énergie Solaire"",
                        ""text"": ""<p>Bienvenue dans cette formation sur l'énergie solaire. Dans cette section, nous allons découvrir les bases de l'énergie solaire, comment elle est produite et pourquoi elle est une source d'énergie renouvelable essentielle.</p><p>L'énergie solaire est produite par la conversion de la lumière du soleil en électricité. Cela se fait principalement par des panneaux photovoltaïques qui captent la lumière et la transforment en courant électrique.</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>"",
                        ""image"": ""https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS84V549dq6EjBJLpUm5EogW669O8VK2sEfNQ&s""
                    },
                    {
                        ""title"": ""Fonctionnement des Panneaux Solaires"",
                        ""text"": ""<p>Les panneaux solaires sont composés de cellules photovoltaïques qui sont faites de matériaux semi-conducteurs, comme le silicium. Lorsque la lumière du soleil frappe ces cellules, elle excite les électrons dans le matériau, créant un courant électrique.</p><p>Ce courant est ensuite capté par des fils conducteurs et peut être utilisé pour alimenter des appareils électriques ou être stocké dans des batteries pour une utilisation ultérieure.</p>"",
                        ""image"": ""https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO42R3t6GXd1D0TV-jYFBcFThKvoQbAoX2Wg&s""
                    },
                    {
                        ""title"": ""Avantages de l'Énergie Solaire"",
                        ""text"": ""<p>Utiliser l'énergie solaire présente de nombreux avantages. Elle est renouvelable, ce qui signifie qu'elle ne s'épuisera jamais tant que le soleil brillera. De plus, elle ne produit pas de gaz à effet de serre, ce qui la rend respectueuse de l'environnement.</p><p>Installer des panneaux solaires peut également réduire vos factures d'électricité et augmenter la valeur de votre propriété.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    }
                ]",
                TrainingProgresses = new List<TrainingProgress>()
            },
            new TrainingContent
            {
                Title = "kwh",
                Theme = "electricite",
                Description = "Comprendre les kilowattheures (kWh) et la consommation énergétique.",
                PagesContent = @"
                [
                    {
                        ""title"": ""Comprendre les Kilowattheures (kWh)"",
                        ""text"": ""<p>Un kilowattheure (kWh) est une unité de mesure de l'énergie. Il représente la quantité d'énergie utilisée pour faire fonctionner un appareil d'une puissance de 1 kilowatt pendant une heure.</p><p>Par exemple, si vous utilisez une ampoule de 100 watts pendant 10 heures, vous consommez 1 kWh d'énergie (100 watts x 10 heures = 1000 wattheures = 1 kWh).</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    },
                    {
                        ""title"": ""Calcul de la Consommation Énergétique"",
                        ""text"": ""<p>Pour calculer la consommation énergétique de vos appareils, multipliez leur puissance (en kilowatts) par le temps d'utilisation (en heures). Par exemple, un appareil de 2 kW utilisé pendant 3 heures consommera 6 kWh (2 kW x 3 heures = 6 kWh).</p><p>Suivre votre consommation en kWh peut vous aider à identifier les appareils énergivores et à réduire votre consommation globale.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    }
                ]",
                TrainingProgresses = new List<TrainingProgress>()
            },
            new TrainingContent
            {
                Title = "bois",
                Theme = "chauffage",
                Description = "Introduction et types de poêles à bois.",
                PagesContent = @"
                [
                    {
                        ""title"": ""Chauffage au Bois : Introduction"",
                        ""text"": ""<p>Le chauffage au bois est une méthode traditionnelle et écologique de chauffer votre maison. Dans cette section, nous allons explorer les avantages et les inconvénients de cette méthode de chauffage.</p><p>Le bois est une source d'énergie renouvelable, surtout si les arbres sont replantés pour remplacer ceux qui sont abattus. De plus, le chauffage au bois peut être économique, surtout dans les régions où le bois est abondant.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    },
                    {
                        ""title"": ""Types de Poêles à Bois"",
                        ""text"": ""<p>Il existe différents types de poêles à bois, chacun ayant ses propres avantages. Les poêles à combustion lente, par exemple, sont très efficaces et peuvent chauffer une maison entière.</p><p>Les cheminées traditionnelles, bien que moins efficaces, ajoutent une ambiance chaleureuse et peuvent être utilisées comme source de chauffage d'appoint.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    }
                ]",
                TrainingProgresses = new List<TrainingProgress>()
            },
            new TrainingContent
            {
                Title = "mazout",
                Theme = "chauffage",
                Description = "Chauffage au mazout : Introduction et entretien.",
                PagesContent = @"
                [
                    {
                        ""title"": ""Chauffage au Mazout : Introduction"",
                        ""text"": ""<p>Le chauffage au mazout est une méthode couramment utilisée pour chauffer les maisons, surtout dans les régions où l'approvisionnement en gaz naturel est limité.</p><p>Le mazout est un combustible fossile liquide qui est brûlé pour produire de la chaleur. Il est stocké dans des réservoirs et pompé dans une chaudière ou un poêle pour chauffer l'eau ou l'air qui est ensuite distribué dans toute la maison.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    },
                    {
                        ""title"": ""Efficacité et Entretien des Systèmes au Mazout"",
                        ""text"": ""<p>Les systèmes de chauffage au mazout modernes sont très efficaces, certains atteignant des rendements de plus de 90%. Cependant, ils nécessitent un entretien régulier pour fonctionner de manière optimale.</p><p>L'entretien inclut le nettoyage des brûleurs, le remplacement des filtres et l'inspection des réservoirs pour prévenir les fuites. Un entretien régulier peut également prolonger la durée de vie de votre système de chauffage.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    }
                ]",
                TrainingProgresses = new List<TrainingProgress>()
            },
            new TrainingContent
            {
                Title = "led",
                Theme = "economie-d-energie",
                Description = "Introduction à l'éclairage LED et choisir les bonnes ampoules.",
                PagesContent = @"
                [
                    {
                        ""title"": ""Éclairage LED : Introduction"",
                        ""text"": ""<p>Les ampoules LED sont devenues très populaires en raison de leur efficacité énergétique et de leur longue durée de vie. Dans cette section, nous allons explorer les avantages des ampoules LED par rapport aux ampoules traditionnelles.</p><p>Les LED consomment beaucoup moins d'énergie que les ampoules à incandescence et même que les ampoules fluorescentes compactes. Elles durent également beaucoup plus longtemps, ce qui peut réduire les coûts de remplacement et les déchets.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    },
                    {
                        ""title"": ""Choisir les Bonnes Ampoules LED"",
                        ""text"": ""<p>Lors du choix des ampoules LED, il est important de considérer la luminosité (mesurée en lumens), la couleur de la lumière (mesurée en kelvins) et la compatibilité avec vos luminaires existants.</p><p>Par exemple, pour un éclairage de travail, vous pourriez préférer une lumière blanche froide (5000K), tandis que pour une ambiance chaleureuse, une lumière blanche chaude (2700K) serait plus appropriée.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    }
                ]",
                TrainingProgresses = new List<TrainingProgress>()
            },
            new TrainingContent
            {
                Title = "vitrage",
                Theme = "economie-d-energie",
                Description = "Isolation des fenêtres et amélioration de l'isolation existante.",
                PagesContent = @"
                [
                    {
                        ""title"": ""Isolation des Fenêtres : Introduction"",
                        ""text"": ""<p>L'isolation des fenêtres est essentielle pour améliorer l'efficacité énergétique de votre maison. Dans cette section, nous allons examiner les différents types de vitrage et leurs avantages.</p><p>Le double vitrage est le plus courant et offre une bonne isolation en piégeant une couche d'air entre deux vitres. Le triple vitrage offre une isolation encore meilleure, mais est plus coûteux et plus lourd.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    },
                    {
                        ""title"": ""Améliorer l'Isolation des Fenêtres Existantes"",
                        ""text"": ""<p>Si le remplacement des fenêtres n'est pas une option, il existe plusieurs moyens d'améliorer l'isolation des fenêtres existantes. L'ajout de films isolants, de rideaux thermiques ou de calfeutrage peut réduire les pertes de chaleur.</p><p>Les fenêtres à faible émissivité (Low-E) ont un revêtement spécial qui réfléchit la chaleur vers l'intérieur en hiver et vers l'extérieur en été, améliorant ainsi le confort et réduisant les coûts de chauffage et de climatisation.</p>"",
                        ""image"": ""https://placehold.co/600x400""
                    }
                ]",
                TrainingProgresses = new List<TrainingProgress>()
            }
        };

        context.TrainingContents.AddRange(trainingContents);
        context.SaveChanges();

        var trainingProgresses = new TrainingProgress[]
        {
            new TrainingProgress { Page = 1, Progression = 50, User = users[0], TrainingContent = trainingContents[0] },
            new TrainingProgress { Page = 2, Progression = 30, User = users[1], TrainingContent = trainingContents[1] }
        };

        context.TrainingProgresses.AddRange(trainingProgresses);
        context.SaveChanges();
    }
}
