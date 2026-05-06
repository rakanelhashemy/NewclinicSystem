import { Component, inject } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { AuthService } from '../../core/auth/services/auth.service';
import { Subscription } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  imports: [RouterLink ,ReactiveFormsModule ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
    private readonly router=  inject(Router);
    private readonly authService=  inject(AuthService)
     private readonly toastrService=  inject(ToastrService)
    registersub= new Subscription();
    loading =false;
 show=false;
  show2=false

 registerForm: FormGroup = new FormGroup({
      fullName :new FormControl("" ,[Validators.required,Validators.minLength(3)  , Validators.maxLength(150) ] ),
      email:new  FormControl("" ,  [Validators.required,Validators.email]),
      phoneNumber:new  FormControl("" ,[Validators.required, Validators.pattern(/^(\+20|0020)?1[0-25][0-9]{8}$/)] ),
      password:new FormControl("" , [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)]),
      repassword :new  FormControl("" ,  [Validators.required]),
      checkbox :new  FormControl("" ,  [Validators.requiredTrue])
  },
  {
   validators: [this.confirmPassword],
    updateOn:"blur"
  } ) ;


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

isShow2(ref:HTMLInputElement)
{
  if(this.show2)
{ 
  ref.type="password"
 this.show2=!this.show2
}
else{
 
    ref.type="text"
 this.show2=!this.show2
}
}


  confirmPassword( group:AbstractControl)
  {
    const passowrd =group.get("password")?.value;
     const repassowrd =group.get("repassword")?.value;
     if(passowrd !==repassowrd && repassowrd!=="")
     {
      group.get("repassword")?.setErrors({mismatch:true})
      return {mismatch:true}
     }
     return null;
  }



  submitTheForm(){

if(this.registerForm.valid)
{
this.registersub.unsubscribe()

this.loading =true
 this.registersub= this.authService.signUp(this.registerForm.value).subscribe({

 next: (res)=>{
     this.toastrService.success("register success Login your account")

 console.log(res.data);
 

  this.router.navigate(["/login"])
 },

 
 error:(err)=>{
 this.toastrService.error("invalid data use correct information")

  // console.log(err);
   this.loading=false;
 },

complete:()=>{
  this.loading=false;
}


  })



}
else{
  this.registerForm.markAllAsTouched();
}
}
}
