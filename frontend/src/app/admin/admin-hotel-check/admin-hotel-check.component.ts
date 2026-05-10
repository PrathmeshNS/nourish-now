import { Component, OnInit } from "@angular/core"
import { NavbarClickService } from "../service/navbar-click.service";
import { UserServiceService } from "src/app/service/user-service.service";
import { Users } from "src/app/entity/Users";
import { Router } from "@angular/router";

@Component({
  standalone: false,
  selector: 'app-admin-hotel-check',
  templateUrl: './admin-hotel-check.component.html',
  styleUrls: ['./admin-hotel-check.component.css'],
})
export class AdminHotelCheckComponent implements OnInit {
  isDarkMode = false;
  verified: boolean = true;
  myLink: string = ''

  private hotelUser: Users[] = [];
  verifiedHotelList: Users[] = [];
  unVerifiedHotelList: Users[] = [];
  searchQuery: string = '';

  constructor(private navClick: NavbarClickService, private userService: UserServiceService,private router:Router) {
    this.checkUser()
  }

  ngOnInit() {
    this.checkNavbarClick()
    this.getAllhotel()
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light');
  }

  private checkNavbarClick() {
    this.navClick.linkData$.subscribe({
      next: (value) => {
        this.myLink = value;
      },
    })
    this.navClick.subLinkData$.subscribe({
      next: (value) => {
        this.myLink += value
        this.changeCard(this.myLink)
        this.myLink = ""
      },
    })
    this.navClick.searchQuery$.subscribe({
      next: (query) => {
        this.searchQuery = query.toLowerCase();
      }
    });
  }

  private changeCard(linkDataValue: String) {
    if (linkDataValue === "HotelVerified" ) {
      this.verified = true
    }
    else {
      this.verified = false
    }
  }

  private getAllhotel() {
    this.userService.getAllHotel().subscribe({
      next: (value) => {
        this.hotelUser = value;
        this.processHotels();
      },
      error: (err) => {
        console.error('Error fetching hotels', err);
      }
    })
  }

  private processHotels() {
    this.verifiedHotelList = this.hotelUser.filter(hotel => hotel.status.toString() === 'TRUE');
    this.unVerifiedHotelList = this.hotelUser.filter(hotel => hotel.status.toString() === 'FALSE');
  }

  getAllVerfiedHotel() {
    if (!this.searchQuery) return this.verifiedHotelList;
    return this.verifiedHotelList.filter(hotel => 
      hotel.name?.toLowerCase().includes(this.searchQuery) ||
      hotel.city?.toLowerCase().includes(this.searchQuery) ||
      hotel.registrationNo?.toLowerCase().includes(this.searchQuery)
    );
  }

  getAllUnVerfiedHotel() {
    if (!this.searchQuery) return this.unVerifiedHotelList;
    return this.unVerifiedHotelList.filter(hotel => 
      hotel.name?.toLowerCase().includes(this.searchQuery) ||
      hotel.city?.toLowerCase().includes(this.searchQuery) ||
      hotel.registrationNo?.toLowerCase().includes(this.searchQuery)
    );
  }

  private checkUser() {
    if (sessionStorage.getItem("aId") == null) {
      this.router.navigate(['../login'])
    }
  }
}