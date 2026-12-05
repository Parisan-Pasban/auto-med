import { Component, Inject, inject } from '@angular/core';
import { LoggedInUser } from '../../../models/logged-in-user.model';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppUser } from '../../../models/app-user.model';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { AccountService } from '../../../services/account.service';
@Component({
  selector: 'app-register',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatRadioModule,
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  http = inject(HttpClient);
  fB = inject(FormBuilder);
  accountService = inject(AccountService);

  userRes: LoggedInUser | undefined | null;

  // #region registerFg
  registerFg = this.fB.group({
    information: this.fB.group({
      emailCtrl: [''],
      firstNameCtrl: ['', Validators.required],
      lastNameCtrl: ['', Validators.required],
      nationalCodeCtrl: '',
      genderCtrl: ['', Validators.required],
      phoneNumberCtrl: ['', Validators.required],
      passwordCtrl: ['', Validators.required],
      confirmPasswordCtrl: ['', Validators.required]
    }),
    address: this.fB.group({
      cityCtrl:'',
      streetCtrl: '',
      alleyCtrl: '',
      plaqueCtrl: '',
      unitCtrl: ''
    }),
    birthDateCtrl:'',
    bloodGroupCtrl: ''
  });

  get EmailCtrl(): FormControl {
    return this.registerFg.get('information.emailCtrl') as FormControl;
  }

  get FirstNameCtrl(): FormControl {
    return this.registerFg.get('information.firstNameCtrl') as FormControl;
  }

  get LastNameCtrl(): FormControl {
    return this.registerFg.get('information.lastNameCtrl') as FormControl;
  }

  get NationalCodeCtrl(): FormControl {
    return this.registerFg.get('information.nationalCodeCtrl') as FormControl;
  }

  get GenderCtrl(): FormControl {
    return this.registerFg.get('information.genderCtrl') as FormControl;
  }

  get PhoneNumberCtrl(): FormControl {
    return this.registerFg.get('information.phoneNumberCtrl') as FormControl;
  }

  get PasswordCtrl(): FormControl {
    return this.registerFg.get('information.passwordCtrl') as FormControl;
  }

  get ConfirmPasswordCtrl(): FormControl {
    return this.registerFg.get('information.confirmPasswordCtrl') as FormControl;
  }

  get CityCtrl(): FormControl {
    return this.registerFg.get('address.cityCtrl') as FormControl;
  }

  get StreetCtrl(): FormControl {
    return this.registerFg.get('address.streetCtrl') as FormControl
  }

  get AlleyCtrl(): FormControl {
    return this.registerFg.get('address.alleyCtrl') as FormControl;
  }

  get PlaqueCtrl(): FormControl {
    return this.registerFg.get('address.plaqueCtrl') as FormControl;
  }

  get UnitCtrl(): FormControl {
    return this.registerFg.get('address.unitCtrl') as FormControl;
  }

  get BirthDateCtrl(): FormControl {
    return this.registerFg.get('birthDateCtrl') as FormControl;
  }

  get BloodGroupCtrl(): FormControl {
    return this.registerFg.get('bloodGroupCtrl') as FormControl
  }
  // #endregion

  register(): void {
    let appUser: AppUser = {
      information: {
        email: this.EmailCtrl.value,
        firstName: this.FirstNameCtrl.value,
        lastName: this.LastNameCtrl.value,
        nationalCode: this.NationalCodeCtrl.value,
        gender: this.GenderCtrl.value,
        phoneNumber: this.PhoneNumberCtrl.value,
        password: this.PasswordCtrl.value,
        confirmPassword: this.ConfirmPasswordCtrl.value
      },
      address: {
        city: this.CityCtrl.value,
        street: this.StreetCtrl.value,
        alley: this.AlleyCtrl.value,
        plaque: this.PlaqueCtrl.value,
        unit: this.UnitCtrl.value
      },
      birthDate: this.BirthDateCtrl.value,
      bloodGroup: this.BloodGroupCtrl.value
    }

    this.accountService.register(appUser).subscribe({
      next: (res: LoggedInUser | null) => {
        console.log(res);

        this.userRes = res;
      }
    });
  }
}