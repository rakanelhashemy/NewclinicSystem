import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder,FormGroup,FormsModule,ReactiveFormsModule, Validators } from '@angular/forms';
import { AppointmentService } from './appointment.service';
import { Router, RouterLink } from "@angular/router";
import { Subscription } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../core/auth/services/auth.service';
import { NavbarnewComponent } from "../navbarnew/navbarnew.component";
import { FooterComponent } from "../../layouts/main-layout/component/footer/footer.component";

@Component({
  selector: 'app-appointment',
  imports: [ReactiveFormsModule, CommonModule, FormsModule, NavbarnewComponent, FooterComponent],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.css',
})
export class AppointmentComponent implements  OnInit{
 private readonly appointmentService = inject(AppointmentService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
 private readonly toastrService=inject(ToastrService)
 private readonly authService = inject(AuthService);
  // ===== State =====
  selectedDate: string = '';
  times: timetype[] = [];
  isLoading: boolean = false;
  bookingsub= new Subscription();
  bookingId:string=''
   islogging!:boolean
  // ===== Form =====
  bookingForm:FormGroup = this.fb.group({
    appointmentDate: ['', Validators.required],
    appointmentTime: ['', Validators.required],
    patientName: ['', [Validators.required , Validators.minLength(3)]],
    patientPhone: ['',[Validators.required, Validators.pattern(/^(\+20|0020|0)?1[0-25][0-9]{8}$/)]],
    notes: ['']
  });

  ngOnInit(): void {
     this.islogging =  this.authService.login()
         initFlowbite();
  }

  // ===== Events =====
  onDateChange(): void {
this.selectedDate=this.bookingForm.get('appointmentDate')?.value
    if (!this.selectedDate) {
      this.times = [];
      return;
    }

    this.isLoading = true;

    const formattedDate = new Date(this.selectedDate)
      .toISOString()
      .split('T')[0];

    this.appointmentService.getAvalibleTime(formattedDate).subscribe({
      next: (res) => {
        console.log(res);

        this.times = res?.data ?? [];
        this.isLoading = false;
      },

      error: (err) => {
        console.error('Error fetching times:', err);

        this.times = [];
        this.isLoading = false;
      }
    });
  }


    selectTime(time: string): void {
    this.bookingForm.patchValue({
      appointmentTime: time
    });
  }


submit()
{

  if(this.bookingForm.valid)
  {
 const formValue = this.bookingForm.value;
 let phone = formValue.patientPhone;

 if (phone.startsWith('0')) {
      phone = '+2' + phone; // 010 → +2010
    } else if (phone.startsWith('0020')) {
      phone = '+' + phone.slice(2); // 0020 → +20
    }

    const payload = {
  ...formValue,
  appointmentDate: new Date(formValue.appointmentDate).toISOString(),
 patientPhone:phone

};

if (this.bookingsub) {
  this.bookingsub.unsubscribe();
}
this.bookingsub=this.appointmentService.addBooking(payload).subscribe({
next:(res)=>
{
console.log(res);
this.bookingId= res.data.bookingId
this.router.navigate(['/payment', this.bookingId]);
this.toastrService.success(res.message ,"appointment",{closeButton:true ,progressBar:true})
},
error:(err)=>{
  console.log(err);
  this.toastrService.warning("تم حجز المعاد مسبقا" ,"appointment",{closeButton:true ,progressBar:true})
}
})
  }
  else{
      this.bookingForm.markAllAsTouched();
  }
}
signout(){
  localStorage.removeItem("Tokenclinic")
  this.authService.islogin=false
  this.islogging=false
}
}
