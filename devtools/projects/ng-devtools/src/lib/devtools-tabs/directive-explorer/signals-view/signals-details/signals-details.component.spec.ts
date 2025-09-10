/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */

import {ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';

import {SignalsDetailsComponent} from './signals-details.component';
import {DebugSignalGraphNode} from '../../../../../../../protocol';

describe('SignalsDetailsComponent', () => {
  let fixture: ComponentFixture<SignalsDetailsComponent>;
  let component: SignalsDetailsComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalsDetailsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalsDetailsComponent);
    component = fixture.componentInstance;

    // Set required inputs with minimal data
    const node = {
      id: 'n1',
      label: 'MySignal',
      kind: 'signal',
      epoch: 1,
      preview: {preview: '42'},
      debuggable: false,
    } as DebugSignalGraphNode;

    fixture.componentRef.setInput('node', node);
    fixture.componentRef.setInput('dataSource', null);
    fixture.componentRef.setInput('treeControl', null);

    fixture.detectChanges();
  });

  it('should emit close when close button clicked', () => {
    // access protected output with bracket access to avoid TypeScript visibility errors
    const emitSpy = jasmine.createSpy('emit');
    (component as any)['close'].emit = emitSpy;

    const button = fixture.debugElement.query(By.css('.detail-close'));
    expect(button).toBeTruthy();

    button.nativeElement.click();

    expect(emitSpy).toHaveBeenCalled();
  });
});
