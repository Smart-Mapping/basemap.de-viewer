import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

@Component({
    selector: 'app-navigation', template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
class MockNavigationComponent { }
@Component({
    selector: 'app-map', template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
class MockMapComponent { }

describe('AppComponent', () => {
  
  beforeEach(async () => {
    await TestBed.configureTestingModule({
    declarations: [
        AppComponent,
        MockNavigationComponent,
        MockMapComponent
    ],
    imports: [],
    providers: [provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()]
}).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

});
