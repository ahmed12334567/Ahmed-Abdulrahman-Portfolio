import './style.css';
import { projects, stackGroups, principles, site, type Project } from './data';
import { initContactForm } from './contact';
const paths: Record<string, string> = {
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 4 16 4 16 0V5M4 12v7c0 4 16 4 16 0v-7"/>',
    server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5"/>',
    shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
    bolt: '<path d="m13 2-9 12h7l-1 8 10-13h-8l1-7Z"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
    route: '<circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9"/>',
    spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V3H3v13h5"/>',
    chat: '<path d="M21 11a8 8 0 0 1-8 8H7l-5 3 2-6a8 8 0 1 1 17-5Z"/><path d="M8 10h8m-8 4h5"/>',
    cart: '<path d="M2 3h3l3 13h11l3-10H6"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>',
    book: '<path d="M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2m0-15c3-3 7-3 10-2v15c-3-1-7-1-10 2V6Z"/>',
};
const icon = (name: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] ?? paths.server}</svg>`;
document.querySelectorAll<HTMLElement>('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon!));
function projectVisual(project: Project): string {
    if (project.visual === 'chat')
        return `<div class="diagram chat-diagram"><div class="diagram-user user-one">${icon('terminal')}<span>CLIENT 01</span></div><div class="diagram-wire wire-one"></div><div class="diagram-hub">${icon('chat')}<span>Socket.IO</span><small>EVENT-DRIVEN SERVER</small></div><div class="diagram-wire wire-two"></div><div class="diagram-user user-two">${icon('terminal')}<span>CLIENT 02</span></div><div class="diagram-event"><span class="status-dot"></span> message:received</div></div>`;
    if (project.visual === 'library')
        return `<div class="diagram library-diagram"><div class="auth-node">${icon('shield')}<span>JWT AUTH</span><small>IDENTITY VERIFIED</small></div><div class="access-line"></div><div class="role-nodes"><span>ADMIN</span><span>LIBRARIAN</span><span>MEMBER</span></div><div class="db-bar">${icon('database')}<span>PostgreSQL</span><span class="status-dot"></span></div></div>`;
    return `<div class="diagram commerce-diagram"><div class="commerce-path"><div>${icon('layers')}<span>CATALOG</span></div><i>→</i><div>${icon('cart')}<span>CART</span></div><i>→</i><div>${icon('database')}<span>ORDER</span></div></div><div class="transaction-line"><span class="status-dot"></span> BEGIN TRANSACTION <b>→</b> COMMIT</div><div class="commerce-dots" aria-hidden="true">····························</div></div>`;
}
document.querySelector('#projects-grid')!.innerHTML = projects.map((project, i) => `<article class="project-card reveal tilt-card">
  <div class="project-visual visual-${project.visual}" aria-hidden="true"><span class="preview-index">0${i + 1} / ARCHITECTURE PREVIEW</span>${projectVisual(project)}<span class="preview-caption">${project.category}</span><span class="preview-corner" aria-hidden="true">↗</span></div>
  <div class="project-body"><p class="project-category">${project.category}</p><h3>${project.title}</h3><p class="project-description">${project.description}</p><div class="project-tags">${project.tags.map(t => `<span>${t}</span>`).join('')}</div>
  <details class="project-details"><summary>Inside the engineering <span aria-hidden="true">+</span></summary><div class="details-content"><h4>What it does</h4><ul>${project.features.map(f => `<li>${f}</li>`).join('')}</ul><h4>Engineering decisions</h4>${project.decisions.map(d => `<div class="decision"><strong>${d.title}</strong><p>${d.detail}</p></div>`).join('')}</div></details>
  <a class="project-source" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" aria-label="View ${project.title} source on GitHub">View source <span aria-hidden="true">↗</span></a></div></article>`).join('');
document.querySelector('#approach-grid')!.innerHTML = principles.map((p, i) => `<article class="principle-card reveal"><div class="principle-top">${icon(p.icon)}<span>0${i + 1}</span></div><h3>${p.title}</h3><p>${p.text}</p></article>`).join('');
function initStack(): void {
    const tabs = document.querySelector<HTMLElement>('#stack-tabs')!;
    const panel = document.querySelector<HTMLElement>('#stack-panel')!;
    tabs.innerHTML = stackGroups.map((g, i) => `<button role="tab" id="stack-tab-${i}" aria-selected="${i === 0}" aria-controls="stack-panel" tabindex="${i === 0 ? 0 : -1}" type="button">${icon(g.icon)}<span>${g.name}</span><span class="tab-arrow" aria-hidden="true">↗</span></button>`).join('');
    const mobileTabs = matchMedia('(max-width:520px)');
    const orientTabs = () => tabs.setAttribute('aria-orientation', mobileTabs.matches ? 'horizontal' : 'vertical');
    mobileTabs.addEventListener('change', orientTabs);
    orientTabs();
    const buttons = [...tabs.querySelectorAll<HTMLButtonElement>('button')];
    function select(index: number) {
        buttons.forEach((b, i) => { b.setAttribute('aria-selected', String(i === index)); b.tabIndex = i === index ? 0 : -1; });
        panel.setAttribute('aria-labelledby', buttons[index].id);
        const group = stackGroups[index];
        panel.innerHTML = `<div class="panel-heading"><div><span class="panel-index">STACK / 0${index + 1}</span><h3>${group.title}</h3><p>${group.description}</p></div>${icon(group.icon)}</div><div class="tech-cards">${group.items.map((item, i) => `<div class="tech-card tilt-card" style="--tech-color:${item.color};--card-delay:${i * 45}ms"><div class="tech-mark">${item.mark}</div><div><h4>${item.name}</h4><p>${item.note}</p></div><span class="tech-plus" aria-hidden="true">+</span></div>`).join('')}</div>`;
        initTilt(panel);
    }
    buttons.forEach((button, i) => {
        button.addEventListener('click', () => select(i));
        button.addEventListener('keydown', event => {
            let next = i;
            if (event.key === 'ArrowDown' || event.key === 'ArrowRight')
                next = (i + 1) % buttons.length;
            else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
                next = (i + buttons.length - 1) % buttons.length;
            else if (event.key === 'Home')
                next = 0;
            else if (event.key === 'End')
                next = buttons.length - 1;
            else
                return;
            event.preventDefault();
            select(next);
            buttons[next].focus();
        });
    });
    select(0);
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function initTilt(root: ParentNode = document): void {
    root.querySelectorAll<HTMLElement>('.tilt-card').forEach(card => {
        card.addEventListener('pointermove', e => {
            if (e.pointerType !== 'mouse' || reduced.matches)
                return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--rx', `${((e.clientY - rect.top) / rect.height - .5) * -3}deg`);
            card.style.setProperty('--ry', `${((e.clientX - rect.left) / rect.width - .5) * 3}deg`);
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
        card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
    });
}
function initNavigation(): void {
    const toggle = document.querySelector<HTMLButtonElement>('#menu-toggle')!;
    const nav = document.querySelector<HTMLElement>('#nav-links')!;
    const close = () => { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); nav.classList.remove('is-open'); };
    toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); nav.classList.toggle('is-open', open); if (open)
        nav.querySelector<HTMLAnchorElement>('a')?.focus(); });
    nav.addEventListener('click', e => { if ((e.target as Element).closest('a'))
        close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        close();
        toggle.focus();
    } });
    document.addEventListener('click', e => { if (!(e.target as Element).closest('.nav'))
        close(); });
    matchMedia('(min-width: 801px)').addEventListener('change', close);
    const bar = document.querySelector<HTMLElement>('.scroll-progress')!;
    let ticking = false;
    const update = () => { const height = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${height > 0 ? scrollY / height : 0})`; document.querySelector('#site-header')!.classList.toggle('scrolled', scrollY > 20); ticking = false; };
    addEventListener('scroll', () => { if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
    } }, { passive: true });
    update();
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) {
        nav.querySelectorAll('a').forEach(a => { const active = a.getAttribute('href') === `#${entry.target.id}`; a.classList.toggle('active', active); if (active)
            a.setAttribute('aria-current', 'location');
        else
            a.removeAttribute('aria-current'); });
    } }), { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
}
function initReveals(): void {
    if (reduced.matches)
        return;
    document.documentElement.classList.add('motion-enabled');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
    } }), { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
function initCV(): void {
    const dialog = document.querySelector<HTMLDialogElement>('#cv-dialog')!;
    document.querySelector('#cv-button')!.addEventListener('click', () => dialog.showModal());
    document.querySelector('#close-cv')!.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
            dialog.close();
    } });
}
async function initScene(): Promise<void> {
    const container = document.querySelector<HTMLElement>('#backend-scene')!;
    const button = document.querySelector<HTMLButtonElement>('#motion-toggle')!;
    let paused = reduced.matches;
    const setButton = () => { button.setAttribute('aria-pressed', String(paused)); button.setAttribute('aria-label', paused ? 'Resume 3D animation' : 'Pause 3D animation'); button.innerHTML = `<span aria-hidden="true">${paused ? '▷' : 'Ⅱ'}</span>`; };
    setButton();
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
        button.hidden = true;
        return;
    }
    try {
        const { mountScene } = await import('./scene');
        const cleanup = mountScene(container);
        const pause = () => { container.dispatchEvent(new CustomEvent('scene-pause', { detail: paused })); document.documentElement.classList.toggle('art-paused', paused); };
        pause();
        button.addEventListener('click', () => { paused = !paused; setButton(); pause(); });
        reduced.addEventListener('change', () => { paused = reduced.matches; setButton(); pause(); });
        window.addEventListener('pagehide', e => { if (!e.persisted)
            cleanup(); });
    }
    catch {
        container.classList.add('scene-failed');
        button.hidden = true;
    }
}
initStack();
initTilt();
initNavigation();
initReveals();
initContactForm();
initCV();
document.querySelector('#year')!.textContent = String(new Date().getFullYear());
document.querySelector('#copy-email')!.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status')!;
    try {
        await navigator.clipboard.writeText(site.email);
        status.textContent = 'Email address copied.';
    }
    catch {
        status.textContent = 'Please select the email address above to copy it.';
    }
});
// Keep the initial document and navigation independent of the 3D bundle.
if ('requestIdleCallback' in window)
    window.requestIdleCallback(() => void initScene(), { timeout: 1200 });
else
    setTimeout(() => void initScene(), 100);
