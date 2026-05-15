import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-address-book',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './address-book.component.html',
})
export class AddressBookComponent {
  addresses = [
    {
      id: 1,
      name: 'Md Rimel',
      phone: '+88015-88888-9999',
      address: '111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.',
      isDefault: true,
    },
    {
      id: 2,
      name: 'Salim Ahmed',
      phone: '+88017-11111-2222',
      address: 'Kingston, 5236, United State',
      isDefault: false,
    },
  ];

  deleteAddress(id: number) {
    this.addresses = this.addresses.filter((a) => a.id !== id);
  }
}
