import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { Customer } from '../../models/customer.model';
import { CustomerService } from '../../core/customer-service';

@Component({
  standalone: true,
  selector: 'app-customer-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.css']
})
export class CustomerListComponent implements OnInit {

  customers: Customer[] = [];
  view: 'list' | 'grid' = 'list';

  constructor(
    private service: CustomerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    this.service.getCustomers().subscribe({
      next: res => this.customers = res,
      error: err => console.error(err)
    });
  }

  deleteCustomer(id: number) {
    if (confirm('Delete customer?')) {
      this.service.deleteCustomer(id).subscribe(() => {
        this.loadCustomers();
      });
    }
  }

  // ✅ ONLY NAVIGATION HERE
  editCustomer(id: number) {
    this.router.navigate(['/customers/edit', id]);
  }

viewCustomer(id: number) {
  this.router.navigate(['/customers/view', id]);
}


}
