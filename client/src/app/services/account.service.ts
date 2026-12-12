import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { AppUser } from '../models/app-user.model';
import { map, Observable } from 'rxjs';
import { Login } from '../models/login.model';
import { DoctorInformation } from '../models/doctor-information.model';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { PharmacyLoggedIn } from '../models/pharmacy-logged-in.model';
import { LoggedInUser } from '../models/logged-in-user.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private _http = inject(HttpClient);
  router = inject(Router);
  platformId = inject(PLATFORM_ID);

  loggedInUserSig = signal<LoggedInUser | null>(null)

  private _BaseApiUrl: string = 'http://localhost:5000/api/useraccount/'

  register(userInput: AppUser): Observable<LoggedInUser | null> {
    let result$: Observable<LoggedInUser | null> = this._http.post<LoggedInUser>(this._BaseApiUrl + 'register', userInput).pipe(map(res => {
      if (res) {
        this.setCurrentUser(res);
        this.router.navigateByUrl('')

        return res;
      }

      return null;
    }));

    return result$;
  }

  login(userInput: Login): Observable<LoggedInUser | null> {
    let result$: Observable<LoggedInUser | null> = this._http.post<LoggedInUser>(this._BaseApiUrl + 'login', userInput).pipe(map(res => {
      if (res) {
        this.setCurrentUser(res);

        return res;
      }
      this.router.navigateByUrl('')

      return null;
    }));

    return result$;
  }

  getAll(): Observable<DoctorInformation[]> {
    let result$: Observable<DoctorInformation[]> = this._http.get<DoctorInformation[]>('http://localhost:5000/api/doctormember/get-all');

    return result$;
  }

getAllPharmacy(): Observable<PharmacyLoggedIn[]> {
  let result$: Observable<PharmacyLoggedIn[]> =
    this._http.get<PharmacyLoggedIn[]>(
      'http://localhost:5000/api/PharmacyAccount/get-all'
    );

  return result$;
}

  setCurrentUser(loggedInUser: LoggedInUser): void {
    this.loggedInUserSig.set(loggedInUser);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('userInput', JSON.stringify(loggedInUser));
    }
  }

  logout(): void {
    this.loggedInUserSig.set(null);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.clear();
    }

    this.router.navigateByUrl('account/login')
  }
}