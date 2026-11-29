# AgeDateCalc

Free date and time calculators. Calculate your exact age, count days between dates, run countdown timers, convert time zones, and more. No sign-up, no download, everything runs in the browser.

**Live site:** https://agedatecalc.com

## Tools

| Tool | URL |
| --- | --- |
| Age Calculator | https://agedatecalc.com/age-calculator/ |
| Date Difference Calculator | https://agedatecalc.com/date-difference-calculator/ |
| Countdown Timer | https://agedatecalc.com/countdown-timer/ |
| Stopwatch | https://agedatecalc.com/stopwatch/ |
| Time Zone Converter | https://agedatecalc.com/time-zone-converter/ |
| Business Days Calculator | https://agedatecalc.com/business-days-calculator/ |
| Leap Year Calculator | https://agedatecalc.com/leap-year-calculator/ |
| Birthday Countdown | https://agedatecalc.com/birthday-countdown/ |
| Days From Today Calculator | https://agedatecalc.com/days-from-today-calculator/ |
| Week Number Calculator | https://agedatecalc.com/week-number-calculator/ |
| Time Duration Calculator | https://agedatecalc.com/time-duration-calculator/ |

The site also publishes date and time guides at https://agedatecalc.com/blog/.

## Tech

- [Jekyll](https://jekyllrb.com/) static site generator
- Hosted on [GitHub Pages](https://pages.github.com/)
- DNS and CDN through [Cloudflare](https://www.cloudflare.com/)
- Custom domain: `agedatecalc.com`
- Analytics: Google Analytics 4 and Google Search Console

## Local preview

Install Jekyll and Bundler, then run:

```bash
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000 in a browser.

## Structure

- `_layouts/` - page layouts
- `_includes/` - head, header, footer
- `_posts/` - blog articles
- `assets/css/style.css` - design system (teal and amber)
- `assets/js/` - calculator scripts
- `index.md` - home page
- `about.md`, `contact.md`, `privacy-policy.md`, `terms.md` - trust pages
- `age-calculator.md`, `date-difference-calculator.md`, and the other tool pages - one file per tool

`README.md` is excluded from the Jekyll build in `_config.yml`, so it never appears on the live site.

## Contributing

Issues and pull requests are welcome. Please keep calculator results accurate and verify any date math against a second source before submitting.

## Contact

AgeDateCalc Team: https://agedatecalc.com/contact/
