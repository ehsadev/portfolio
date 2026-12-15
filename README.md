# Ehsan Saberi — Personal Portfolio

A modern personal portfolio website built to showcase my software engineering experience, projects, skills, and work.

🌐 **Live Website:**  
https://ehsansaberi.is-a.dev/

📦 **Repository:**  
https://github.com/ehsadev/portfolio

---

## About

This is my personal developer portfolio, built to present my experience and projects in software engineering, with a focus on:

- Python
- FastAPI
- Backend Engineering
- PostgreSQL
- AI-Integrated Systems
- LLM & RAG
- Modern Web Development

The project is continuously evolving as I learn, build, and improve.

---

## Can I Use This?

**Yes.**

You are welcome to use this project as a starting point for your own portfolio or adapt parts of it for your own website.

You can:

- Use the source code
- Modify the design
- Add or remove sections
- Adapt it to your own technology stack
- Improve and extend the project
- Use it as inspiration for your own portfolio

If this project helps you build something, feel free to make it your own.

---

## Please Give Credit

If you use or extend this project, please keep attribution to the original author.

At minimum, please include a credit such as:

> Portfolio originally created and developed by **Ehsan Saberi**  
> https://github.com/ehsadev

If you publish a modified version, please mention that it is based on this project and that you have extended or modified the original work.

Please **do not present the original work as entirely your own**.

---

## Support the Project

If you find this project useful, one of the easiest ways to support my work is to:

⭐ **Star this repository**

You can also check out my other projects and star the ones you find useful:

👉 https://github.com/ehsadev

Your support helps me continue building and sharing open-source projects.

---

## Development

This project is built with standard web technologies and is designed to remain simple, maintainable, and easy to customize.

You can clone the repository and start modifying it:

```bash
git clone https://github.com/ehsadev/portfolio.git
cd portfolio
```

Serve the repository root with a local static server, for example `python -m http.server 8000`, and open `http://localhost:8000/`. No package install is required. GitHub Pages serves the custom 404 document for missing routes. After editing content or the English HTML shell, run `node scripts/generate-localized.js` and commit both generated HTML pages together.

Edit bilingual content in `assets/js/data.js`. Published articles require verified content or a publication link and `published: true`. Supply a date only when verified. English is served at `/` and Persian at `/fa/`. The language switch links directly between these URLs; the URL determines the language even when a preference was saved previously.
