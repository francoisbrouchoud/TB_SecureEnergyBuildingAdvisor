import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-training-topic',
  standalone: true,
  imports: [NgFor, NgIf, TitleCasePipe, RouterModule, MatCardModule, MatButtonModule, MatToolbarModule, MatIconModule],
  templateUrl: './training-topic.component.html',
  styleUrls: ['./training-topic.component.css']
})
export class TrainingTopicComponent implements OnInit {
  topic: string = '';
  topics: any = {
    electricite: [
      { name: 'Solaire', description: 'formation sur les panneaux solaire', route: 'solaire' },
      { name: 'Comprendre les KWh', description: 'formation sur les KWh', route: 'kwh' }
    ],
    chauffage: [
      { name: 'Bois', description: 'formation sur le bois', route: 'bois' },
      { name: 'Mazout', description: 'formation sur le mazout', route: 'mazout' },
      { name: 'Solaire thermique', description: 'formation sur le solaire thermique', route: 'solairethermique' }
    ],
    'economie-d-energie': [
      { name: 'Éclairage LED', description: 'formation sur l\'éclairege led', route: 'led' },
      { name: 'Isolation vitrage', description: 'formation sur le vitrage', route: 'vitrage' }
    ]
  };

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    const topicParam = this.route.snapshot.paramMap.get('topic');
    this.topic = topicParam ? topicParam : '';
  }
}
