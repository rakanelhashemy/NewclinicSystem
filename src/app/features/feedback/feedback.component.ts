import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { FeedbackService } from './feedback.service';
import { ToastrService } from 'ngx-toastr';
import { DatePipe } from '@angular/common';
import { NavbarnewComponent } from "../navbarnew/navbarnew.component";
import { FooterComponent } from "../../layouts/main-layout/component/footer/footer.component";

@Component({
  selector: 'app-feedback',
  imports: [ReactiveFormsModule, DatePipe, NavbarnewComponent, FooterComponent] ,
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css',
})
export class FeedbackComponent  implements OnInit{
  private readonly  fb= inject(FormBuilder)
   private readonly feedbackService= inject(FeedbackService)
    private readonly toastrService= inject(ToastrService)
  stars = [1, 2, 3, 4, 5];
  rating = 0;
reviews : feedback[]=[]
bookingsub = new Subscription();
    feedbackForm:FormGroup= this.fb.group({
      patientName: ['', [Validators.required, Validators.minLength(3)]],
      patientPhone: ['', [Validators.required, Validators.pattern(/^(\+20|0020|0)?1[0-25][0-9]{8}$/)]],
      comment: ['',Validators.required],
      rating: [0, Validators.min(1)]
    });
  

id!:string

ngOnInit(): void {
    this.getAllFeedBack()
     this.id= JSON.parse(localStorage.getItem("userclinic")!)?.id
}







  setRating(val:number) {
    this.rating = val;
    this.feedbackForm.patchValue({ rating: val });
  }

  onSubmit() {
   if(this.feedbackForm.valid)
  {

if (this.bookingsub) {
  this.bookingsub.unsubscribe();
}
this.bookingsub=this.feedbackService.addFeedBack(this.feedbackForm.value).subscribe({
next:(res)=>
{
console.log(res);
 this.getAllFeedBack()
this.toastrService.success("شكرا على مراجعتك  لعيادتنا","التعليقات",{closeButton:true ,progressBar:true})
},
error:(err)=>{
  console.log(err);
}
})
  }
  else{
      this.feedbackForm.markAllAsTouched();
  }
  }






getStars(rating: number) {
    return Array(5).fill(0).map((x, i) => i < rating);
  }




  //  seeit

  getAllFeedBack():void{
    
    this.feedbackService.getAllFeedBack().subscribe({
      next:(res)=>{
        console.log(res);
       this.reviews=res 
      }
    })
  }
getAdjustedDate(date: string | Date, hours: number) {
  return new Date(new Date(date).getTime() + hours * 60 * 60 * 1000);
}
empty()
{
  this.feedbackForm.reset();
  this.rating = 0;
}

deleteReview(ID:string){
 this.feedbackService.deteleFeedBack(ID).subscribe({
  next:(res)=>{
     console.log('deleted', res);
        this.getAllFeedBack()
  }
 })
}
}
