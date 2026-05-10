import { animate, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserServiceService } from '../../service/user-service.service';
import { Users } from '../../entity/Users';

interface NavigationTab {
  id: string;
  label: string;
  icon: string;
  notifications: number;
}

interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface MenuItem {
  label: string;
  icon: string;
  action: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'success' | 'warning' | 'info';
  read: boolean;
}


@Component({
  standalone: false,
  selector: 'app-ngo-navbar',
  templateUrl: './ngo-navbar.component.html',
  styleUrls: ['./ngo-navbar.component.css'],
  animations: [
    trigger('slideDown', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-10px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ])
    ])
  ]
})
export class NgoNavbarComponent {
  activeTab: string = 'add-meal';
  showUserMenu: boolean = false;
  showNotifications: boolean = false;
  hasNotifications: boolean = true;

  navigationTabs: NavigationTab[] = [
    { id: 'view-meal', label: 'View Meal', icon: 'add-meal', notifications: 0 },
    { id: 'history', label: 'History', icon: 'history', notifications: 0 },
    { id: 'hotel', label: 'Listed Hotel', icon: 'ngo', notifications: 0 },
    { id: 'booked', label: 'View Booked Meal', icon: 'orders', notifications: 0 }
  ];

  userProfile: UserProfile = {
    name: 'Loading...',
    email: 'loading@example.com',
    role: 'NGO',
    avatar: '' // Add avatar URL if available
  };

  userMenuItems: MenuItem[] = [
    { label: 'My Profile', icon: 'profile', action: 'profile' },
    { label: 'Settings', icon: 'settings', action: 'settings' },
    { label: 'Help & Support', icon: 'help', action: 'help' },
    { label: 'Logout', icon: 'logout', action: 'logout' }
  ];

  notifications: Notification[] = [];

  constructor(private router: Router, private userService: UserServiceService) { }

  ngOnInit(): void {
    this.updateNotificationStatus();
    this.fetchUserDetails();
  }

  fetchUserDetails(): void {
    const id = sessionStorage.getItem('nId');
    if (id) {
      this.userService.getUserById(Number(id)).subscribe({
        next: (user: Users) => {
          this.userProfile = {
            name: user.name,
            email: user.email,
            role: 'NGO',
            avatar: ''
          };
        },
        error: (err) => console.error('Failed to load user details', err)
      });
    }
  }

  setActiveTab(tabId: string): void {
    this.activeTab = tabId;
    this.closeDropdowns();

    // Handle tab navigation logic here
    console.log('Navigating to tab:', tabId);
    this.navigateUser(tabId)
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
    this.showNotifications = false;
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
    this.showUserMenu = false;
  }

  closeDropdowns(): void {
    this.showUserMenu = false;
    this.showNotifications = false;
  }

  handleMenuAction(action: string): void {
    this.closeDropdowns();

    switch (action) {
      case 'profile':
        console.log('Navigate to profile');
        this.router.navigate(['/profile']);
        break;
      case 'settings':
        console.log('Navigate to settings');
        this.router.navigate(['/settings']);
        break;
      case 'help':
        console.log('Navigate to help');
        this.router.navigate(['/help']);
        break;
      case 'logout':
        this.handleLogout();
        break;
      default:
        console.log('Unknown action:', action);
    }
  }

  markAsRead(notificationId: string): void {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      this.updateNotificationStatus();
    }
  }

  markAllAsRead(): void {
    this.notifications.forEach(notification => {
      notification.read = true;
    });
    this.updateNotificationStatus();
  }

  private updateNotificationStatus(): void {
    this.hasNotifications = this.notifications.some(n => !n.read);
  }

  private handleLogout(): void {
    if (confirm('Are you sure you want to logout?')) {
      console.log('Logging out...');
      sessionStorage.clear();
      this.router.navigate(['/login']);
    }
  }

  private navigateUser(value: string) {
    switch (value) {
      case 'view-meal':
        console.log('Navigate to hotel');
        this.router.navigate(['./ngo']);
        break;
      case 'history':
        console.log('Navigate to history');
        this.router.navigate(['./ngo/history']);
        break;
      case 'hotel':
        console.log('Navigate to Listed-ngo');
        this.router.navigate(['./ngo/listed-hotel']);
        break;
      case 'booked':
        console.log('Navigate to View ordder');
        this.router.navigate(['./ngo/view-booked-meal']);
        break;
      default:
        console.log('Unknown action:', value);
    }
  }
}