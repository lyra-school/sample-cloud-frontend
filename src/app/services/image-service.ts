import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PresignDownloadRequest, PresignUploadRequest } from '../interfaces/presign-request';

@Injectable({
  providedIn: 'root',
})
export class ImageService {
  private apiUri = 'https://s7plcoo5fa.execute-api.eu-west-1.amazonaws.com'

  constructor(private http: HttpClient) {}

  // send some stuff to the presigned url of any kind
  public postPresignedUrl(url: string, data: any) {
    return this.http.post<any>(url, data);
  }

  public getPresignedUploadUrl(request: PresignUploadRequest) {
    return this.http.post<any>(`${this.apiUri}` + '/images', request)
  }

  public getPresignedDownloadUrl(request: PresignDownloadRequest) {
    return this.http.post<any>(`${this.apiUri}` + '/images/download', request)
  }
}
