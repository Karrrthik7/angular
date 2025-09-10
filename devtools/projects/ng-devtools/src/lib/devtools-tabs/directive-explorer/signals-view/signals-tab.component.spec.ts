/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {ComponentFixture, TestBed} from '@angular/core/testing';
import {SignalsTabComponent} from './signals-tab.component';
import {SignalGraphManager} from '../signal-graph/signal-graph-manager';

describe('SignalsTabComponent', () => {
  let fixture: ComponentFixture<SignalsTabComponent>;
  let component: SignalsTabComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalsTabComponent],
      providers: [
        {
          provide: SignalGraphManager,
          useValue: {
            graph: () => null,
            element: () => null,
            listen: () => {},
            destroy: () => {},
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('onDetailsClose should clear selected linked signal', () => {
    // set the private linked signal via bracket access
    (component as any).selected.set('abc');
    expect((component as any).selected()).toEqual('abc');

  (component as any).onDetailsClose();

    expect((component as any).selected()).toBeNull();
  });
});
