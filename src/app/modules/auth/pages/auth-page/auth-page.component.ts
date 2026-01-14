import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@modules/auth/services/auth.service';

@Component({
  selector: 'app-auth-page',
  templateUrl: './auth-page.component.html',
  styleUrls: ['./auth-page.component.css']
})
export class AuthPageComponent implements OnInit {

  formLogin: FormGroup = new FormGroup({});
  errorSession: boolean = false;

  constructor(private authService: AuthService,
    private router: Router) { }

  ngOnInit(): void {
    this.formLogin = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(8)])
    })
  }

  sendLogin() {
    if (this.formLogin.valid) {
      this.authService.sendCretentials(this.formLogin.value.email, this.formLogin.value.password)
        .subscribe({
          next: (response) => {
            console.log('Login successfull', response);
            this.router.navigate(['/'])
            this.errorSession = false;
          },
          error: (error) => {
            console.error('Login failed', error);
            this.errorSession = true;
          }
        });
    } else {
      console.log('Form is invalid');
    }
  }
}
