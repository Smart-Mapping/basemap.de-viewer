import { Component, ChangeDetectionStrategy } from '@angular/core';
import saveAs from 'file-saver';
import { MapService } from 'app/services/map.service';

/**
 * Component for download menu tab
 */
@Component({
    selector: 'app-download',
    templateUrl: './download.component.html',
    styleUrls: ['./download.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class DownloadComponent {

  /**
   * @ignore
   */
  constructor(private mapService: MapService) { }

  /**
   * Adds current center, pitch and bearing to active style and starts the download
   */
  downloadStyle() {
    let json = this.mapService.map?.getStyle()
    if (!json) return
    json.center = this.mapService.map?.getCenter().toArray()
    json.pitch = this.mapService.map?.getPitch()
    json.bearing = this.mapService.map?.getBearing()
    saveAs(new Blob([JSON.stringify(json)], { type: "application/json" }), "style_" + new Date().toLocaleTimeString() + ".json");
  }
}
