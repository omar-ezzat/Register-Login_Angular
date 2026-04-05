import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login.html',
})
export class Login {

  constructor(private router: Router) {}

  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  get username() {
    return this.loginForm.controls.username;
  }
  get password() {
    return this.loginForm.controls.password;
  }

  login() {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');

    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;

      if (
        username === storedUser.username &&
        password === storedUser.password
      ) {
        Swal.fire({
          icon: 'success',
          title: 'Welcome!',
          text: 'Login successful 🎉'
        }).then(() => {
          this.router.navigate(['/home']);
        });

      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Invalid username or password'
        });
      }

    }
  }
  
}
