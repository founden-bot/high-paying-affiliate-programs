# Embeddable Niche Affiliate Earnings & Commission-Rate Comparator Widget

Drop a free, interactive affiliate earnings and effective EPC comparator into any creator blog, newsletter, documentation portal, or GitHub marketing list.

- **Builder & live preview:** https://bestaffiliateprograms.cc/widgets/commission-comparator
- **Supported niches:** `saas`, `ai-tools`, `hosting`, `finance`, `all`
- **Themes:** `light` (default) and `dark`
- **Layouts:** standard article width or `compact="1"` for narrow sidebars (320px safe)
- **License:** Free to embed with no API key and no usage cap

## 1. Auto-Resizing Script Embed (WordPress, Ghost, Webflow, Static HTML)

```html
<div
  data-bap-widget="commission-comparator"
  data-niche="saas"
  data-traffic="25000"
  data-limit="6"
  data-theme="light"
></div>
<script async src="https://bestaffiliateprograms.cc/embed/widget.js"></script>
```

## 2. Plain HTML Iframe (No-Script CMSes)

```html
<iframe
  src="https://bestaffiliateprograms.cc/embed/commission-comparator?niche=ai-tools&traffic=25000&limit=6"
  title="Niche Affiliate Earnings & Commission-Rate Comparator"
  width="100%"
  height="832"
  loading="lazy"
  style="border:0;border-radius:12px;max-width:780px;display:block;"
></iframe>
```

## 3. GitHub READMEs & Newsletters (beehiiv, Substack, Kit)

Email clients and GitHub Markdown strip `<iframe>` tags, so paste the live auto-updating SVG card instead:

```markdown
[![2027 SaaS Affiliate Earnings & Commission Comparator](https://bestaffiliateprograms.cc/embed/card/saas.svg)](https://bestaffiliateprograms.cc/widgets/commission-comparator?niche=saas)
```

Replace `saas.svg` with `ai-tools.svg`, `hosting.svg`, `finance.svg`, or `all.svg`.

## 4. Keyless CORS JSON API

```bash
curl "https://bestaffiliateprograms.cc/api/widgets/commission-comparator?niche=finance&traffic=25000&limit=6"
```

Returns live modelled 12-month earnings, estimated EPC, verified commission rates, cookie windows, and 2027 niche medians.
