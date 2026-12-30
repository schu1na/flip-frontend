import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Layout } from './layout';

describe('Layout', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the layout', () => {
    const fixture = TestBed.createComponent(Layout);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all navigation menu items', async () => {
    const fixture = TestBed.createComponent(Layout);
    await fixture.whenStable();

    const links = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('nav a.nav-link'),
    ).map((el) => el.textContent?.trim());

    expect(links).toEqual(['Dashboard', 'Contas', 'Transações', 'Tags']);
  });

  it('should toggle and close the mobile drawer using signal', async () => {
    const fixture = TestBed.createComponent(Layout);
    const component = fixture.componentInstance;
    const element = fixture.nativeElement as HTMLElement;

    await fixture.whenStable();
    expect(component.painelAberto()).toBe(false);
    expect(element.querySelector('aside')?.classList.contains('show')).toBe(false);
    expect(element.querySelector('.offcanvas-backdrop')).toBeNull();

    component.alternarPainel();
    await fixture.whenStable();
    expect(component.painelAberto()).toBe(true);
    expect(element.querySelector('aside')?.classList.contains('show')).toBe(true);
    expect(element.querySelector('.offcanvas-backdrop')).toBeTruthy();

    component.fecharPainel();
    await fixture.whenStable();
    expect(component.painelAberto()).toBe(false);
    expect(element.querySelector('aside')?.classList.contains('show')).toBe(false);
    expect(element.querySelector('.offcanvas-backdrop')).toBeNull();
  });
});
