import { SpoolElement } from './spool-element.js';
class Vis2SpoolElement extends SpoolElement {}
if (!customElements.get('snapmaker-u1-vis2-spools')) customElements.define('snapmaker-u1-vis2-spools', Vis2SpoolElement);

import { OverviewElement } from './overview-element.js';
class Vis2OverviewElement extends OverviewElement {}
if (!customElements.get('snapmaker-u1-vis2-overview')) customElements.define('snapmaker-u1-vis2-overview', Vis2OverviewElement);

import { MediaElement } from './media-element.js';
class Vis2MediaElement extends MediaElement {}
if (!customElements.get('snapmaker-u1-vis2-media')) customElements.define('snapmaker-u1-vis2-media', Vis2MediaElement);


import { CompactElement } from './compact-element.js';
class Vis2CompactElement extends CompactElement {}
if (!customElements.get('snapmaker-u1-vis2-compact')) customElements.define('snapmaker-u1-vis2-compact', Vis2CompactElement);

import { CameraElement } from './camera-element.js';
class Vis2CameraElement extends CameraElement {}
if (!customElements.get('snapmaker-u1-vis2-camera')) customElements.define('snapmaker-u1-vis2-camera', Vis2CameraElement);

import { TemperatureElement } from './temperature-element.js';
class Vis2TemperatureElement extends TemperatureElement {}
if (!customElements.get('snapmaker-u1-vis2-temperature')) customElements.define('snapmaker-u1-vis2-temperature', Vis2TemperatureElement);

import { ControlElement } from './control-element.js';
class Vis2ControlElement extends ControlElement {}
if (!customElements.get('snapmaker-u1-vis2-control')) customElements.define('snapmaker-u1-vis2-control', Vis2ControlElement);

import { PreviewElement } from './preview-element.js';
class Vis2PreviewElement extends PreviewElement {}
if (!customElements.get('snapmaker-u1-vis2-preview')) customElements.define('snapmaker-u1-vis2-preview', Vis2PreviewElement);

import { HistoryElement } from './history-element.js';
class Vis2HistoryElement extends HistoryElement {}
if (!customElements.get('snapmaker-u1-vis2-history')) customElements.define('snapmaker-u1-vis2-history', Vis2HistoryElement);
