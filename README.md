# OTC Escrow: front-end prototype

A clickable front-end prototype of an over-the-counter crypto escrow service: landing page, user
dashboard, order creation, order detail with escrow steps, market, disputes and an admin summary.

![landing page](docs/screenshots/1-landing-page.png)

![user dashboard](docs/screenshots/2-user-dashboard.png)

![escrow order detail](docs/screenshots/3-escrow-order-detail.png)

![otc market](docs/screenshots/4-otc-market.png)

![admin dashboard](docs/screenshots/5-admin-dashboard.png)

## Highlights

- Plain HTML, CSS and JavaScript, no external dependencies or CDNs
- Strict Content Security Policy, no inline scripts for application logic
- User input is escaped before it reaches the DOM; demo data lives only in `localStorage`

## Running

```bash
python -m http.server 8080
```

Then open http://localhost:8080.

---

### About the author

Built by **Ali Mustofa**, full-stack developer focused on trading platforms, dashboards and automation.
Need something similar? [Hire me on Upwork](https://www.upwork.com/freelancers/~016d0628f29feeb2b1).
