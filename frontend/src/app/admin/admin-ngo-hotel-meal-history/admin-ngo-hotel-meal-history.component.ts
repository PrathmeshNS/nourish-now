import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { History } from 'src/app/entity/History';
import { HistoryServiceService } from 'src/app/service/history-service.service';
import { NavbarClickService } from '../service/navbar-click.service';

export interface DonationHistory {
  srNo: number;
  hotelName: string;
  ngoName: string;
  date: string;
  time: string;
  type: 'Pickup' | 'Delivery';
}


@Component({
  standalone: false,
  selector: 'app-admin-ngo-hotel-meal-history',
  templateUrl: './admin-ngo-hotel-meal-history.component.html',
  styleUrls: ['./admin-ngo-hotel-meal-history.component.css']
})
export class AdminNgoHotelMealHistoryComponent {
  isDarkMode = false;
  history: History[] = [];
  searchQuery: string = '';


  constructor(
    private historyService: HistoryServiceService, 
    private router: Router,
    private navClick: NavbarClickService
  ) {
    this.checkUser()
  }

  ngOnInit() {
    this.getAllHistory();
    this.navClick.searchQuery$.subscribe(query => {
      this.searchQuery = query.toLowerCase();
    });
  }

  getFilteredHistory() {
    if (!this.searchQuery) return this.history;
    return this.history.filter(record => 
      record.hotelUsers?.name?.toLowerCase().includes(this.searchQuery) ||
      record.ngoUsers?.name?.toLowerCase().includes(this.searchQuery) ||
      record.typeOfProviding?.toLowerCase().includes(this.searchQuery)
    );
  }


  // Method to get CSS class based on type
  getTypeClass(type: string): string {
    return type.toLowerCase() === 'pickup' ? 'type-pickup' : 'type-delivery';
  }

  // Method to format date
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }


  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light');
  }

  private getAllHistory() {
    this.historyService.getAllHistory().subscribe({
      next:(value) =>{
        this.history = value;
      },
      error:(err) =>{
        console.log(err)
      },
    })
  }

  private checkUser() {
    if (sessionStorage.getItem("aId") == null) {
      this.router.navigate(['../login'])
    }
  }

}