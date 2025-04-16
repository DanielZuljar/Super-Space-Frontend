// admin-panel.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { LoginService } from '../../shared/services/login.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-admin-panel',
  templateUrl: './admin-panel.component.html',
  imports: [
    NgIf
  ],
  styleUrls: ['./admin-panel.component.scss']
})
export class AdminPanelComponent implements OnInit {
  loginService = inject(LoginService);

  ngOnInit(): void {
    if (!this.loginService.getIsAdmin()()) {
      alert("You are not authorized to view this page.");
      window.location.href = '/';
    }
  }
}
