import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../core/customer-service';
import { Customer } from '../../models/customer.model';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './customer-add.component.html',
  styleUrls: ['./customer-add.component.css']
})
export class CustomerAddComponent {

  customer: Customer = {
    customerType: 'Individual',
    firstName: '',
    lastName: '',
    displayName: '',
    email: '',
    mobile: '',
    status: 'Active'
  };

  constructor(
    private service: CustomerService,
    private router: Router
  ) {}

  saveCustomer() {
    console.log(this.customer); 
    this.service.addCustomer(this.customer).subscribe(() => {
      this.router.navigate(['/customers']);
    });
  }
}
