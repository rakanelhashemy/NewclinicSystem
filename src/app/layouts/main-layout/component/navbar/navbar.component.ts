import { AfterViewInit, Component, ElementRef, HostListener, inject, OnInit, ViewChild } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../../../core/auth/services/auth.service';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent   implements OnInit ,AfterViewInit {

  private readonly  router= inject(Router)

 ngOnInit(): void {
   this.islogging =  this.authService.login()
     initFlowbite();
 }

 
  @ViewChild('accountBtn') accountBtn!: ElementRef<HTMLButtonElement>;

  ngAfterViewInit(): void {
    this.accountBtn.nativeElement.click();

    initFlowbite();
  }






  private readonly authService= inject(AuthService)

 islogging!:boolean



  activeSection = 'homee';


sections = ['homee', 'aboutus', 'services', 'contactus'];



scrollTo(sectionId: string) {
  const el = document.getElementById(sectionId);

  if (el) {
    const offset = 50; // عدّلها حسب ارتفاع الـ navbar
    const top = el.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top,
      behavior: 'smooth'
    });
  }
}

@HostListener('window:scroll', [])
onScroll() {
  const scrollPosition = window.scrollY + 200; // حساسية التغيير

  for (let id of this.sections) {
    const el = document.getElementById(id);

    if (!el) continue;

    const top = el.offsetTop;
    const bottom = top + el.offsetHeight;

    if (scrollPosition >= top && scrollPosition < bottom) {
      this.activeSection = id;
    }
  }
}

signout(){
  localStorage.removeItem("Tokenclinic")
  this.authService.islogin=false
  this.islogging=false
this.router.navigate(['/login'])
}
}
