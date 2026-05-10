import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserServiceService } from 'src/app/service/user-service.service';
import { forkJoin } from 'rxjs';

interface StatsCard {
  title: string;
  verified: number;
  unverified: number;
  color: string;
}

@Component({
  standalone: false,
  selector: 'app-admin-screen',
  templateUrl: './admin-screen.component.html',
  styleUrls: ['./admin-screen.component.css']
})
export class AdminScreenComponent implements OnInit {

  adminName = 'Admin!!!';
  currentDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  isDarkMode = false;
  
  verifiedNgo = 0;
  verifiedHotel = 0;
  unverifiedNgo = 0;
  unverifiedHotel = 0;

  statsCards: StatsCard[] = [
    {
      title: 'Ngo',
      verified: 0,
      unverified: 0,
      color: 'pink'
    },
    {
      title: 'Hotel',
      verified: 0,
      unverified: 0,
      color: 'blue'
    }
  ];

  constructor(private userService: UserServiceService, private router: Router) {
    this.checkUser();
  }

  ngOnInit() {
    this.loadStats();
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light');
  }

  loadStats() {
    forkJoin({
      verifiedHotel: this.userService.getNoOfActiveHotel(),
      unverifiedHotel: this.userService.getAllUnVerifiedHotel(),
      verifiedNgo: this.userService.getNoOfActiveNgo(),
      unverifiedNgo: this.userService.getAllUnVerifiedNgo()
    }).subscribe({
      next: (results) => {
        this.verifiedHotel = results.verifiedHotel;
        this.unverifiedHotel = results.unverifiedHotel;
        this.verifiedNgo = results.verifiedNgo;
        this.unverifiedNgo = results.unverifiedNgo;
        
        this.updateStatsCards();
      },
      error: (err) => {
        console.error('Error fetching dashboard stats', err);
      }
    });
  }

  updateStatsCards() {
    this.statsCards = [
      {
        title: 'Ngo',
        verified: this.verifiedNgo,
        unverified: this.unverifiedNgo,
        color: 'pink'
      },
      {
        title: 'Hotel',
        verified: this.verifiedHotel,
        unverified: this.unverifiedHotel,
        color: 'blue'
      }
    ];
  }

  private checkUser() {
    if (sessionStorage.getItem("aId") == null) {
      this.router.navigate(['../login']);
    }
  }
}