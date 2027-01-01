# 🚀 Kittipat Poonyakariyakorn – Interactive Developer Portfolio

Welcome to **my personal portfolio website**, built to showcase my experience, skills, and projects as a backend-focused software engineer. Built with **Next.js**, **TypeScript** and **Tailwind CSS**.

> 📌 **Inspired by**: [Folio-Motion by @aniruddhaadak80](https://github.com/aniruddhaadak80/folio-motion)

---

## ✨ Features

- **Projects you can try** – every project has its own page:
  - go-common: tracing in Datadog, Uptrace and Jaeger, plus every package. The Datadog images are from the [Datadog documentation](https://github.com/DataDog/documentation), see `public/traces/datadog-license.txt`.
  - Ticket Reservation: an example service that shows go-common in a clean architecture. Two phones race for one seat, a browser simulation of the locking in [ticket-reservation](https://github.com/kittipat1413/ticket-reservation), including what happens when Redis is down.
  - ESP8266 Modbus: build a real Modbus request with sliders.
  - Omron D6T: try the formula that turns skin temperature into body temperature.
  - Social Media Analytics: explore when people engage on four platforms.
- **Experience** on one timeline, with the details of each role below it.
- **Writing** – selected articles by topic, plus the latest from DEV.to and Medium.
- **Light and dark mode**, and a layout for phones, tablets and desktops.

## 🛠️ Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm test        # demo and article logic, needs Node 22.6 or newer
```

The site builds on Node 18 and 22. With Next.js 13.5.1, Node 23 stops without building anything.

Text, jobs, certificates and article links live in `lib/site.ts`.
