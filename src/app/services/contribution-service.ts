import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ContributionService {
  private apiUri = 'https://s7plcoo5fa.execute-api.eu-west-1.amazonaws.com'

  constructor(private http: HttpClient) {}
}
