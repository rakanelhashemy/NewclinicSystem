import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  private readonly httpClient=inject(HttpClient)
   paymentIntent(booking_id:string ):Observable<any>{
  return this.httpClient.post(environment.baseUrl +`/Payment/create-intent/${booking_id}?currency=usd`,{})
   }
}
