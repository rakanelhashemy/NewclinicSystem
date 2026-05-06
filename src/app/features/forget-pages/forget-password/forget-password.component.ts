  import { Component, inject } from '@angular/core';
  import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
  import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../../core/auth/services/auth.service';


  @Component({
    selector: 'app-forget-password',
    imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forget-password.component.html',
    styleUrl: './forget-password.component.css',
  })
  export class ForgetPasswordComponent {
      loading =false;
 private readonly  router = inject(Router)
     private readonly  auth = inject(AuthService)
    private readonly fb = inject(FormBuilder);
 formforget = this.fb.group({
  Email: ['', [Validators.required, Validators.email]]
});

submit() {
  if (this.formforget.invalid) return;

  this.loading = true;

  const payload = {
    email: this.formforget.value.Email
  };

  this.auth.forgetPassword(payload).subscribe({
    next: (res) => {
      console.log(res.data.verificationCode);
      this.loading = false;
      this.router.navigate(['/verification'], {
  state: { code:res.data.verificationCode ,email: payload.email}
});
    },
    error: (err) => {
      console.error(err);
      this.loading = false;
    },
    complete: () => {
      this.loading = false;
    }
  });
}
  }
