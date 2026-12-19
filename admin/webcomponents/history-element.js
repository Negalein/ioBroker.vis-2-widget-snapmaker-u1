import { OverviewElement, duration } from './overview-element.js';

const labels = {
    de: {title:'Druckhistorie', offline:'Drucker nicht verbunden', missing:'Keine Snapmaker-U1-Instanz ausgewählt', unavailable:'Druckhistorie nicht verfügbar', empty:'Noch keine Drucke', unknown:'Unbekannt', completed:'Abgeschlossen', cancelled:'Abgebrochen', error:'Fehler', interrupted:'Unterbrochen', in_progress:'Läuft'},
    en: {title:'Print history', offline:'Printer disconnected', missing:'No Snapmaker U1 instance selected', unavailable:'Print history unavailable', empty:'No prints yet', unknown:'Unknown', completed:'Completed', cancelled:'Cancelled', error:'Failed', interrupted:'Interrupted', in_progress:'In progress'},
};

function element(tag, value) {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    return node;
}

function readJobs(raw) {
    if (typeof raw !== 'string' || raw.length > 200000) return null;
    try {
        const jobs = JSON.parse(raw);
        if (!Array.isArray(jobs)) return null;
        const valid = jobs.slice(0,10).filter(job=>job && typeof job.filename === 'string' && job.filename.trim());
        return jobs.length && !valid.length ? null : valid;
    } catch { return null; }
}

function preview(raw) {
    if (typeof raw !== 'string' || raw.length > 4096) return '';
    try {
        const url = new URL(raw);
        return (url.protocol === 'https:' || url.protocol === 'http:') && !url.username && !url.password ? url.href : '';
    } catch { return ''; }
}

export class HistoryElement extends OverviewElement {
    static statePaths = ['info.connection','printer.history.jobs'];
    render() {
        if (!this.shadowRoot || !this.isConnected) return;
        const t = labels[String(this._socket?.systemLang || 'en').toLowerCase().startsWith('de') ? 'de' : 'en'];
        const sub = this._subscription;
        const get = path=>sub && this._values.get(`${sub.instance}.${path}`);
        const panel = element('section');
        panel.append(element('h2',t.title));
        const jobs = get('info.connection') === true ? readJobs(get('printer.history.jobs')) : null;
        if (!jobs || !jobs.length) {
            const status = element('p',!sub?t.missing:get('info.connection')===false?t.offline:jobs?t.empty:t.unavailable);
            status.setAttribute('role','status');
            panel.append(status);
        } else {
            const list = element('ul');
            for (const job of jobs) {
                const row = element('li');
                const url = preview(job.previewUrl);
                if (url) {
                    const image = element('img');
                    image.alt = '';
                    image.loading = 'lazy';
                    image.referrerPolicy = 'no-referrer';
                    image.addEventListener('error',()=>image.remove(),{once:true});
                    image.src = url;
                    row.append(image);
                }
                const detail = element('div');
                const status = typeof job.status === 'string' ? job.status.toLowerCase() : '';
                const key = ({complete:'completed',canceled:'cancelled',failed:'error'})[status] || status;
                const known = ['completed','cancelled','error','interrupted','in_progress'].includes(key);
                const elapsed = Number.isFinite(job.durationSeconds) && job.durationSeconds >= 0 && job.durationSeconds < 60
                    ? `${Math.floor(job.durationSeconds)} s` : duration(job.durationSeconds);
                detail.append(element('strong',job.filename.slice(0,1024)),element('small',`${known?t[key]:t.unknown} · ${elapsed}`));
                row.append(detail);
                list.append(row);
            }
            panel.append(list);
        }
        const style = element('style',`:host{display:block;width:100%;height:100%;font-family:var(--u1-font-family,Arial,sans-serif);font-size:var(--u1-font-size,14px);color:var(--u1-text-color,#eaf0f5);--bg:var(--u1-panel-color,#17202a);--card:var(--u1-card-color,#202b36)}:host([theme=light]){color:var(--u1-text-color,#182432);--bg:var(--u1-panel-color,#edf2f6);--card:var(--u1-card-color,#fff)}section{box-sizing:border-box;height:100%;overflow:auto;background:var(--bg);border-radius:12px;padding:12px}h2{font-size:1.15em;margin:0 0 10px}ul{list-style:none;padding:0;margin:0;display:grid;gap:8px}li{display:flex;align-items:center;gap:10px;background:var(--card);border-radius:8px;padding:8px}img{width:48px;height:48px;object-fit:contain;flex:none}small{display:block;margin-top:3px}strong{overflow-wrap:anywhere}`);
        this.shadowRoot.replaceChildren(style,panel);
    }
}
