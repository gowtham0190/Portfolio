# Gowtham Davuluri — Portfolio

A responsive personal portfolio built with plain HTML, CSS, and JavaScript. It introduces my background in Computer Science and Business Analytics & AI, highlights my experience at ADP, and showcases selected machine-learning projects.

**Live site:** [gowthamdavuluri.com](https://gowthamdavuluri.com)

## Repository contents

```text
.
├── index.html                         # Portfolio page
├── styles.css                         # Layout, colors, and responsive styles
├── app.js                              # Navigation, copy-email, and scroll effects
├── assets/
│   ├── profile.jpg                     # Profile photo
│   ├── gowtham-davuluri-resume.pdf     # Downloadable résumé
│   ├── gowtham-davuluri.vcf            # Downloadable contact card
│   └── favicon.svg
└── projects/
    └── ipl-pattern-atlas/
        ├── README_START_HERE.html       # Project guide and recommended reading order
        ├── IPL_Pattern_Atlas_Final_Reflection.pdf
        ├── Artifact/                    # Interactive dashboard and its assets
        └── Code_and_Datasets/           # Notebook and supporting datasets
```

## IPL Pattern Atlas

The portfolio includes the complete submission for **IPL Pattern Atlas: Exploring how IPL teams build an innings**. It analyses 2,402 innings from 1,201 eligible IPL matches with separate KMeans models for setting and chasing innings. The project includes the interactive dashboard, written reflection, modelling notebook, and datasets.

Start with [`projects/ipl-pattern-atlas/README_START_HERE.html`](projects/ipl-pattern-atlas/README_START_HERE.html). It links to the reflection, dashboard, notebook, and data. The dashboard can be opened in a current desktop browser without installing Python.

## Preview locally

From the repository root, start a local static server:

```powershell
py -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C`.

## Publish with GitHub Pages

1. Put the repository contents, including `index.html`, at the repository root.
2. In GitHub, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select the `main` branch and `/ (root)` folder.
3. To use the custom domain, enter `gowthamdavuluri.com` in the **Custom domain** field under Pages and save it.
4. In Spaceship DNS, point the apex domain to GitHub Pages with these `A` records:

   | Type | Host | Value |
   | --- | --- | --- |
   | A | @ | `185.199.108.153` |
   | A | @ | `185.199.109.153` |
   | A | @ | `185.199.110.153` |
   | A | @ | `185.199.111.153` |

   Optionally, add GitHub’s four `AAAA` records for IPv6 support. To use `www.gowthamdavuluri.com`, add a `CNAME` record for `www` pointing to `<your-github-username>.github.io`.

5. After DNS has updated, return to **Settings → Pages** and enable **Enforce HTTPS** when it becomes available.

GitHub recommends configuring the custom domain in repository settings before adding the DNS records. DNS updates may take up to 24 hours. See [GitHub’s custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [HTTPS guide](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) for current details.

## Technology

- Portfolio: HTML, CSS, JavaScript
- IPL Pattern Atlas: Python, pandas, scikit-learn, Matplotlib, HTML, CSS, JavaScript
