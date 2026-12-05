import { SpoolElement } from './spool-element.js';
class Vis2SpoolElement extends SpoolElement {}
if (!customElements.get('snapmaker-u1-vis2-spools')) customElements.define('snapmaker-u1-vis2-spools', Vis2SpoolElement);

import { OverviewElement } from './overview-element.js';
class Vis2OverviewElement extends OverviewElement {}
if (!customElements.get('snapmaker-u1-vis2-overview')) customElements.define('snapmaker-u1-vis2-overview', Vis2OverviewElement);

import { MediaElement } from './media-element.js';
class Vis2MediaElement extends MediaElement {}
if (!customElements.get('snapmaker-u1-vis2-media')) customElements.define('snapmaker-u1-vis2-media', Vis2MediaElement);

