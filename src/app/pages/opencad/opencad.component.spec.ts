import { I18nModule } from '../../i18n/i18n.module';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { IconComponent } from '../../components/icon/icon.component';
import { OpenCadComponent } from './opencad.component';

describe('OpenCadComponent', () => {
  let fixture: ComponentFixture<OpenCadComponent>;
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [I18nModule, RouterTestingModule],
      declarations: [OpenCadComponent, IconComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(OpenCadComponent);
    fixture.detectChanges();
    page = fixture.nativeElement as HTMLElement;
  });

  it('opens the published 2D CAD app and its source in a new tab and links its introduction', () => {
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('.tool-card:first-of-type .tool-actions a'));
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'https://gyutae-kim.github.io/opencad-dwgdxf/',
      '/opencad/projects/dwg-dxf',
      'https://github.com/GyuTae-Kim/opencad-dwgdxf',
    ]);
    const external = links.filter((link) => link.href.startsWith('https://'));
    expect(external.length).toBe(2);
    expect(external.every((link) => link.target === '_blank' && link.rel.includes('noopener'))).toBeTrue();
  });

  it('keeps 2D capabilities separate and exposes the four published 3D apps with introductions', () => {
    expect(page.querySelector('.tool-card .tool-meta')?.textContent).toContain('2D 도면');
    expect(page.querySelector('.tool-card')?.textContent).not.toMatch(/STEP|SKP|NC|3D/);
    expect(page.querySelectorAll('.plan-card').length).toBe(0);
    for (const id of ['step', 'skp', 'nc', 'ifc']) {
      const card = page.querySelector(`#${id}-viewer`)!.closest('.tool-card')!;
      expect(card.querySelector(`a[href="https://gyutae-kim.github.io/opencad-${id}/"]`)).not.toBeNull();
      expect(card.querySelector(`a[href="/opencad/projects/${id}-viewer"]`)).not.toBeNull();
    }
    expect(page.querySelector('a[href="/opencad/projects/viewer3d"]')).not.toBeNull();
    expect(page.querySelector('a[href="https://gyutae-kim.github.io/opencad-viewer3d/"]')).toBeNull();
  });

  it('preserves every published screenshot and prioritizes only the first image', () => {
    const shots = Array.from(page.querySelectorAll('.tool-shot img'));
    expect(shots.length).toBe(5);
    expect(shots.map((img) => img.getAttribute('fetchpriority'))).toEqual(['high', null, null, null, null]);
    expect(shots.slice(1).every((img) => img.getAttribute('loading') === 'lazy')).toBeTrue();
    const skp = page.querySelector('#skp-viewer')!.closest('.tool-card')!;
    expect(skp.textContent).toContain('SketchUp 3~2027');
  });

  it('links each developer project page directly from the hub', () => {
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('[aria-labelledby="opencad-projects-title"] a'));
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/portfolio/cad-feature-recognition', '/portfolio/panel-classification', '/portfolio/wedraw-pro', '/portfolio',
    ]);
  });

  it('links the task guides', () => {
    const guides = Array.from(page.querySelectorAll<HTMLAnchorElement>('[aria-labelledby="opencad-guides-title"] .guide-list a'));
    expect(guides.map((link) => link.getAttribute('href'))).toEqual([
      '/opencad/guides/open-dwg-dxf', '/opencad/guides/measure-export',
      '/opencad/guides/open-step-stp', '/opencad/guides/open-skp', '/opencad/guides/check-nc-toolpath',
      '/opencad/guides/choose-cad-format',
    ]);
  });

  it('opens each format sample directly without requiring a personal file', () => {
    const samples = Array.from(page.querySelectorAll<HTMLAnchorElement>('.file-sample-link'));
    expect(samples.map(link => link.getAttribute('href'))).toEqual([
      'https://gyutae-kim.github.io/opencad-dwgdxf/?sample',
      'https://gyutae-kim.github.io/opencad-step/?sample',
      'https://gyutae-kim.github.io/opencad-skp/?sample',
      'https://gyutae-kim.github.io/opencad-nc/?sample',
      'https://gyutae-kim.github.io/opencad-ifc/?sample',
    ]);
    expect(samples.every(link => link.textContent?.includes('예제로 먼저 보기'))).toBeTrue();
  });

  it('offers every published app in the format table, linking the IFC introduction for lack of a guide', () => {
    const rows = Array.from(page.querySelectorAll('.file-choice-table tbody tr'));
    expect(rows.length).toBe(5);
    expect(Array.from(page.querySelectorAll('.tool-shortcuts a')).length).toBe(5);
    const ifc = rows[4];
    expect(ifc.querySelector('th a')!.getAttribute('href')).toBe('https://gyutae-kim.github.io/opencad-ifc/');
    expect(ifc.querySelector('td a')!.getAttribute('href')).toBe('/opencad/projects/ifc-viewer');
  });
  it('links the embed demo without a language path and the install guide on GitHub', () => {
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('.embed-links a'));
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'https://gyutae-kim.github.io/opencad-site-kit/',
      'https://github.com/GyuTae-Kim/opencad-site-kit/blob/main/docs/EMBED.md',
    ]);
    expect(links.every((link) => link.target === '_blank' && link.rel.includes('noopener'))).toBeTrue();
  });
});
