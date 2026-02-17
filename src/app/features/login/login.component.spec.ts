import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { LoginComponent } from './login.component';
import { AuthService } from '../../services/auth.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authService: jasmine.SpyObj<AuthService>;
  let mockActivatedRoute: any;

  beforeEach(async () => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', [
      'login',
      'isLoggedIn',
      'logout'
    ], {
      currentUserValue: null,
      isAuthenticated: false
    });

    mockActivatedRoute = {
      snapshot: {
        queryParams: {}
      }
    };

    await TestBed.configureTestingModule({
      imports: [
        LoginComponent,
        RouterTestingModule,
        HttpClientTestingModule,
        FormsModule
      ],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: ActivatedRoute, useValue: mockActivatedRoute }
      ]
    }).compileComponents();

    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty form fields', () => {
    expect(component.email).toBe('');
    expect(component.password).toBe('');
    expect(component.rememberMe).toBe(false);
    expect(component.submitted).toBe(false);
  });

  it('should redirect to home if already logged in', () => {
    (authService.isLoggedIn as jasmine.Spy).and.returnValue(true);
    const navigateSpy = spyOn(component['router'], 'navigate');
    
    component.ngOnInit();
    
    expect(navigateSpy).toHaveBeenCalledWith(['/']);
  });

  it('should not allow form submission with empty fields', () => {
    component.email = '';
    component.password = '';
    component.onSubmit();
    
    expect(component.submitted).toBe(true);
    expect(authService.login).not.toHaveBeenCalled();
  });

  it('should call login service with correct credentials on form submit', () => {
    component.email = 'test@example.com';
    component.password = 'password123';
    component.rememberMe = true;

    authService.login.and.returnValue(of({
      success: true,
      message: 'Login successful',
      token: 'mock-token',
      user: { id: '1', email: 'test@example.com', name: 'Test' }
    }));

    const navigateSpy = spyOn(component['router'], 'navigate');
    component.onSubmit();

    expect(authService.login).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123',
      rememberMe: true
    });
  });

  it('should display error message on login failure', (done) => {
    component.email = 'test@example.com';
    component.password = 'wrong-password';

    authService.login.and.returnValue(of({
      success: false,
      message: 'Invalid credentials'
    }));

    component.onSubmit();

    setTimeout(() => {
      expect(component.error).toBe('Invalid credentials');
      expect(component.loading).toBe(false);
      done();
    }, 600);
  });

  it('should reset form when resetForm is called', () => {
    component.email = 'test@example.com';
    component.password = 'password123';
    component.rememberMe = true;
    component.submitted = true;
    component.error = 'Some error';
    
    component.resetForm();
    
    expect(component.email).toBe('');
    expect(component.password).toBe('');
    expect(component.rememberMe).toBe(false);
    expect(component.submitted).toBe(false);
    expect(component.error).toBe('');
  });

  it('should set loading state during login', (done) => {
    component.email = 'test@example.com';
    component.password = 'password123';

    authService.login.and.returnValue(of({
      success: true,
      message: 'Login successful'
    }));

    component.onSubmit();
    expect(component.loading).toBe(true);

    setTimeout(() => {
      expect(component.loading).toBe(false);
      done();
    }, 600);
  });
});
