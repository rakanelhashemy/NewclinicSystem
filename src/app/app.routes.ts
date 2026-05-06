import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { LoginComponent } from './features/login/login.component';
import { RegisterComponent } from './features/register/register.component';
import { HomeComponent } from './features/home/home.component';
import { guestGuard } from './core/auth/guards/guest-guard';
import { authGuard } from './core/auth/guards/auth-guard';
import { ForgetPasswordComponent } from './features/forget-pages/forget-password/forget-password.component';
import { VerificationCodeComponent } from './features/forget-pages/verification-code/verification-code.component';
import { SetpasswordComponent } from './features/forget-pages/setpassword/setpassword.component';
import { AppointmentComponent } from './features/appointment/appointment.component';
import { PaymentComponent } from './features/appointment/payment/payment/payment.component';
import { FeedbackComponent } from './features/feedback/feedback.component';
import { MedicalrecordComponent } from './features/medicalrecord/medicalrecord.component';
import { PastrecordComponent } from './features/pastrecord/pastrecord.component';
import { MedicalhestoryComponent } from './features/medicalhestory/medicalhestory.component';
import { ProfileComponent } from './features/profile/profile.component';

export const routes: Routes = [
{path:"" , redirectTo:"home" , pathMatch: "full"},

{
    path:"",
     component:AuthLayoutComponent ,
     canActivate:[guestGuard],
      children:[
{path:"login" , component:LoginComponent , title:"Login Page", },
{path:"register" , component:RegisterComponent ,title:"Register Page", },
{path:"forgetPassword" , component:ForgetPasswordComponent ,title:"forgetPassword Page", },
{path:"verification" , component:VerificationCodeComponent ,title:"verification Page", },
{path:"setpassword" , component:SetpasswordComponent ,title:"setpassword Page", },
{path:"home" ,component:HomeComponent ,title:"Home"},
]
},



{
     path :"" , component: MainLayoutComponent
     ,
canActivate:[authGuard]     
     ,children:[
          {path:"appointment" ,component:AppointmentComponent ,title:"Appointment Page"},
{path:"payment/:id" ,component:PaymentComponent ,title:"Payment Page"},
{path:"feedback" ,component:FeedbackComponent ,title:"feedback Page"},
{path:"profile" ,component:ProfileComponent ,title:"Profile Page"},

{path:"medical" ,component:MedicalrecordComponent ,title:"medicalRecord Page",children:[
     { path: "", redirectTo: "pastrecord", pathMatch: "full" },
     {path:"pastrecord" ,component:PastrecordComponent ,title:"oldrecord Page"},
 {path:"medicalhistory" ,component:MedicalhestoryComponent ,title:"Medical History Page"},
]}
]}
,

];
