import { Component, inject } from '@angular/core';

import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/services/auth.service';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-setpassword',
  imports: [ReactiveFormsModule],
  templateUrl: './setpassword.component.html',
  styleUrl: './setpassword.component.css',
})
export class SetpasswordComponent {
    private readonly router=  inject(Router);
    private readonly authService=  inject(AuthService)
      savedCode: string = '';
   savedEmail: string = '';
ngOnInit() {
  const data = history.state || {};
  console.log(data.code);
  console.log(data.email);
  this.savedEmail = data.email || '';
  this.savedCode = data.code || '';
}
  

    loading =false;
 show=false;
  show2=false
  forgetsub= new Subscription();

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

 setnewpassword: FormGroup = new FormGroup({
     
      password:new FormControl("" , [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)]),
      repassword :new  FormControl("" ,  [Validators.required]),
  },
  {
   validators: [this.confirmPassword],
    updateOn:"blur"
  } ) ;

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
submit() {
  const payload = {
    Email: this.savedEmail,
    Code: this.savedCode,
    NewPassword: this.setnewpassword.get('password')?.value
  };

  if (this.setnewpassword.valid) {

    if (this.forgetsub) {
      this.forgetsub.unsubscribe();
    }

    this.loading = true;

    this.forgetsub = this.authService.resetPassword(payload).subscribe({
      next: (res) => {
        console.log('Success:', res);
     this.router.navigate(['login'])
      },
      error: (err) => {
        console.error('Error:', err);

      },
      complete: () => {
             this.loading = false;
      }
    });

  } else {
    this.setnewpassword.markAllAsTouched();
    this.loading = false;
  }
}}
