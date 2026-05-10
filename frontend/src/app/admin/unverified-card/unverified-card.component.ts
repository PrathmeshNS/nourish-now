import { Component, Input } from "@angular/core"
import { Users } from "src/app/entity/Users";
import { UserServiceService } from "src/app/service/user-service.service";

interface CardData {
  id: string;
  registrationNo: string;
  name:string
  email: string;
  contactNo: string;
  fullAddress: string;
  city: string;
  pincode: string;
  dateOfJoining: string;
}

@Component({
  standalone: false,
  selector: 'app-unverified-card',
  templateUrl: './unverified-card.component.html',
  styleUrls: ['./unverified-card.component.css']
})
export class UnverifiedCardComponent {
  @Input() unVerifiedUser: Users[] = [];

  constructor(private userService: UserServiceService) {}

  trackByFn(index: number, item: Users): number {
    return item.id;
  }

  acceptRequest(id: number) {
    this.userService.approveUser(id).subscribe({
      next: () => {
        alert('User approved successfully');
        this.unVerifiedUser = this.unVerifiedUser.filter(user => user.id !== id);
      },
      error: (error) => {
        console.error('Approve failed', error);
        alert('Failed to approve user.');
      }
    });
  }

  declineRequest(id: number) {
    this.userService.rejectUser(id).subscribe({
      next: () => {
        alert('User rejected successfully');
        this.unVerifiedUser = this.unVerifiedUser.filter(user => user.id !== id);
      },
      error: (error) => {
        console.error('Reject failed', error);
        alert('Failed to reject user.');
      }
    });
  }
}