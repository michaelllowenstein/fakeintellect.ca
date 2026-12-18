import { Component } from '@angular/core';
import { Bridge } from '../../ui/bridge';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, Bridge],
  templateUrl: './index.html',
})
export class Footer {
  currentYear = new Date().getFullYear();

  footerLinks = [
    { path: '/', label: 'Home' },
    { path: '/posts', label: 'All Writing' },
    { path: '/about', label: 'About' },
  ];
}
