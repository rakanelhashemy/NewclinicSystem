import { Component, inject, OnInit } from '@angular/core';
import { loadStripe, Stripe, StripeCardElement, StripeElements } from '@stripe/stripe-js';
import { PaymentService } from './payment.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgClass, NgIf } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { NavbarnewComponent } from "../../../navbarnew/navbarnew.component";

@Component({
  selector: 'app-payment',

  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css',
  imports: [NgClass, NgIf, NavbarnewComponent],
})
export class PaymentComponent implements OnInit {
  private readonly paymentService = inject(PaymentService);
  private readonly activatedRoute = inject(ActivatedRoute);
 private readonly router = inject(Router);
   private readonly toastrService=inject(ToastrService)
  loading = false;

 islogging!:boolean
  stripe: Stripe | null = null;
  cardElement!: StripeCardElement;

  orderId!: string;

  async ngOnInit() {
    this.orderId = this.activatedRoute.snapshot.paramMap.get('id')!; 


    this.stripe = await loadStripe(
      'pk_test_51TSN2yAI1fRqvuslYaUZFGPc8Kp8Lv91DsUfr8M8GAvWvB0xvvOdbsbdh7aCj7IkEuApTFSHIUdGMoEWzhFWtQ2v00kQWlUqiS',
    ); // create card element

    if (this.stripe) {
      const elements = this.stripe.elements();

      this.cardElement = elements.create('card');
      this.cardElement.mount('#card-element');
    }
  }

  async payNow() {
    this.loading = true;

    this.paymentService.paymentIntent(this.orderId).subscribe({
      next: async (res) => {
        const clientSecret = res.data.clientSecret;

        console.log(res);
        
        if (!this.stripe) return;

        const { error, paymentIntent } = await this.stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: this.cardElement,
          },
        });

        if (error) {
          console.error('Payment failed:', error.message);
        
          this.toastrService.error(error.message ,"payment",{closeButton:true ,progressBar:true})

        } else if (paymentIntent?.status === 'succeeded') {
                   this.toastrService.success("تم الدفع بنجاح" ,"payment",{closeButton:true ,progressBar:true})

        }
this.router.navigate(['/'])
        this.loading = false;
      },

      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }


}
