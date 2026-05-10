import { Component, Inject, OnInit, Renderer2 } from '@angular/core';
import { NavbarClickService } from '../service/navbar-click.service';
import { UserServiceService } from 'src/app/service/user-service.service';
import { Users } from 'src/app/entity/Users';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-admin-ngo-check',
  templateUrl: './admin-ngo-check.component.html',
  styleUrls: ['./admin-ngo-check.component.css']
})
export class AdminNgoCheckComponent implements OnInit {
  isDarkMode = false;
  verified: boolean = true;
  myLink: string = ""

  private ngoUser: Users[] = [];
  verifiedNgoList: Users[] = [];
  unVerifiedNgoList: Users[] = [];
  searchQuery: string = '';

  constructor(private navClick: NavbarClickService, private userService: UserServiceService, private router:Router) {
    this.checkUser();
  }

  ngOnInit() {
    this.checkNavbarClick();
    this.getAllNgo();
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
        this.myLink += value;
        this.changeCard(this.myLink);
        this.myLink = "";
      },
    })
    this.navClick.searchQuery$.subscribe({
      next: (query) => {
        this.searchQuery = query.toLowerCase();
      }
    });
  }

  private changeCard(linkDataValue: String) {
    if (linkDataValue === "NgoVerified") {
      this.verified = true;
    }
    else {
      this.verified = false;
    }
  }

  private getAllNgo() {
    this.userService.getAllNgo().subscribe({
      next: (value) => {
        this.ngoUser = value;
        this.processNgos();
      },
      error: (err) => {
        console.error(err);
      },
    })
  }

  private processNgos() {
    this.verifiedNgoList = this.ngoUser.filter(ngo => ngo.status.toString() === 'TRUE');
    this.unVerifiedNgoList = this.ngoUser.filter(ngo => ngo.status.toString() === 'FALSE');
  }

  getAllVerifiedNgo() {
    if (!this.searchQuery) return this.verifiedNgoList;
    return this.verifiedNgoList.filter(ngo => 
      ngo.name?.toLowerCase().includes(this.searchQuery) ||
      ngo.city?.toLowerCase().includes(this.searchQuery) ||
      ngo.registrationNo?.toLowerCase().includes(this.searchQuery)
    );
  }

  getAllUnVerifiedNgo() {
    if (!this.searchQuery) return this.unVerifiedNgoList;
    return this.unVerifiedNgoList.filter(ngo => 
      ngo.name?.toLowerCase().includes(this.searchQuery) ||
      ngo.city?.toLowerCase().includes(this.searchQuery) ||
      ngo.registrationNo?.toLowerCase().includes(this.searchQuery)
    );
  }

  private checkUser() {
    if (sessionStorage.getItem("aId") == null) {
      this.router.navigate(['../login']);
    }
  }
}