import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../core/auth/services/auth.service';
import { initFlowbite } from 'flowbite';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navbarnew',
  imports: [RouterLink],
  templateUrl: './navbarnew.component.html',
  styleUrl: './navbarnew.component.css',
})
export class NavbarnewComponent implements OnInit ,AfterViewInit{
 private readonly authService = inject(AuthService);
    islogging!:boolean
signout(){
  localStorage.removeItem("Tokenclinic")
  this.authService.islogin=false
  this.islogging=false
}

  ngOnInit(): void {
     this.islogging =  this.authService.login()
         initFlowbite();
  }
  ngAfterViewInit() {
  initFlowbite();
}

}
