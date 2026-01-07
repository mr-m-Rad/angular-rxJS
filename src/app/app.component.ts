import {
  Component,
  DestroyRef,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, map, Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  count = signal<number>(0);
  count$ = toObservable(this.count);
  interval$ = interval(1000);
  intervalSignal = toSignal(this.interval$, { initialValue: 0 });
  private destroyRef = inject(DestroyRef);

  customInterval$ = new Observable((sub) => {
    let count = 0;
    const interval = setInterval(() => {
      if (count >= 3) {
        clearInterval(interval);
        sub.complete();
        return;
      }
      sub.next('gg');
      count += 1;
    }, 1000);
  });

  constructor() {
    // effect(() => {
    //   console.log(`button was clicked for the ${this.count()} time `);
    // });
  }
  ngOnInit() {
    this.customInterval$.subscribe({
      next: (v) => {
        console.log(v);
      },
      complete: () => {
        console.log('done');
      },
    });
    // const intervalSub = interval(5000)
    //   .pipe(
    //     map((v) => {
    //       return v * 2;
    //     })
    //   )
    //   .subscribe({
    //     next: (val) => {
    //       console.log(val);
    //     },
    //   });
    // this.destroyRef.onDestroy(() => {
    //   intervalSub.unsubscribe();
    // });
    this.count$.subscribe({
      next: (val) => console.log(`button was clicked for the ${val} time `),
    });
  }
  onClick() {
    this.count.update((old) => {
      return old + 1;
    });
  }
}
