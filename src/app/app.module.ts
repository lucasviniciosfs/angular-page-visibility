import { Inject, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { fromEvent, of } from 'rxjs';
import { DOCUMENT } from '@angular/common';
import { tap } from 'rxjs/operators';

@NgModule({
  imports: [BrowserModule, FormsModule],
  declarations: [AppComponent],
  bootstrap: [AppComponent],
})
export class AppModule {
  visibility$ = fromEvent(this.document, 'visibilitychange')
    .pipe(tap((v) => console.log(this.document.visibilityState)))
    .subscribe();
  constructor(@Inject(DOCUMENT) private document: Document) {}
}
