# frontend

My notes and practice files for learning frontend web development: HTML first, now CSS.

## Project structure

```
frontend/
├── README.md
├── html/
│   ├── index.html   # HTML practice page covering common tags
│   └── text.md      # Notes
└── css/
    ├── index.html   # Page used to practise CSS
    └── style.css    # CSS practice styles
```

## What's covered so far

### HTML basics
- What HTML, tags and boilerplate code are (explained in comments at the top of `index.html`)
- The standard HTML5 boilerplate: `<!doctype html>`, `<head>`, `<meta>`, `<title>`, `<body>`

### Text formatting
- Headings: `<h1>`, `<h2>`
- Paragraphs and line breaks: `<p>`, `<br>`, `<hr>`
- Bold and italic: `<b>`, `<strong>`, `<i>`, `<em>`
- Superscript and subscript: `<sup>`, `<sub>`

### Lists
- Ordered lists: `<ol>`
- Unordered lists: `<ul>`

### Links
- Basic links and links that open in a new tab (`target="_blank"`)
- Phone, email and download links

### Interactive elements
- Collapsible content: `<details>` and `<summary>`
- Dropdowns: `<select>` and `<option>`

### Media
- Images: `<img>`
- Video: `<video>`
- Audio: `<audio>`

### Tables
- `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`

### Forms
- Text, date, month, file, radio and checkbox inputs
- Labels and a submit button

### CSS basics
- Linking a stylesheet with `<link rel="stylesheet">`
- CSS reset with the universal selector `*` (`margin`, `padding`, `box-sizing: border-box`)
- Element selectors and grouped selectors (`html, body`)
- Comments: `/* ... */`

### Text styling
- `color`, `background-color`
- `font-size`, `font-family`, `font-weight`, `font-style`
- `text-align`, `text-transform`

### Sizing
- `width` and `height` in `px` and `%`

### Backgrounds
- Gradients: `linear-gradient()`
- Images: `background-image: url(...)`
- `background-size: contain`

## How to run

No build step is needed. Open `html/index.html` or `css/index.html` in any web browser, or use an extension like VS Code's **Live Server** to reload the page automatically when you save.

## Roadmap

- [x] HTML
- [ ] CSS (in progress)
- [ ] JavaScript
