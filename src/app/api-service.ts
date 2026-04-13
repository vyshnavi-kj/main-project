import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class ApiService {
constructor(private http:HttpClient){}
getproducts(){
  return this.http.get('https://api.escuelajs.co/api/v1/products');
}
getproductdetailsbyId(id:number){
  return this.http.get(`https://api.escuelajs.co/api/v1/products/${id}` );
}
}