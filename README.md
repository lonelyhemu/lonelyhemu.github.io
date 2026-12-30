# Reaperotics

[Open the website](https://reaperotics.me/)

Each of the eight navigation sections has its own folder. Edit its `index.html` to change the main text and its CSS file to change the design. Keep the settings between the two `---` lines at the top of the file.

| Section | Page content | Related files |
| --- | --- | --- |
| [Home](https://reaperotics.me/) | [home/index.html](home/index.html) | [Quiz](home/quiz.js) and [overview link](home/overview.html) |
| [About](https://reaperotics.me/about/) | [about/index.html](about/index.html) | [Credentials](about/credentials.html) and [team profiles](about/) |
| [Domains](https://reaperotics.me/domains/) | [domains/index.html](domains/index.html) | One file per domain with its description, services, tools and process, such as [UAV](domains/uav.html) |
| [Projects](https://reaperotics.me/projects/) | [projects/index.html](projects/index.html) | [Showcase styles](projects/projects.css) |
| [Lab](https://reaperotics.me/lab/) | [lab/index.html](lab/index.html) | [Calculators and glossary](lab/calculators.js) and [challenges](lab/challenges.js) |
| [Internships](https://reaperotics.me/internships/) | [internships/index.html](internships/index.html) | One file per programme, such as [Embedded](internships/embedded.html). The [older page](internships/legacy.html) uses the same seven curricula. |
| [FAQ](https://reaperotics.me/faq/) | [faq/index.html](faq/index.html) | [Question styles](faq/faq.css) |
| [Contact](https://reaperotics.me/contact/) | [contact/index.html](contact/index.html) | [Contact form](contact/form.js) and [header popup](contact/popup.js) |

## Shared files

- [Header](_includes/header.html), [footer](_includes/footer.html), [logo](_includes/logo.html) and [forms](_includes/) come from reusable HTML files.
- [The page layout](_layouts/site.html) loads the shared header and footer, then the scripts each section needs.
- [Assets](assets/) contains photos, icons, shared styles and the [form endpoint](assets/forms.js). The two JPEGs in the root keep image links in previously sent emails working.
- `CNAME`, `sitemap.xml` and the Google verification file support the domain and search visibility.

## Publishing

Commit changes to `main`. GitHub Pages builds the site with Jekyll. The `permalink` in [home/index.html](home/index.html) publishes the homepage at `/`. The same setting lets [domains/uav.html](domains/uav.html) publish at `/domain-uav/`. The generated pages stay out of Git.

For a local preview with Jekyll installed, run `jekyll serve` from the repository root and open [localhost](http://localhost:4000/).
