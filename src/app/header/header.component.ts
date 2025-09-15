import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';


import { AuthService } from '../services/auth.service';
import { CommonModule, NgIf } from '@angular/common';


@Component({
  selector: 'app-header',
  imports: [RouterLink, NgIf, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {

  constructor(public authService: AuthService){}
}
