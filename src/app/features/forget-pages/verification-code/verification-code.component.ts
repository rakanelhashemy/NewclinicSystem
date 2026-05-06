import { Component, OnInit, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-verification-code',
  imports: [ReactiveFormsModule],
templateUrl: './verification-code.component.html',
  styleUrl: './verification-code.component.css',
})
export class VerificationCodeComponent implements OnInit {

  
  savedCode: string = '';
   savedEmail: string = '';
   private readonly  router=  inject(Router)
ngOnInit() {
  const data = history.state;
  console.log(data.code);
  this.savedEmail=data.email;
   console.log(data.email);
this.savedCode =data.code ;

}

code = new FormControl('', [
  Validators.required,
  Validators.maxLength(6)
]);

codeiscorrect()
{
 
  if( this.code.value == this.savedCode)
  {
   this.router.navigate(['setpassword'] , {
  state: { code: this.savedCode ,email: this.savedEmail}})
    

    
  }
}

}
