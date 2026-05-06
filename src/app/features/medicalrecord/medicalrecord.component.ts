import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { NavbarnewComponent } from "../navbarnew/navbarnew.component";
import { FooterComponent } from "../../layouts/main-layout/component/footer/footer.component";

@Component({
  selector: 'app-medicalrecord',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive, NavbarnewComponent, FooterComponent],
  templateUrl: './medicalrecord.component.html',
  styleUrl: './medicalrecord.component.css',
})
export class MedicalrecordComponent implements OnInit {
 username!:string
ngOnInit(): void {
  this.username = JSON.parse(localStorage.getItem('userclinic') || '{}')?.fullName
    ?.split(' ')
    ?.slice(0, 2)
    ?.map((word: string) => word.charAt(0))
    ?.join(' ') || '';
}


}
