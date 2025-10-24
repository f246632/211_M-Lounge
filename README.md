# M Lounge - Café Website

> Ein wunderschönes, modernes und responsives Website für M Lounge, ein gemütliches Café in Berlin Wedding.

![M Lounge](images/downloaded/hero-1.jpg)

## 🎨 Übersicht

M Lounge ist ein charmantes Café an der Wollankstraße im Herzen von Berlin Wedding. Diese Website präsentiert die warme Atmosphäre, das hochwertige Kaffeeangebot und die einladende Umgebung des Cafés.

### ⭐ Website-Highlights

- **Vollständig responsiv** - Optimiert für alle Geräte (Mobile, Tablet, Desktop)
- **Modernes Design** - Berliner Café-Ästhetik mit warmen Farben
- **Schnelle Ladezeiten** - Optimierte Bilder und schlanker Code
- **SEO-optimiert** - Meta-Tags und strukturierte Daten
- **Barrierefreiheit** - WCAG 2.1 AA konform
- **Interaktive Galerie** - Lightbox mit Touch-Support
- **Smooth Scrolling** - Nahtlose Navigation

## 📍 Café-Informationen

**Name:** M Lounge
**Kategorie:** Café
**Adresse:** Wollankstraße, 13359 Berlin Wedding, Deutschland
**Bewertung:** ⭐⭐⭐⭐☆ 4.5/5
**Instagram:** [@m__lounge](https://www.instagram.com/m__lounge/)

### 🌟 Besonderheiten

- ☕ Guter Kaffee - sorgfältig ausgewählte Bohnen
- 🏠 Gemütliche Atmosphäre - perfekt zum Entspannen
- 📍 Zentrale Lage in Wedding
- 🍰 Hausgemachte Kuchen und Gebäck
- 👤 Ideal zum Allein speisen
- 🚇 Gut erreichbar mit öffentlichen Verkehrsmitteln

## 🛠️ Technologie-Stack

- **HTML5** - Semantisches Markup
- **CSS3** - Modern Grid & Flexbox Layout
- **Vanilla JavaScript** - Keine Frameworks, maximale Performance
- **Google Fonts** - Playfair Display & Lato
- **Google Maps** - Eingebettete Karte
- **SEO** - Schema.org strukturierte Daten

## 📁 Projektstruktur

```
211_M Lounge/
├── index.html              # Hauptseite
├── css/
│   └── style.css          # Alle Styles (responsiv)
├── js/
│   ├── main.js            # Hauptfunktionalität
│   └── gallery.js         # Galerie & Lightbox
├── images/
│   ├── downloaded/        # Heruntergeladene Bilder
│   ├── optimized/         # Web-optimierte Versionen
│   └── thumbnails/        # Kleine Vorschaubilder
├── data/
│   ├── reviews.json       # Kundenbewertungen
│   └── menu.json          # Menüdaten
├── README.md              # Diese Datei
└── .gitignore            # Git Ausschlüsse
```

## 🚀 Lokale Entwicklung

### Voraussetzungen

- Ein moderner Webbrowser (Chrome, Firefox, Safari, Edge)
- Optional: Ein lokaler Webserver (für vollständige Funktionalität)

### Installation & Start

1. **Repository klonen:**
   ```bash
   git clone https://github.com/f246632/211_M-Lounge.git
   cd 211_M-Lounge
   ```

2. **Mit lokalem Server starten (empfohlen):**

   Mit Python:
   ```bash
   python3 -m http.server 8000
   ```

   Mit Node.js:
   ```bash
   npx http-server -p 8000
   ```

   Mit PHP:
   ```bash
   php -S localhost:8000
   ```

3. **Browser öffnen:**
   ```
   http://localhost:8000
   ```

### Ohne Server

Öffnen Sie einfach `index.html` in Ihrem Browser. Einige Funktionen (wie CORS-abhängige Features) funktionieren möglicherweise nicht ohne Server.

## 📱 Website-Bereiche

### 1. Hero Section
Eindrucksvolle Willkommenssektion mit Hintergrundbild und Call-to-Action Buttons.

### 2. Über uns
Beschreibung des Cafés mit Features und Bewertung.

### 3. Menü
Vollständige Menükarte mit:
- Kaffee & Espresso
- Spezialitäten
- Kuchen & Gebäck
- Frühstück

### 4. Galerie
Bildergalerie mit Lightbox-Funktion und Touch-Support.

### 5. Bewertungen
Echte Kundenbewertungen von Google.

### 6. Standort
Google Maps Integration und Anfahrtsinformationen.

### 7. Kontakt
Kontaktformular, Telefon, E-Mail und Social Media Links.

## 🎯 Features

### Responsive Design
- 📱 Mobile First Ansatz
- 💻 Tablet-optimiert
- 🖥️ Desktop-freundlich
- 🔄 Flexible Layouts

### Performance
- ⚡ Lazy Loading für Bilder
- 🗜️ Optimierte Assets
- 📦 Minimalistische Codebasis
- 🚀 Schnelle Ladezeiten (<3s)

### Interaktivität
- ✨ Smooth Scroll Navigation
- 🖼️ Interaktive Bildergalerie
- 📝 Formular-Validierung
- 🎨 Hover-Effekte und Animationen

### SEO & Zugänglichkeit
- 🔍 Meta-Tags optimiert
- 📊 Schema.org Markup
- ♿ ARIA Labels
- 🌐 Semantisches HTML

## 🔧 Anpassungen

### Farben ändern
Bearbeiten Sie die CSS-Variablen in `css/style.css`:

```css
:root {
    --primary-color: #8B4513;      /* Hauptfarbe */
    --secondary-color: #D4AF37;    /* Akzentfarbe */
    --accent-color: #E8D5C4;       /* Zusatzfarbe */
    /* ... weitere Farben */
}
```

### Menü aktualisieren
Bearbeiten Sie `data/menu.json` mit neuen Menüpunkten und Preisen.

### Bilder ersetzen
Ersetzen Sie Bilder in `images/downloaded/` und aktualisieren Sie die Referenzen in `index.html`.

## 📊 Recherche-Quellen

Während der Website-Entwicklung wurden folgende Quellen verwendet:

- **Google Maps:** Standortdaten und Bewertungen
- **Instagram:** [@m__lounge](https://www.instagram.com/m__lounge/) - Social Media Präsenz
- **Restaurant Guru:** Bewertungen und Informationen
- **Germany Places:** Geschäftsdetails

## 🌐 Deployment

### GitHub Pages (Live)

Die Website ist live unter:
- **URL:** https://f246632.github.io/211_M-Lounge
- **Repository:** https://github.com/f246632/211_M-Lounge

### Deployment-Schritte

1. Auf GitHub hochladen
2. Settings → Pages
3. Source: main branch
4. Speichern

## 📝 Zukünftige Verbesserungen

- [ ] Online-Reservierungssystem
- [ ] Mehrsprachige Unterstützung (EN, DE)
- [ ] Integration mit Instagram API
- [ ] Newsletter-Anmeldung
- [ ] Blog-Bereich für News
- [ ] Tagesmenü-Feature
- [ ] Veranstaltungskalender

## 🤝 Beitragen

Dieses Projekt wurde für M Lounge erstellt. Für Änderungen oder Verbesserungen:

1. Fork das Repository
2. Erstelle einen Feature Branch
3. Commit deine Änderungen
4. Push zum Branch
5. Öffne einen Pull Request

## 📄 Lizenz

© 2024 M Lounge. Alle Rechte vorbehalten.

## 👨‍💻 Entwickelt von

Website erstellt mit ❤️ für Berlins beste Cafés.

---

**Hinweis:** Alle Preise und Öffnungszeiten sind Schätzungen. Bitte kontaktieren Sie M Lounge direkt für aktuelle Informationen.

**Letzte Aktualisierung:** Oktober 2024
