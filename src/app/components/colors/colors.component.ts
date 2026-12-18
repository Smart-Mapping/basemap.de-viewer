import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MapService } from 'app/services/map.service';

/**
 * Component for colors menu tab
 */
@Component({
    selector: 'app-colors',
    templateUrl: './colors.component.html',
    styleUrls: ['./colors.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ColorsComponent {
  /**
   * @ignore
   */
  constructor(public mapService: MapService) { }
}
