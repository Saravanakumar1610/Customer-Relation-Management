import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CustomerService } from '../../core/customer-service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-add.component.html',
  styleUrls: ['./customer-add.component.css']

})
export class CustomerAddComponent {


  customer = {
    name: '',
    company: '',
    email: '',
    phone: '',
    status: ''
  };

  constructor(private service: CustomerService, private router: Router) {}
saveCustomer() {
  this.service.addCustomer(this.customer).subscribe({
    next: () => this.router.navigate(['/customers']),
    error: err => console.error(err)
  });
}

  cancelCustomer() {
    this.router.navigate(['/customers/add'])
  }
}
