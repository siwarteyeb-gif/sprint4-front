import { Component, OnInit } from '@angular/core';
import { Parfum } from '../model/parfum.model';
import { ParfumService } from '../services/parfum.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parfums',
  imports: [CommonModule],
  templateUrl: './parfums.component.html',
  styleUrl: './parfums.component.css'
})
export class ParfumsComponent implements OnInit {

  parfums!: Parfum[];

  constructor(private parfumService: ParfumService) {}

  ngOnInit(): void {
    this.chargerParfums();
  }

  chargerParfums() {
    this.parfumService.listeParfum().subscribe(parfs => {
      console.log(parfs);
      this.parfums = parfs;
    });
  }
}
