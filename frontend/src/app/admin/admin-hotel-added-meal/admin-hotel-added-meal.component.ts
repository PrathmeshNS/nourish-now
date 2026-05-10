import { Component, Inject, Renderer2, type OnInit, } from "@angular/core"
import { Router } from "@angular/router";
import { AvailableFood } from "src/app/entity/AvailableFood";
import { AvailableFoodServiceService } from "src/app/service/available-food-service.service";
import { NavbarClickService } from "../service/navbar-click.service";

@Component({
  standalone: false,
  selector: 'app-admin-hotel-added-meal',
  templateUrl: './admin-hotel-added-meal.component.html',
  styleUrls: ['./admin-hotel-added-meal.component.css']
})
export class AdminHotelAddedMealComponent implements OnInit {

  isDarkMode = false;
  availableFood: AvailableFood[] = [];
  hotels: any[] = [];
  searchQuery: string = '';

  constructor(
    private availableFoodService: AvailableFoodServiceService, 
    private router: Router,
    private navClick: NavbarClickService
  ) {
    this.checkUser();
  }

  ngOnInit() {
    this.getAllAvailableFood();
    this.navClick.searchQuery$.subscribe(query => {
      this.searchQuery = query.toLowerCase();
    });
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light');
  }


  getAllAvailableFood() {
    this.availableFoodService.getAvailableFood().subscribe({
      next: (value) => {
        this.availableFood = value;
        this.hotels = this.availableFood.map(food => ({
          name: food.hotelUsers?.name || 'Unknown Hotel',
          status: 'Available Now',
          foodItems: [
            { category: 'Food Items', items: Array.isArray(food.foodItem) ? food.foodItem.join(', ') : food.foodItem }
          ],
          servingCapacity: `${food.approxPersonCanEat} people`,
          freshness: food.typeOfProviding,
          contact: food.hotelUsers?.contactNo || 'N/A',
          location: `${food.hotelUsers?.address || ''}, ${food.hotelUsers?.city || ''}`
        }));
      },
      error: (err) => {
        console.log(err)
      },
    })
  }

  getFilteredHotels() {
    if (!this.searchQuery) return this.hotels;
    return this.hotels.filter(hotel => 
      hotel.name.toLowerCase().includes(this.searchQuery) ||
      hotel.location.toLowerCase().includes(this.searchQuery)
    );
  }

  private checkUser() {
    if (sessionStorage.getItem("aId") == null) {
      this.router.navigate(['../login'])
    }
  }
}