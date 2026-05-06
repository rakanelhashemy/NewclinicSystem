import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from './../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  islogin:boolean=false
login():boolean{
if(localStorage.getItem("Tokenclinic"))
{
  this.islogin=true
  return true
}
else{
   this.islogin=false
  return false
}
}
  private readonly httpClient = inject(HttpClient);

 signUp(data:object):Observable<any>{
return this.httpClient.post(environment.baseUrl +'/auth/register' , data)
 }

 signIp(data:object):Observable<any>{
return this.httpClient.post(environment.baseUrl +"/auth/login" , data)
 }

 forgetPassword(data: object):Observable<any>{
return this.httpClient.post(environment.baseUrl +"/auth/forget-password" , data)
 }
 
 resetPassword(data: object):Observable<any>{
return this.httpClient.post(environment.baseUrl +"/auth/reset-password" , data)
 }
}
