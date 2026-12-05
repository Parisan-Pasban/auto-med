import { isPlatformBrowser } from '@angular/common';
import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { LoggedInUser } from '../models/logged-in-user.model';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID);

  if (isPlatformBrowser(platformId)) {
    const loggedInStr: string | null = localStorage.getItem('loggedIn');

    if (loggedInStr) {
      const loggedIn: LoggedInUser = JSON.parse(loggedInStr);

      console.log(loggedIn.token);

      req.clone({
        setHeaders: {
          Authorization: `Bearer ${loggedIn.token}`,
        },
      });
    }
  }
  
  return next(req);
};