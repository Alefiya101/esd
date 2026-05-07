import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({

    selector: 'app-root',

    standalone: true,

    imports: [CommonModule, FormsModule],

    template: `

    <div class="container">

      <div class="box">

        <h1>Angular Login System</h1>

        <!-- Registration -->

        <h2>Register</h2>

        <input
          type="text"
          placeholder="Enter Username"
          [(ngModel)]="registerUsername">

        <input
          type="password"
          placeholder="Enter Password"
          [(ngModel)]="registerPassword">

        <button
          class="register-btn"
          (click)="register()">

          Register

        </button>

        <hr>

        <!-- Login -->

        <h2>Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
          [(ngModel)]="loginUsername">

        <input
          type="password"
          placeholder="Enter Password"
          [(ngModel)]="loginPassword">

        <button
          class="login-btn"
          (click)="login()">

          Login

        </button>

        <p class="message">
          {{message}}
        </p>

      </div>

    </div>

  `,

    styles: [`

    body {

      font-family: Arial, sans-serif;

      background: linear-gradient(to right, #4d96ff, #ff6b6b);

    }

    .container {

      display: flex;

      justify-content: center;

      align-items: center;

      height: 100vh;

    }

    .box {

      background: white;

      width: 350px;

      padding: 30px;

      border-radius: 15px;

      text-align: center;

      box-shadow: 0px 4px 15px rgba(0,0,0,0.2);

    }

    h1 {

      color: #333;

    }

    h2 {

      margin-top: 20px;

      color: #555;

    }

    input {

      width: 90%;

      padding: 10px;

      margin-top: 10px;

      border-radius: 6px;

      border: 1px solid #ccc;

    }

    button {

      width: 95%;

      padding: 10px;

      margin-top: 15px;

      border: none;

      border-radius: 6px;

      color: white;

      font-size: 16px;

      cursor: pointer;

    }

    .register-btn {

      background-color: #4d96ff;

    }

    .login-btn {

      background-color: #6bcB77;

    }

    .message {

      margin-top: 20px;

      color: #ff4d6d;

      font-weight: bold;

    }

  `]

})

export class AppComponent {

    // Registration Variables
    registerUsername: string = '';
    registerPassword: string = '';

    // Login Variables
    loginUsername: string = '';
    loginPassword: string = '';

    // Stored Data
    savedUsername: string = '';
    savedPassword: string = '';

    // Message
    message: string = '';

    // Register Function
    register() {

        if (this.registerUsername === '' ||
            this.registerPassword === '') {

            this.message =
                'Please fill all registration fields';

            return;

        }

        // Store data
        this.savedUsername =
            this.registerUsername;

        this.savedPassword =
            this.registerPassword;

        this.message =
            'Registration Successful';

        // Clear fields
        this.registerUsername = '';
        this.registerPassword = '';

    }

    // Login Function
    login() {

        if (this.loginUsername === this.savedUsername &&
            this.loginPassword === this.savedPassword) {

            this.message =
                'Login Successful';

        }

        else {

            this.message =
                'Invalid Username or Password';

        }

    }

}