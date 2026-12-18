---
name: Matthew Gunderson, Engineering Portfolio
description: A picture supplement to the resume, pinned to engineering paper.
colors:
  paper: "#f3f5f8"
  ink: "#1b1f24"
  muted-graphite: "#4f5964"
  rule-grey: "#d0d6dd"
  drafting-blue: "#0c46b6"
  on-blue: "#ffffff"
  blueprint: "#0b3a99"
  paper-night: "#13161a"
  ink-night: "#e7e9ec"
  muted-night: "#a3abb4"
  rule-night: "#343a42"
  drafting-blue-night: "#86aaff"
  on-blue-night: "#0b1530"
  blueprint-night: "#0e2a66"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(44px, 7vw, 92px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 72px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(24px, 2.3vw, 30px)"
    fontWeight: 600
    lineHeight: 1.05
  lede:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(19px, 1.8vw, 22px)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Barlow, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  sm: "3px"
spacing:
  wrap: "1120px"
  gutter: "max(5vw, 20px)"
  row-gap: "clamp(16px, 2.4vw, 28px)"
  section-gap: "clamp(36px, 5vw, 60px)"
components:
  button-primary:
    backgroundColor: "{colors.drafting-blue}"
    textColor: "{colors.on-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "11px 18px 12px"
  project-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  figure:
    textColor: "{colors.muted-graphite}"
    typography: "{typography.caption}"
  contact-band:
    backgroundColor: "{colors.blueprint}"
    textColor: "{colors.on-blue}"
---

# Design System: Matthew Gunderson, Engineering Portfolio

## Overview
**Creative North Star: "The Drafting Sheet"**

The site is a sheet of engineering paper with the work pinned to it. A faint drafting grid sits fixed behind every page, so the pictures glide over it as you scroll. The work leads: each project is a title, one sentence, and pictures with one-line captions. Chrome stays quiet so CAD, simulation plots, drawings and built parts carry the page.

The bottom of every page turns the same grid into a blueprint: a Drafting Blue band with white grid lines that holds the contact links. That band is the one saturated field on the page.

**Key Characteristics:**
- Light paper ground with a fixed two-weight drafting grid (24px minor, 120px major).
- Condensed engineering lettering for names and headings, plain Barlow for text.
- Pictures framed by a 1px hairline, never shadowed.
- One accent colour, Drafting Blue, for links, buttons and the blueprint band.

## Colors
A cool paper-and-graphite palette with a single drafting-blue accent; the dark theme is the same sheet at night.

### Primary
- **Drafting Blue** (#0c46b6; night #86aaff): links, primary buttons, focus rings and the grid tint.
- **Blueprint** (#0b3a99; night #0e2a66): the contact band at the foot of every page.

### Neutral
- **Paper** (#f3f5f8; night #13161a): page ground.
- **Ink** (#1b1f24; night #e7e9ec): headings and body text.
- **Graphite** (#4f5964; night #a3abb4): ledes, captions and secondary text.
- **Rule Grey** (#d0d6dd; night #343a42): hairlines, picture outlines and section rules.

### Named Rules
**The One Blue Rule.** Drafting Blue is the only accent. Nothing else on the page is saturated except the pictures themselves.

**The Fixed Grid Rule.** The drafting grid (Drafting Blue at 4.5% minor, 8.5% major) is fixed to the viewport behind the page and never scrolls with content.

## Typography
**Display Font:** Barlow Semi Condensed (fallback Arial Narrow, system-ui), condensed engineering lettering at weights 600 and 700.
**Body Font:** Barlow (fallback system-ui), plain and readable at weights 400, 500 and 600. Both are self-hosted in `fonts/`.

### Hierarchy
- **Display** (700, clamp(44px, 7vw, 92px), 0.95, -0.01em): the name on the home page only.
- **Headline** (700, clamp(40px, 5.4vw, 72px), 1.05, -0.005em): project page titles.
- **Title** (600, clamp(24px, 2.3vw, 30px), 1.05): card titles and section headings.
- **Lede** (400, clamp(19px, 1.8vw, 22px), 1.4, 40–50ch): the one sentence under a title.
- **Body** (400, 18px, 1.55): running text.
- **Caption** (400, 16px, 1.45, 60ch): one line under each picture.
- **Label** (600, 16px, 1.2): buttons.

## Layout
Content sits in a 1120px wrap with max(5vw, 20px) gutters. The home page is a two-column card grid that drops to one column at 760px; above 760px the first card is featured across both columns, picture (3fr) beside text (2fr), so five cards leave no orphan. Project pages stack rows of pictures with clamp(36px, 5vw, 60px) between them. Within a row, each figure's flex grow is its aspect ratio (`--r`), so every picture in the row shares one height; rows stack below 700px. The home intro puts the portrait beside the name and stacks below 600px.

## Elevation & Depth
Flat. There are no shadows anywhere. Depth comes only from the fixed grid behind the page and 1px Rule Grey outlines around pictures and card frames.

**The Hairline Rule.** Every picture gets a 1px Rule Grey outline inset by 1px; nothing gets a drop shadow.

## Shapes
Square-cut. The only rounding is a 3px radius on buttons and the portrait. Picture frames and cards stay sharp.

## Components
- **Primary button:** a Drafting Blue block (3px radius, 11px 18px 12px padding, 600 label type). Hover darkens it to 82% blue mixed with ink. On cards the whole card is the hit area.
- **Project card:** a 3:2 picture in a hairline frame, a Title, a one-sentence Graphite lede, then the button. On hover the picture eases up to 1.03 scale.
- **Figure:** a hairlined picture that opens full size in a dark viewer on click, with a Graphite caption under it.
- **Featured card:** the first project card spans the grid above 760px with the picture left and title, lede and button centered beside it; below that it is an ordinary card.
- **Intro contact line:** email and LinkedIn as plain Drafting Blue links under the home intro sentence.
- **Top bar:** the name in display type on the left and "All projects" on the right, over a single Rule Grey line.
- **Contact band (signature):** the drafting grid redrawn white on Blueprint, holding email and LinkedIn links in white.
- **Write-up section (harness page only):** a 60ch column with a Title heading, body text, disc lists and a hairline-ruled results table with a visible caption and the key row in bold.

## Do's and Don'ts
### Do:
- **Do** keep each project to a title, one sentence and captioned pictures.
- **Do** frame every picture with the 1px Rule Grey hairline.
- **Do** use Drafting Blue (#0c46b6) for links and buttons only, and Blueprint (#0b3a99) for the contact band only.
- **Do** keep motion gentle (cubic-bezier(0.22, 0.61, 0.36, 1)) and off under reduced motion.

### Don't:
- **Don't** add drop shadows, gradients or rounded picture corners.
- **Don't** add a second accent colour.
- **Don't** scroll the drafting grid with the page.
