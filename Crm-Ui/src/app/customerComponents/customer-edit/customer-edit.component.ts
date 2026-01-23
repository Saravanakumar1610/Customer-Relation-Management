import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from '../../core/customer-service';
import { Customer } from '../../models/customer.model';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-edit.component.html',
  styleUrls: ['./customer-edit.component.css']
})
export class CustomerEditComponent implements OnInit {

  id!: number;
  customer: Customer = {} as Customer;

  constructor(
    private route: ActivatedRoute,
    private service: CustomerService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(this.id).subscribe(res => {
      this.customer = res;
    });
  }

  updateCustomer() {
    this.service.updateCustomer(this.id, this.customer).subscribe(() => {
      this.router.navigate(['/customers']);
    });
  }

goBack() {
  this.router.navigate(['/customers']);
}

}
