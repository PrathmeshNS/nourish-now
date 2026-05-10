import { Component } from '@angular/core';
import { UserServiceService } from '../service/user-service.service';
import { Users } from '../entity/Users';
import { UserRole } from '../enums/UserRole';
import { ReviewStatus } from '../enums/ReviewStatus';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  userLogin: boolean = false;

  user: Users = {
    id: 0,
    name: '',
    email: '',
    password: '',
    address: '',
    registrationNo: '',
    dateOfJoining: '',
    contactNo: '',
    website: '',
    status: ReviewStatus.FALSE,
    role: UserRole.ADMIN,
    city: '',
    pincode: 0
  };


  showPassword: boolean = false;
  isLoading: boolean = false;

  constructor(private userservice: UserServiceService, private router: Router) { }

  onLogin(): void {
    if (this.user.email && this.user.password) {
      this.isLoading = true;

      this.userservice.getToken(this.user).subscribe({
        next: (value) => {
          console.log('User Next');
          this.userLogin = true;
          this.isLoading = false;
          alert('Login successful!!');
        },
        error: (err) => {
          console.log('User error', err);
          this.userLogin = false;
          this.isLoading = false;
          
          if (err.status === 401 && err.error && err.error.error === 'NOT_VERIFIED') {
            this.router.navigate(['/verification']);
          } else {
            alert('Invalid Username and Password!!');
          }
        },
      });
    }
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onForgotPassword(event: Event): void {
    event.preventDefault();
    console.log('Forgot password clicked');
    // Handle forgot password logic
    alert('Forgot password functionality would be implemented here');
  }

  onRegister(event: Event): void {
    event.preventDefault();
    console.log('Register clicked');
    this.router.navigate(['/']);
  }


}