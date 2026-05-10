import { Component, Input, Output, EventEmitter } from "@angular/core"
import { Users } from "src/app/entity/Users";

interface CardData {
  id: string;
  registrationNo: string;
  email: string;
  contactNo: string;
  fullAddress: string;
  city: string;
  pincode: string;
  dateOfJoining: string;
}

@Component({
  standalone: false,
  selector: 'app-verified-card',
  templateUrl: './verified-card.component.html',
  styleUrls: ['./verified-card.component.css']
})
export class VerifiedCardComponent {

  @Input() verifiedUser: Users[] = [];



  trackByFn(index: number, item: Users): number {
    return item.id;
  }

  acceptRequest(id: string) {
    console.log('Accepting request:', id);
    // Implement accept logic
  }

  declineRequest(id: string) {
    console.log('Declining request:', id);
    // Implement decline logic
  }
}