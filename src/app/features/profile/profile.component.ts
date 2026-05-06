import { Component, OnInit } from '@angular/core';
import { NavbarnewComponent } from "../navbarnew/navbarnew.component";
import { FooterComponent } from "../../layouts/main-layout/component/footer/footer.component";

@Component({
  selector: 'app-profile',
  imports: [NavbarnewComponent, FooterComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent  implements OnInit{
   user:profile={}as profile
ngOnInit(): void {
  this.user.id= JSON.parse(localStorage.getItem("userclinic")!)?.id
  this.user.fullName= JSON.parse(localStorage.getItem("userclinic")!)?.fullName
   this.user.email= JSON.parse(localStorage.getItem("userclinic")!)?.email
}
 
copyId() {
    navigator.clipboard.writeText(this.user.id);
    
  }
}
