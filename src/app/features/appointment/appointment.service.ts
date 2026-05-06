import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  private readonly httpClient= inject(HttpClient)
   getAvalibleTime(time:string):Observable<any>{
  return this.httpClient.get(environment.baseUrl +`/Booking/available-slots?date=${time}` )
   }
   addBooking(data:object):Observable<any>{
  return this.httpClient.post(environment.baseUrl +`/Booking/add-booking` ,data)
   }


}
