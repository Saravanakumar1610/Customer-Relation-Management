import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CustomerService } from '../../core/customer-service';
import { Customer } from '../../models/customer.model';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './customer-view.component.html',
  styleUrls: ['./customer-view.component.css']
})
export class CustomerViewComponent implements OnInit {

  customer!: Customer;

  constructor(
    private route: ActivatedRoute,
    private service: CustomerService
  ) {}

ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));

  this.service.getById(id).subscribe({
    next: res => this.customer = res,
    error: err => console.error(err)
  });
}
}
