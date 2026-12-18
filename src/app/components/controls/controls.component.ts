import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MapService } from 'app/services/map.service';

/**
 * Component for controls menu tab
 */
@Component({
    selector: 'app-controls',
    templateUrl: './controls.component.html',
    styleUrls: ['./controls.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ControlsComponent {
  /**
   * @ignore
   */
  constructor(public mapService: MapService) { }
}
