# Layout Hierarchy: pure Landing Page

```
main
├── Navigation (position: fixed)
├── Hero (section.hero)
│   ├── hero-bg (visual background)
│   └── container (logo + tagline)
├── StorySection (section)
│   └── container
│       └── section-header (grid: label | text)
├── ClientSection (section)
│   └── container
│       └── section-header (grid: label | text)
├── Services (section)
│   └── container
│       ├── label
│       └── services-grid (3 x card)
├── FormView / SuccessView (conditional section)
│   └── container
│       ├── label
│       └── form-wrapper
└── footer
    └── label + copyright
```

## Design Posture
- **Editorial Typography**: Large display heads, mono labels.
- **Precision Grid**: Hero background uses a 100px grid.
- **Minimalist Interactive**: Forms use bottom-border inputs and high-contrast buttons.
- **Accented Restraint**: One accent color (Electric Cyan) used sparingly.
