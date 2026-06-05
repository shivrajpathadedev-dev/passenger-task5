import { Injectable } from '@angular/core';
import { Ipassenger, Ires } from '../model/passenger';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
passenger: Array<Ipassenger> = [
  {
    id: "P101",
    fullname: "Virat Kohli",
    checkedIn: true,
    checkInDate: 1721000000000,
    children: [
      { name: "Vamika", age: 4 }
    ]
  },
  {
    id: "P102",
    fullname: "Rohit Sharma",
    checkedIn: false,
    checkInDate: null,
    children: [
      { name: "Samaira", age: 6 }
    ]
  },
  {
    id: "P103",
    fullname: "MS Dhoni",
    checkedIn: true,
    checkInDate: 1721100000000,
    children: null
  },
  {
    id: "P104",
    fullname: "Sachin Tendulkar",
    checkedIn: true,
    checkInDate: 1721200000000,
    children: [
      { name: "Sara", age: 27 },
      { name: "Arjun", age: 25 }
    ]
  },
  {
    id: "P105",
    fullname: "Jasprit Bumrah",
    checkedIn: false,
    checkInDate: null,
    children: null
  }
];
  constructor() { }

  getdat():Observable<Ipassenger[]>{
    return of(this.passenger)
  }

  

  Removepassanger(id: string): Observable<Ires<Ipassenger>> {
    let getindex = this.passenger.findIndex(ele => ele.id === id)
    let pass = this.passenger.splice(getindex, 1)

    return of({
      msg: `The passanger with id ${pass[0].id} is Removed successfully!!!`,
      data: pass[0]
    })
  }

  updatepassenger(pass:Ipassenger):Observable<Ires<Ipassenger>>{
    let get_index=this.passenger.findIndex(t=>t.id===pass.id)
    this.passenger[get_index]=pass

    return of({
      msg:`the passenger ${pass.fullname} is updated successfully!!!`,
      data:pass
    })
  }

}
