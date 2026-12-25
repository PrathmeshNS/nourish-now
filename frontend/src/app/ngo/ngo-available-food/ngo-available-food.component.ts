import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { AvailableFood } from 'src/app/entity/AvailableFood';
import { TemporaryMealBookingDetails } from 'src/app/entity/TemporaryMealBookingDetails';
import { Users } from 'src/app/entity/Users';
import { MealBookingStatus } from 'src/app/enums/MealBookingStatus';
import { ReviewStatus } from 'src/app/enums/ReviewStatus';
import { UserRole } from 'src/app/enums/UserRole';
import { AvailableFoodServiceService } from 'src/app/service/available-food-service.service';
import { TemporaryMealDetailsServiceService } from 'src/app/service/temporary-meal-details-service.service';

export interface TemporaryMealBookingDetailsTemp{
  mealBookingStatus: MealBookingStatus.HOLDING,
  food: AvailableFood,
    ngoUsers: Users
}

@Component({
  standalone: false,
  selector: 'app-ngo-available-food',
  templateUrl: './ngo-available-food.component.html',
  styleUrls: ['./ngo-available-food.component.css']
})
export class NgoAvailableFoodComponent {

  availableFood: AvailableFood[] = []

  private userDetails: Users = {
    id: 0,
    name: '',
    email: '',
    password: '',
    address: '',
    registrationNo: '',
    dateOfJoining: '',
    contactNo: '',
    website: '',
    city: '',
    pincode: 0,
    role: UserRole.NGO,
    status: ReviewStatus.TRUE
  };

  isLoading: boolean = false;

  constructor(private availableFoodService: AvailableFoodServiceService, private temporaryMealService: TemporaryMealDetailsServiceService, private router: Router) {
    this.getAllAvailableFood()
    this.checkUser()
  }

  requestFood(index: number): void {
    this.isLoading = true;
    const ngoId = JSON.parse(sessionStorage.getItem("nId")!);

    if (ngoId != null)
      this.userDetails.id = Number.parseInt(ngoId);
    const temporaryMeal: TemporaryMealBookingDetailsTemp = {
      mealBookingStatus: MealBookingStatus.HOLDING,
      food: this.availableFood[index],
      ngoUsers: this.userDetails
    }

    this.temporaryMealService.addTemporaryMeal(temporaryMeal).subscribe({
      next: (value) => {
        console.log("from Next : ", value)
        this.isLoading = false;
        alert(`Food request submitted successfully! ${this.availableFood[index].hotelUsers.name} will contact you soon.`);
      },
      error: (err) => {
        console.log("from Error : ", err)
        this.isLoading = false;
        alert('Unable to submit the food request.');
      },
    })
  }

  getAllAvailableFood() {
    this.availableFoodService.getAvailableFood().subscribe({
      next: (value) => {
        this.availableFood = value;
        console.log(this.availableFood)
      },
      error: (err) => {
        console.log("Erro  : ", err)
      },
    })
  }

  private checkUser() {
    if (sessionStorage.getItem("nId") == null) {
      this.router.navigate(['../login'])
    }
  }
}