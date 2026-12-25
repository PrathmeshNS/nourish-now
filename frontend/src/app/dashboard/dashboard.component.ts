import { Component } from '@angular/core';
import { trigger, transition, style, animate, keyframes } from '@angular/animations';
import { UserServiceService } from '../service/user-service.service';

interface Activity {
  name: string;
  action: string;
  details: string;
  time: string;
  avatar: string;
  foodImage: string;
  type: string;
  typeIcon: string;
}

@Component({
  standalone: false,
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  animations: [
    trigger('slideInLeft', [
      transition(':enter', [
        style({ transform: 'translateX(-100%)', opacity: 0 }),
        animate('0.6s ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ]),
    trigger('slideInUp', [
      transition(':enter', [
        style({ transform: 'translateY(100%)', opacity: 0 }),
        animate('0.6s ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('0.6s ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ]),
    trigger('fadeInUp', [
      transition(':enter', [
        style({ transform: 'translateY(30px)', opacity: 0 }),
        animate('0.5s ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ])
    ]),
    trigger('bounceIn', [
      transition(':enter', [
        animate('0.8s ease-in-out', keyframes([
          style({ transform: 'scale(0)', opacity: 0, offset: 0 }),
          style({ transform: 'scale(1.2)', opacity: 0.8, offset: 0.6 }),
          style({ transform: 'scale(1)', opacity: 1, offset: 1 })
        ]))
      ])
    ]),
    trigger('slideInFromRight', [
      transition(':enter', [
        style({ transform: 'translateX(50px)', opacity: 0 }),
        animate('0.4s ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('0.3s ease-in', style({ opacity: 1 }))
      ])
    ])
  ]
})
export class DashboardComponent {

  // Animated counters
  animatedNgoCount: number = 0;
  animatedHotelCount: number = 0;
  animatedDonorCount: number = 0;

  // Target values
  ngoCount: number = 0;
  hotelCount: number = 0;
  donorCount: number = 0;

  // Impact data
  todayMeals: number = 0;
  peopleFed: number = 0;
  wasteReduced: number = 0;

  // Visual elements
  floatingFoods: string[] = ['🍛', '🍞', '🥗', '🍎', '🥘', '🍲'];
  peopleArray: number[] = Array.from({ length: 10 }, (_, i) => i);

  hearts = [
    { delay: '0s', left: '10%', size: '1rem' },
    { delay: '1s', left: '20%', size: '1.5rem' },
    { delay: '2s', left: '30%', size: '1rem' },
    { delay: '3s', left: '40%', size: '1.2rem' },
    { delay: '4s', left: '50%', size: '1rem' },
    { delay: '5s', left: '60%', size: '1.3rem' },
    { delay: '6s', left: '70%', size: '1rem' },
    { delay: '7s', left: '80%', size: '1.4rem' },
    { delay: '8s', left: '90%', size: '1rem' }
  ];

  liveActivities: Activity[] = [];

  constructor(private userService: UserServiceService) { }

  ngOnInit(): void {
    this.loadRealPartnerCounts();
  }

  private loadRealPartnerCounts(): void {
    this.userService.getNoOfActiveNgo().subscribe({
      next: count => {
        this.ngoCount = count;
        this.animateCounters();
      }
    });
    this.userService.getNoOfActiveHotel().subscribe({
      next: count => {
        this.hotelCount = count;
        this.donorCount = count;
        this.animateCounters();
      }
    });
  }

  animateCounters(): void {
    // Animate NGO count
    const ngoInterval = setInterval(() => {
      if (this.animatedNgoCount < this.ngoCount) {
        this.animatedNgoCount += Math.ceil((this.ngoCount - this.animatedNgoCount) / 10);
      } else {
        clearInterval(ngoInterval);
      }
    }, 50);

    // Animate Hotel count
    const hotelInterval = setInterval(() => {
      if (this.animatedHotelCount < this.hotelCount) {
        this.animatedHotelCount += Math.ceil((this.hotelCount - this.animatedHotelCount) / 10);
      } else {
        clearInterval(hotelInterval);
      }
    }, 60);

    // Animate Donor count
    const donorInterval = setInterval(() => {
      if (this.animatedDonorCount < this.donorCount) {
        this.animatedDonorCount += Math.ceil((this.donorCount - this.animatedDonorCount) / 10);
      } else {
        clearInterval(donorInterval);
      }
    }, 70);
  }

  joinAsNGO(): void {
    alert('Redirecting to NGO registration...');
  }

  joinAsRestaurant(): void {
    alert('Redirecting to hotel registration...');
  }
}