import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Stat {
  value: string;
  label: string;
}

interface Step {
  period: string;
  role: string;
  place: string;
}

interface Level {
  name: string;
  value: number;
}

interface SkillGroup {
  title: string;
  description: string;
  tags: string[];
  levels: Level[];
}

interface Project {
  name: string;
  type: string;
  year: string;
  description: string;
  tags: string[];
  url: string;
  domain: string;
  color: string;
  tint: string;
}

interface Contact {
  label: string;
  value: string;
  href: string;
  external: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  readonly menuOpen = signal(false);
  readonly year = new Date().getFullYear();

  readonly stats: Stat[] = [
    { value: '4+', label: 'Projets livrés' },
    { value: '3e', label: "Année à l'ISI" },
    { value: '4+', label: 'Technologies' },
    { value: 'Open', label: 'Pour un stage' },
  ];

  readonly timeline: Step[] = [
    { period: '2024 → 2025', role: '1ère Année Informatique & Gestion', place: "Université Catholique de l'Afrique de l'Ouest (UCAO), Dakar" },
    { period: '2025', role: 'Site Vitrine — ITTsual', place: 'Développement & mise en ligne pour une entreprise de transit sénégalaise' },
    { period: '2025 → 2026', role: '2ème Année Informatique & Gestion', place: "Institut Supérieur d'Informatique (ISI), Keur Massar" },
    { period: '2026 → Présent', role: '3ème Année Informatique & Gestion', place: "Institut Supérieur d'Informatique (ISI), Keur Massar" },
  ];

  readonly skills: SkillGroup[] = [
    {
      title: 'Frontend',
      description: 'Interfaces modernes, réactives et accessibles.',
      tags: ['Angular', 'React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
      levels: [
        { name: 'Angular', value: 70 },
        { name: 'HTML / CSS', value: 85 },
      ],
    },
    {
      title: 'Backend & Data',
      description: 'Logique métier robuste et architectures SQL optimisées.',
      tags: ['PHP', 'Laravel', 'Java', 'SQL', 'MySQL'],
      levels: [
        { name: 'Java', value: 75 },
        { name: 'SQL / MySQL', value: 80 },
        { name: 'PHP', value: 80 },
      ],
    },
    {
      title: 'Gestion',
      description: 'Compétences en comptabilité.',
      tags: ['Comptabilité'],
      levels: [{ name: 'Comptabilité', value: 80 }],
    },
  ];

  readonly projects: Project[] = [
    {
      name: 'Sama École',
      type: 'Application de gestion',
      year: '2026',
      description:
        "Application de gestion scolaire pour l'administration, les enseignants, les parents et les élèves. Mise en production avec un travail approfondi sur la sécurité et l'affichage mobile.",
      tags: ['PHP', 'MySQL', 'Bootstrap'],
      url: 'https://samaecole.net/decouvrir',
      domain: 'samaecole.net',
      color: '#7A1F35',
      tint: '#F6E3C4',
    },
    {
      name: 'Salsina',
      type: 'E-commerce',
      year: '2026',
      description:
        'Boutique en ligne de pyjamas homme et femme, avec back-office, paiement Wave et Orange Money ou à la livraison.',
      tags: ['Laravel', 'React', 'Tailwind CSS', 'Filament'],
      url: 'https://salsina.store',
      domain: 'salsina.store',
      color: '#A93D6E',
      tint: '#FFDFEA',
    },
    {
      name: 'Aicha Charity',
      type: 'Site associatif',
      year: '2026',
      description:
        'Site web pour une association à but non lucratif. Présentation des actions, collecte de dons et gestion des membres.',
      tags: ['HTML / CSS', 'JavaScript', 'PHP'],
      url: 'https://aichacharity.org',
      domain: 'aichacharity.org',
      color: '#1F6B45',
      tint: '#DCEFE3',
    },
    {
      name: 'ITTsual',
      type: 'Site vitrine',
      year: '2025',
      description:
        "Conception et développement du site officiel d'une entreprise sénégalaise de transit. Présentation des services, interface responsive et mise en ligne complète.",
      tags: ['HTML / CSS', 'JavaScript'],
      url: 'https://ittsuarl.site/',
      domain: 'ittsuarl.site',
      color: '#1A4FB8',
      tint: '#DCE8FA',
    },
  ];

  readonly contacts: Contact[] = [
    { label: 'Email', value: 'diagnemoda@gmail.com', href: 'mailto:diagnemoda@gmail.com', external: false },
    { label: 'GitHub', value: 'mdiagne1407', href: 'https://github.com/mdiagne1407', external: true },
    { label: 'LinkedIn', value: 'Mamadou Diagne', href: 'https://linkedin.com/in/ton-profil', external: true },
  ];

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const root = this.host.nativeElement;
    const items = root.querySelectorAll<HTMLElement>('.reveal');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    root.classList.add('motion');
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    items.forEach((el) => this.observer?.observe(el));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
