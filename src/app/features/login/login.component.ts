import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/auth/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [RouterLink ,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
 private readonly router=  inject(Router);
    private readonly authService=  inject(AuthService)
        private readonly toastrService=  inject(ToastrService)
    registersub= new Subscription();
    loading =false;
    show=false;
  loginForm: FormGroup = new FormGroup({
      email:new  FormControl("" ,  [Validators.required,Validators.email]),
      password:new FormControl("" , [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#@$!%*?&]).{8,}$/)]),
  },
  {
    updateOn:"blur"
  } ) ;


    submitTheForm(){

if(this.loginForm.valid)
{
this.registersub.unsubscribe()

this.loading =true
 this.registersub= this.authService.signIp(this.loginForm.value).subscribe({

 next: (res)=>{
  localStorage.setItem("Tokenclinic",res.data.token )
    localStorage.setItem("userclinic",JSON.stringify(res.data) )
 console.log(res);
    this.router.navigate(['/home']); 
    this.authService.islogin=true
    this.toastrService.success(res.message)
  },

 
 error:(err)=>{
 this.toastrService.error("invalid  email-password  is not correct")
   this.loading=false;
 },

complete:()=>{
  this.loading=false;
}

  })



}
else{
  this.loginForm.markAllAsTouched();
  
}
}


isShow(ref:HTMLInputElement)
{
  if(this.show)
{
  ref.type="password"
 this.show=!this.show
}
else{
    ref.type="text"
 this.show=!this.show
}
}

}
