import { Component, inject, OnInit } from '@angular/core';
import { HerosectionComponent } from "./components/herosection/herosection.component";
import { AboutusComponent } from "./components/aboutus/aboutus.component";
import { ServiceeComponent } from "./components/servicee/servicee.component";
import { SmartServiceeComponent } from "./components/smart-servicee/smart-servicee.component";
import { ContactComponent } from "./components/contact/contact.component";
import { AuthService } from '../../core/auth/services/auth.service';
import { NavbarComponent } from "../../layouts/main-layout/component/navbar/navbar.component";
import { FooterComponent } from "../../layouts/main-layout/component/footer/footer.component";

@Component({
  selector: 'app-home',
  imports: [HerosectionComponent, AboutusComponent, ServiceeComponent, SmartServiceeComponent, ContactComponent, NavbarComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
private readonly authService= inject(AuthService)
  ngOnInit(): void {
  this.authService.islogin=false;
  this.authService.login()
}
}
