import { 
    HttpInterceptor,
    HttpRequest,
    HttpHandler,
    HttpEvent
 } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";


@Injectable()

 export class AuthInterceptor implements HttpInterceptor {
    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        const accessToken = sessionStorage.getItem('accessToken');

        if(accessToken)
        {
            const authRequest = request.clone({
                setHeaders: {
                    Authorization: `Bearer ${accessToken}`
                }
            });
            return next.handle(authRequest);
        }

        return next.handle(request);
    }
}
