import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FeedbackService {
    private readonly httpClient= inject(HttpClient)
     addFeedBack(data:object):Observable<any>{
    return this.httpClient.post(environment.baseUrl +`/Feedback/add-feedback` ,data)
     }
  
      getAllFeedBack():Observable<any>{
    return this.httpClient.get(environment.baseUrl +`/Feedback/GetAll` ,)
     }
          deteleFeedBack(Feedbackid:string):Observable<any>{
    return this.httpClient.delete(environment.baseUrl +`/FeedBack/Delete/${Feedbackid}`,{ responseType: 'text' }  )
     }
}
