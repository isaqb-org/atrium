#!/usr/bin/env python3
"""Build the iSAQB brand guide, version 1.0, from template.html.

Usage: python3 build.py            -> dist/isaqb-brand-guide-1.0.html and dist/isaqb-brand-tokens-1.0.css
       python3 build.py --pdf      -> also dist/isaqb-brand-guide-1.0.pdf (needs Google Chrome)

Edit the palettes and type scales below, or the text in template.html, then rebuild.
The tokens file holds the same CSS custom properties that chapter 13 of the guide shows. The
isaqb.org site imports a copy of it, so the guide and the site cannot disagree on a value.

Version 1.0 is direction A (Warm) with the chevron of the logo, as the product owners decided
(atrium issue #45). The drafts 0.1 to 0.5, with the other directions and the wave, stay in
atrium-sandbox/layout/.

The template still holds the text of directions B to G and of the wave, which the build no longer
emits: {{v|A|B|C}} holds text for A to C and {{x|D|E|F|G}} text for D to G, and only A's text is
kept. In the same way {{sig|wave|chevron}} and <!--wave-->..<!--/wave-->, <!--chevron-->..<!--/chevron-->
hold text for one of the two signatures, and only the chevron's is kept.

The typefaces are in assets/fonts/ (latin subset, SIL Open Font License) and go into the file,
so the guide makes no request to a font service.
"""
import base64, html, json, pathlib, re, subprocess, sys

HERE = pathlib.Path(__file__).parent
DIST = HERE / "dist"
OLD = ["warm", "clear", "bridge"]
NEW = ["timetable", "layers", "planes", "norm"]
KEYS = ["warm"]  # since draft 0.4 only direction A is built. OLD and NEW still name the slots of {{v|..}} and {{x|..}}.
VERSION = "1.0"
DATE = "21 December 2026"
CLS = {"warm": "w", "clear": "c", "bridge": "b", "timetable": "d", "layers": "e", "planes": "f", "norm": "g"}
LETTER = {"warm": "A", "clear": "B", "bridge": "C", "timetable": "D", "layers": "E", "planes": "F", "norm": "G"}

# name, hex, job
PALETTE = {
    "warm": [
        ("Page", "#FBF8F3", "Page background, a warm off-white"),
        ("White", "#FFFFFF", "Cards, header, form fields"),
        ("Mist", "#F4EEE5", "Alternating sections, a warm sand"),
        ("Ink", "#091C24", "Headings, all text on the gradient"),
        ("Body", "#2B3A42", "Reading text"),
        ("Teal", "#0E3C4C", "Card bands, links, outlines, current page"),
        ("Navy", "#1D313E", "Footer"),
        ("Flame", "#F36321", "Gradient start"),
        ("Orange", "#FD9800", "Gradient middle, highlight on navy"),
        ("Sun", "#FDB619", "Gradient end"),
        ("Control", "#6B7C87", "Input and chip borders"),
        ("Line", "#E3DACD", "Dividers"),
        ("Success", "#1F6B45", "State, with text and symbol"),
        ("Error", "#B3261E", "State, with text and symbol"),
    ],
    "clear": [
        ("Canvas", "#F7F7F5", "Page background"),
        ("White", "#FFFFFF", "Selected light surfaces"),
        ("Soft", "#ECEAF2", "Quiet supporting surface"),
        ("Ink", "#211C2B", "Headings, primary text"),
        ("Body", "#453E54", "Reading text"),
        ("Violet", "#3B009A", "Actions, links, eyebrows"),
        ("Hover", "#6A20C8", "Hover and pressed state"),
        ("Deep", "#24123D", "Footer, closing band"),
        ("Orange", "#FD9800", "The short rule, labels on Deep"),
        ("Control", "#82788F", "Input borders"),
        ("Line", "#D8D4DF", "Dividers"),
        ("Success", "#216444", "State, with text and symbol"),
        ("Error", "#A82D3C", "State, with text and symbol"),
    ],
    "bridge": [
        ("White", "#FFFFFF", "Page background"),
        ("Mist", "#F0F4F8", "Alternating sections"),
        ("Ink", "#091C24", "Headings"),
        ("Body", "#33434C", "Reading text"),
        ("Teal", "#0E3C4C", "Actions, links, hero panel"),
        ("Teal hover", "#1A5266", "Hover and pressed state"),
        ("Navy", "#1D313E", "Footer"),
        ("Orange", "#F39200", "Logo orange: marker, newsletter band, highlight on navy"),
        ("Control", "#6B7C87", "Input borders"),
        ("Line", "#D5DEE6", "Dividers"),
        ("Success", "#1F6B45", "State, with text and symbol"),
        ("Error", "#B3261E", "State, with text and symbol"),
    ],
    "timetable": [
        ("White", "#FFFFFF", "Page background, header"),
        ("Mist", "#F0F4F8", "Row hover on White"),
        ("Ink", "#091C24", "Headings, rules, buttons, all text on Orange"),
        ("Body", "#33434C", "Reading text"),
        ("Teal", "#0E3C4C", "Links, button hover"),
        ("Navy", "#1D313E", "Closing band, footer"),
        ("Orange", "#F39200", "Logo orange: the board, one field from edge to edge"),
        ("Sun", "#FDB619", "Month rows on the board, focus on dark grounds"),
        ("On-orange", "#3D2400", "Secondary text on Orange"),
        ("On-navy", "#C9D6DE", "Secondary text on Navy"),
        ("Control", "#6B7C87", "Input borders on White"),
        ("Line", "#C3CED6", "Hairlines on White"),
        ("Success", "#1F6B45", "State, with text and symbol"),
        ("Error", "#B3261E", "State, with text and symbol"),
    ],
    "layers": [
        ("White", "#FFFFFF", "Header, seams, reading layers"),
        ("Mist", "#F0F4F8", "Reading layers, alternating"),
        ("Ink", "#091C24", "Headings, text on Orange, the darkest layer"),
        ("Body", "#33434C", "Reading text"),
        ("Teal", "#0E3C4C", "Layers, buttons and links on light layers"),
        ("Navy", "#1D313E", "Layers, footer"),
        ("Orange", "#F39200", "Logo orange: the open layer, buttons on dark layers"),
        ("Sun", "#FDB619", "Focus and hover on dark layers"),
        ("Haze", "#C9D6DE", "Secondary text on dark layers"),
        ("On-orange", "#3D2400", "Secondary text on Orange"),
        ("Control", "#6B7C87", "Input borders"),
        ("Line", "#D5DEE6", "Dividers on light layers"),
        ("Success", "#1F6B45", "State, with text and symbol"),
        ("Error", "#B3261E", "State, with text and symbol"),
    ],
    "planes": [
        ("White", "#FFFFFF", "Page background"),
        ("Grey", "#E9EEF2", "Quiet planes"),
        ("Ink", "#091C24", "Headings, rails, buttons"),
        ("Body", "#2F3F48", "Reading text"),
        ("Teal", "#0E3C4C", "Links, the Expert plane"),
        ("Navy", "#1D313E", "The search plane, the closing plane"),
        ("Orange", "#F39200", "Logo orange: the headline plane, buttons on dark planes"),
        ("Sun", "#FDB619", "Rail ends, the edge of the open plane, hover"),
        ("On-dark", "#D3DEE5", "Secondary text on Navy and Teal"),
        ("On-orange", "#3D2400", "Secondary text on Orange"),
        ("Control", "#6B7C87", "Input borders on White"),
        ("Line", "#C3CED6", "Hairlines in lists"),
        ("Success", "#1F6B45", "State, with text and symbol"),
        ("Error", "#B3261E", "State, with text and symbol"),
    ],
    "norm": [
        ("White", "#FFFFFF", "The sheet"),
        ("Mist", "#F0F4F8", "Quiet fields, table heads"),
        ("Ink", "#091C24", "Type, the frame, rules, second button"),
        ("Body", "#33434C", "Reading text"),
        ("Teal", "#0E3C4C", "Links"),
        ("Navy", "#1D313E", "Footer"),
        ("Orange", "#F39200", "Logo orange: clause tabs, primary button"),
        ("On-navy", "#C9D6DE", "Secondary text on Navy"),
        ("Control", "#6B7C87", "Input borders"),
        ("Line", "#C3CED6", "Hairlines inside a frame"),
        ("Success", "#1F6B45", "State, with text and symbol"),
        ("Error", "#B3261E", "State, with text and symbol"),
    ],
}

# foreground, background, use
PAIRS = {
    "warm": [("Ink", "Page", "Headings"), ("Body", "Page", "Reading text"), ("Body", "White", "Reading text on cards"), ("Body", "Mist", "Reading text"),
             ("Teal", "Page", "Links on the page"),
             ("Teal", "White", "Links, outlines"), ("White", "Teal", "Card titles, second button"), ("White", "Navy", "Footer text"),
             ("Orange", "Navy", "Footer highlight"), ("Ink", "Flame", "Hero text, button label"), ("Ink", "Sun", "Hero text, button label"),
             ("White", "Flame", "Not used"), ("White", "Orange", "Not used"), ("White", "Sun", "Not used"),
             ("Orange", "White", "Not used"), ("Control", "White", "Input border")],
    "clear": [("Ink", "Canvas", "Headings"), ("Body", "Canvas", "Reading text"), ("Body", "White", "Reading text"),
              ("Violet", "Canvas", "Links, eyebrows"), ("White", "Violet", "Button label"), ("White", "Hover", "Button label, hover"),
              ("White", "Deep", "Footer text"), ("Orange", "Deep", "Short labels on Deep"), ("Ink", "Orange", "Limited panels"),
              ("White", "Orange", "Not used"), ("Orange", "White", "Not used"), ("Control", "White", "Input border")],
    "bridge": [("Ink", "White", "Headings"), ("Body", "White", "Reading text"), ("Body", "Mist", "Reading text"),
               ("Teal", "White", "Links"), ("White", "Teal", "Button label, hero"), ("White", "Teal hover", "Button label, hover"),
               ("White", "Navy", "Footer text"), ("Orange", "Navy", "Highlight on navy"), ("Ink", "Orange", "Newsletter band text"),
               ("White", "Orange", "Not used"), ("Orange", "White", "Not used"), ("Control", "White", "Input border")],
    "timetable": [("Ink", "White", "Headings"), ("Body", "White", "Reading text"), ("Teal", "White", "Links"),
                  ("Ink", "Orange", "All text on the board"), ("On-orange", "Orange", "Secondary text on the board"), ("Ink", "Sun", "Month rows"),
                  ("White", "Ink", "Button label, current page, selected filter"), ("White", "Teal", "Button label, hover"),
                  ("White", "Navy", "Footer text"), ("On-navy", "Navy", "Secondary footer text"), ("Orange", "Navy", "Highlight on Navy"),
                  ("White", "Orange", "Not used"), ("Orange", "White", "Not used"), ("Control", "White", "Input border")],
    "layers": [("Ink", "White", "Headings"), ("Body", "White", "Reading text"), ("Body", "Mist", "Reading text"), ("Teal", "White", "Links"),
               ("White", "Teal", "Layer text, button label"), ("White", "Navy", "Layer text"), ("White", "Ink", "Layer text"),
               ("Haze", "Teal", "Secondary text on a layer"), ("Haze", "Navy", "Secondary text on a layer"),
               ("Orange", "Navy", "Figures and short labels on a layer"), ("Orange", "Teal", "Figures and short labels on a layer"),
               ("Ink", "Orange", "The open layer, button label on dark layers"), ("On-orange", "Orange", "Secondary text on the open layer"),
               ("Ink", "Sun", "Button on a dark layer, hover"),
               ("White", "Orange", "Not used"), ("Orange", "White", "Not used"), ("Control", "White", "Input border")],
    "planes": [("Ink", "White", "Headings"), ("Body", "White", "Reading text"), ("Ink", "Grey", "Text on a quiet plane"), ("Teal", "White", "Links"),
               ("Ink", "Orange", "Headline plane"), ("On-orange", "Orange", "Secondary text on Orange"),
               ("White", "Navy", "Search plane"), ("On-dark", "Navy", "Secondary text on Navy"), ("White", "Teal", "Expert plane"),
               ("White", "Ink", "Button label"), ("Ink", "Sun", "Button label, hover"),
               ("White", "Orange", "Not used"), ("Orange", "White", "Not used"), ("Control", "White", "Input border")],
    "norm": [("Ink", "White", "Headings, frame"), ("Body", "White", "Reading text"), ("Body", "Mist", "Reading text"), ("Teal", "White", "Links"),
             ("Ink", "Orange", "Clause tab, button label"), ("White", "Ink", "Button label on hover, second button"),
             ("White", "Navy", "Footer text"), ("On-navy", "Navy", "Secondary footer text"),
             ("White", "Orange", "Not used"), ("Orange", "White", "Not used"), ("Control", "White", "Input border")],
}

# role, desktop size/line-height, phone size/line-height, weight, family token
TYPE = {
    "warm": [("Page headline", "48 / 1.15", "32 / 1.2", "700", "head"), ("Section heading", "34 / 1.2", "26 / 1.25", "700", "head"),
             ("Component heading", "22 / 1.3", "20 / 1.3", "700", "head"), ("Lead", "20 / 1.5", "18 / 1.5", "400", "body"),
             ("Reading text", "17 / 1.65", "17 / 1.65", "400", "body"), ("Navigation", "15 / 1.2", "17 / 1.2", "600", "head"),
             ("Button", "16 / 1.2", "16 / 1.2", "700", "head"), ("Eyebrow, filter", "15 / 1.3", "15 / 1.3", "600", "head"),
             ("Metadata", "14 / 1.5", "14 / 1.5", "400", "body")],
    "clear": [("Page headline", "56 / 1.1", "36 / 1.15", "500", "head"), ("Section heading", "40 / 1.15", "32 / 1.2", "500", "head"),
              ("Component heading", "28 / 1.25", "26 / 1.25", "500", "head"), ("Lead", "24 / 1.45", "22 / 1.45", "400", "body"),
              ("Reading text", "20 / 1.6", "20 / 1.6", "400", "body"), ("Navigation, button", "18 / 1.25", "18 / 1.25", "500", "head"),
              ("Eyebrow", "18 / 1.25", "18 / 1.25", "500", "head"), ("Metadata", "16 / 1.4", "16 / 1.4", "400", "body")],
    "bridge": [("Page headline", "48 / 1.12", "32 / 1.2", "600", "head"), ("Section heading", "32 / 1.2", "26 / 1.25", "600", "head"),
               ("Component heading", "22 / 1.3", "20 / 1.3", "600", "head"), ("Lead", "21 / 1.5", "19 / 1.5", "400", "body"),
               ("Reading text", "18 / 1.6", "18 / 1.6", "400", "body"), ("Navigation, button", "16 / 1.2", "17 / 1.2", "600", "head"),
               ("Eyebrow", "15 / 1.3", "15 / 1.3", "600", "head"), ("Metadata", "15 / 1.45", "15 / 1.45", "400", "body")],
    "timetable": [("Page headline", "80 / 0.96", "44 / 1", "800", "head"), ("Section heading", "36 / 1.05", "28 / 1.05", "800", "head"),
                  ("Component heading", "22 / 1.1", "22 / 1.1", "800", "head"), ("Lead", "19 / 1.42", "18 / 1.45", "400", "body"),
                  ("Reading text", "18 / 1.5", "18 / 1.5", "400", "body"), ("Navigation, button", "17 / 1.2", "17 / 1.2", "600", "body"),
                  ("Table text", "19 / 1.25", "18 / 1.25", "500", "head"), ("Column label", "15 / 1.2", "15 / 1.2", "700", "head"),
                  ("Metadata", "16 / 1.35", "16 / 1.35", "400", "body")],
    "layers": [("Page headline", "80 / 1", "38 / 1.08", "600", "head"), ("Section heading", "40 / 1.1", "30 / 1.15", "600", "head"),
               ("Level name, closed layer", "36 / 1.05", "26 / 1.1", "600", "head"), ("Component heading", "24 / 1.2", "22 / 1.2", "600", "head"),
               ("Lead", "21 / 1.5", "19 / 1.5", "400", "body"), ("Reading text", "18 / 1.6", "18 / 1.6", "400", "body"),
               ("Navigation, button", "17 / 1.2", "17 / 1.2", "600", "body"), ("Metadata", "16 / 1.45", "16 / 1.45", "400", "body")],
    "planes": [("Page headline", "66 / 1.02", "38 / 1.05", "500", "head"), ("Section heading", "48 / 1.05", "32 / 1.1", "500", "head"),
               ("Component heading", "26 / 1.2", "24 / 1.2", "500", "head"), ("Lead", "20 / 1.4", "19 / 1.4", "400", "body"),
               ("Reading text", "19 / 1.5", "19 / 1.5", "400", "body"), ("Navigation, button", "18 / 1.2", "18 / 1.2", "500", "head"),
               ("Metadata", "16 / 1.45", "16 / 1.45", "400", "body")],
    "norm": [("Page headline", "60 / 1.04", "36 / 1.1", "700", "head"), ("Section heading", "36 / 1.12", "28 / 1.15", "700", "head"),
             ("Component heading", "22 / 1.25", "20 / 1.25", "700", "head"), ("Lead", "21 / 1.45", "19 / 1.45", "400", "body"),
             ("Reading text", "18 / 1.6", "18 / 1.6", "400", "body"), ("Navigation, button", "17 / 1.2, width 88", "17 / 1.2, width 88", "600", "head"),
             ("Clause number", "20 / 1, width 75", "18 / 1, width 75", "700", "head"), ("Metadata", "15 / 1.45", "15 / 1.45", "400", "body")],
}
FONTS = {
    "warm": {"head": ("Montserrat", '"Montserrat", "Helvetica Neue", Arial, sans-serif'), "body": ("Montserrat", '"Montserrat", "Helvetica Neue", Arial, sans-serif')},
    "clear": {"head": ("Barlow", '"Barlow", "Helvetica Neue", Arial, sans-serif'),
              "body": ("Barlow", '"Barlow", "Helvetica Neue", Arial, sans-serif')},
    "bridge": {"head": ("Montserrat", '"Montserrat", "Helvetica Neue", Arial, sans-serif'), "body": ("Source Sans 3", '"Source Sans 3", "Segoe UI", Arial, sans-serif')},
    "timetable": {"head": ("Sofia Sans Condensed", '"Sofia Sans Condensed", "Arial Narrow", Arial, sans-serif'),
                  "body": ("Sofia Sans", '"Sofia Sans", "Helvetica Neue", Arial, sans-serif')},
    "layers": {"head": ("Zilla Slab", '"Zilla Slab", Rockwell, Georgia, serif'),
               "body": ("Atkinson Hyperlegible Next", '"Atkinson Hyperlegible Next", "Helvetica Neue", Arial, sans-serif')},
    "planes": {"head": ("Jost", '"Jost", "Century Gothic", "Helvetica Neue", Arial, sans-serif'),
               "body": ("Jost", '"Jost", "Century Gothic", "Helvetica Neue", Arial, sans-serif')},
    "norm": {"head": ("Archivo", '"Archivo", "Helvetica Neue", Arial, sans-serif'), "body": ("Archivo", '"Archivo", "Helvetica Neue", Arial, sans-serif')},
}
# which family sets navigation, buttons, chips and form labels
UI = {"warm": "head", "clear": "head", "bridge": "head", "timetable": "body", "layers": "body", "planes": "head", "norm": "head"}
SHAPE = {"warm": {"button": "999px", "card": "14px", "input": "4px"}, "clear": {"button": "0", "card": "0", "input": "0"},
         "bridge": {"button": "6px", "card": "6px", "input": "6px"},
         "timetable": {"button": "0", "card": "0", "input": "0"}, "layers": {"button": "4px", "card": "0", "input": "4px"},
         "planes": {"button": "0", "card": "0", "input": "0"}, "norm": {"button": "0", "card": "0", "input": "0"}}

GRAD = "linear-gradient(90deg, #F36321 0%, #FD9800 55%, #FDB619 100%)"
HERO_GRAD = "linear-gradient(90deg, #F36321 0%, #F36321 45%, #FD9800 80%, #FDB619 100%)"
# everything the specimens need that is not a palette value
LOOK = {
    "warm": {"canvas": "Page", "paper": "White", "surface": "Mist", "ink": "Ink", "body": "Body", "primary": "Teal", "band": "Teal",
             "deep": "Navy", "accent": "Orange", "link": "Teal", "line": "Line", "control": "Control", "ok": "Success", "err": "Error", "focus": "Teal",
             "cta-bg": GRAD, "cta-hover": "linear-gradient(90deg, #F36321 0%, #F36321 30%, #FD9800 100%)", "cta-ink": "#091C24",
             "cta-shadow": "0 8px 16px rgba(243, 99, 33, .28)", "alt-bg": "#fff", "alt-ink": "#091C24", "alt-border": "#0E3C4C",
             "hero-bg": HERO_GRAD, "hero-ink": "#091C24", "lv-bg": "#fff", "lv-bd": "0", "r-chip": "999px", "r-img": "14px",
             "btn-w": "700", "btn-fs": "16px", "btn-ls": "0", "btn-tt": "none", "chip-fs": "15px",
             "eb-fs": "15px", "eb-ls": "0", "eb-tt": "none", "eb-ink": "#2B3A42", "w-head": "700", "w-label": "600", "nav-w": "600",
             "ul": "2px", "ul-c": "currentColor", "hdr-r": "999px", "hdr-sh": "0 4px 14px rgba(9, 28, 36, .12)", "hdr-bd": "0",
             "nav-on": "inset 0 0 0 2px #0E3C4C", "card-bg": "#fff", "card-bd": "0", "chip-bd": "#6B7C87", "chip-on": GRAD, "chip-on-ink": "#091C24",
             "nl-bg": GRAD, "nl-ink": "#091C24", "nl-btn": "#0E3C4C", "nl-btn-ink": "#fff", "prov-w": "96px", "prov-h": "96px", "prov-r": "50%",
             "prov-sh": "0 6px 16px rgba(9, 28, 36, .12)", "prov-bd": "0", "prov-j": "center", "fig-c": "#1D313E", "ava-r": "50%"},
    "clear": {"canvas": "Canvas", "paper": "White", "surface": "Soft", "ink": "Ink", "body": "Body", "primary": "Violet", "band": "Deep",
              "deep": "Deep", "accent": "Orange", "link": "Violet", "line": "Line", "control": "Control", "ok": "Success", "err": "Error", "focus": "Violet",
              "cta-bg": "#3B009A", "cta-hover": "#6A20C8", "cta-ink": "#fff", "cta-shadow": "none", "alt-bg": "#fff", "alt-ink": "#3B009A", "alt-border": "#3B009A",
              "hero-bg": "#fff", "hero-ink": "#211C2B", "lv-bg": "#ECEAF2", "lv-bd": "0", "r-chip": "0", "r-img": "0",
              "btn-w": "500", "btn-fs": "18px", "btn-ls": "0", "btn-tt": "none", "chip-fs": "16px",
              "eb-fs": "18px", "eb-ls": "0", "eb-tt": "none", "eb-ink": "#3B009A", "w-head": "500", "w-label": "500", "nav-w": "500",
              "ul": "1px", "ul-c": "currentColor", "hdr-r": "0", "hdr-sh": "none", "hdr-bd": "1px solid #D8D4DF",
              "nav-on": "inset 0 -2px 0 #3B009A", "card-bg": "#fff", "card-bd": "1px solid #D8D4DF", "chip-bd": "#82788F", "chip-on": "#3B009A", "chip-on-ink": "#fff",
              "nl-bg": "#24123D", "nl-ink": "#fff", "nl-btn": "#fff", "nl-btn-ink": "#3B009A", "prov-w": "120px", "prov-h": "56px", "prov-r": "0",
              "prov-sh": "none", "prov-bd": "1px dashed #82788F", "prov-j": "flex-start", "fig-c": "#211C2B", "ava-r": "0"},
    "bridge": {"canvas": "White", "paper": "White", "surface": "Mist", "ink": "Ink", "body": "Body", "primary": "Teal", "band": "Teal",
               "deep": "Navy", "accent": "Orange", "link": "Teal", "line": "Line", "control": "Control", "ok": "Success", "err": "Error", "focus": "Teal",
               "cta-bg": "#0E3C4C", "cta-hover": "#1A5266", "cta-ink": "#fff", "cta-shadow": "none", "alt-bg": "#fff", "alt-ink": "#0E3C4C", "alt-border": "#0E3C4C",
               "hero-bg": "#0E3C4C", "hero-ink": "#fff", "lv-bg": "#fff", "lv-bd": "1px solid #D5DEE6", "r-chip": "6px", "r-img": "6px",
               "btn-w": "600", "btn-fs": "16px", "btn-ls": "0", "btn-tt": "none", "chip-fs": "15px",
               "eb-fs": "15px", "eb-ls": "0", "eb-tt": "none", "eb-ink": "#33434C", "w-head": "600", "w-label": "600", "nav-w": "600",
               "ul": "2px", "ul-c": "currentColor", "hdr-r": "6px", "hdr-sh": "none", "hdr-bd": "1px solid #D5DEE6",
               "nav-on": "inset 0 -3px 0 #0E3C4C", "card-bg": "#fff", "card-bd": "1px solid #D5DEE6", "chip-bd": "#6B7C87", "chip-on": "#0E3C4C", "chip-on-ink": "#fff",
               "nl-bg": "#F39200", "nl-ink": "#091C24", "nl-btn": "#091C24", "nl-btn-ink": "#fff", "prov-w": "128px", "prov-h": "64px", "prov-r": "6px",
               "prov-sh": "none", "prov-bd": "1px solid #D5DEE6", "prov-j": "flex-start", "fig-c": "#0E3C4C", "ava-r": "6px"},
    "timetable": {"canvas": "White", "paper": "White", "surface": "Mist", "ink": "Ink", "body": "Body", "primary": "Ink", "band": "Ink",
                  "deep": "Navy", "accent": "Orange", "link": "Teal", "line": "Line", "control": "Control", "ok": "Success", "err": "Error", "focus": "Ink",
                  "cta-bg": "#091C24", "cta-hover": "#0E3C4C", "cta-ink": "#fff", "cta-shadow": "none", "alt-bg": "#fff", "alt-ink": "#091C24", "alt-border": "#091C24",
                  "hero-bg": "#F39200", "hero-ink": "#091C24", "lv-bg": "#fff", "lv-bd": "0", "r-chip": "0", "r-img": "0",
                  "btn-w": "700", "btn-fs": "17px", "btn-ls": "0", "btn-tt": "none", "chip-fs": "16px",
                  "eb-fs": "15px", "eb-ls": "0", "eb-tt": "none", "eb-ink": "#33434C", "w-head": "800", "w-label": "700", "nav-w": "600",
                  "ul": "2px", "ul-c": "currentColor", "hdr-r": "0", "hdr-sh": "none", "hdr-bd": "0",
                  "nav-on": "none", "card-bg": "#fff", "card-bd": "0", "chip-bd": "#091C24", "chip-on": "#091C24", "chip-on-ink": "#fff",
                  "nl-bg": "#1D313E", "nl-ink": "#fff", "nl-btn": "#F39200", "nl-btn-ink": "#091C24", "prov-w": "150px", "prov-h": "64px", "prov-r": "0",
                  "prov-sh": "none", "prov-bd": "1px solid #C3CED6", "prov-j": "flex-start", "fig-c": "#091C24", "ava-r": "0"},
    "layers": {"canvas": "White", "paper": "White", "surface": "Mist", "ink": "Ink", "body": "Body", "primary": "Teal", "band": "Teal",
               "deep": "Navy", "accent": "Orange", "link": "Teal", "line": "Line", "control": "Control", "ok": "Success", "err": "Error", "focus": "Teal",
               "cta-bg": "#0E3C4C", "cta-hover": "#091C24", "cta-ink": "#fff", "cta-shadow": "none", "alt-bg": "#fff", "alt-ink": "#0E3C4C", "alt-border": "#0E3C4C",
               "hero-bg": "#0E3C4C", "hero-ink": "#fff", "lv-bg": "#fff", "lv-bd": "0", "r-chip": "4px", "r-img": "0",
               "btn-w": "600", "btn-fs": "17px", "btn-ls": "0", "btn-tt": "none", "chip-fs": "16px",
               "eb-fs": "15px", "eb-ls": "0", "eb-tt": "none", "eb-ink": "#33434C", "w-head": "600", "w-label": "600", "nav-w": "600",
               "ul": "2px", "ul-c": "currentColor", "hdr-r": "0", "hdr-sh": "none", "hdr-bd": "0",
               "nav-on": "inset 0 -4px 0 #0E3C4C", "card-bg": "#0E3C4C", "card-bd": "0", "chip-bd": "#6B7C87", "chip-on": "#0E3C4C", "chip-on-ink": "#fff",
               "nl-bg": "#0E3C4C", "nl-ink": "#fff", "nl-btn": "#F39200", "nl-btn-ink": "#091C24", "prov-w": "140px", "prov-h": "64px", "prov-r": "0",
               "prov-sh": "none", "prov-bd": "1px solid #D5DEE6", "prov-j": "flex-start", "fig-c": "#0E3C4C", "ava-r": "4px"},
    "planes": {"canvas": "White", "paper": "White", "surface": "Grey", "ink": "Ink", "body": "Body", "primary": "Navy", "band": "Navy",
               "deep": "Navy", "accent": "Orange", "link": "Teal", "line": "Line", "control": "Control", "ok": "Success", "err": "Error", "focus": "Ink",
               "cta-bg": "#091C24", "cta-hover": "#FDB619", "cta-hover-ink": "#091C24", "cta-ink": "#fff", "cta-shadow": "none",
               "alt-bg": "#fff", "alt-ink": "#091C24", "alt-border": "#091C24",
               "hero-bg": "#F39200", "hero-ink": "#091C24", "lv-bg": "#fff", "lv-bd": "0", "r-chip": "0", "r-img": "0",
               "btn-w": "500", "btn-fs": "18px", "btn-ls": "0", "btn-tt": "none", "chip-fs": "17px",
               "eb-fs": "16px", "eb-ls": "0", "eb-tt": "none", "eb-ink": "#2F3F48", "w-head": "500", "w-label": "500", "nav-w": "500",
               "ul": "1px", "ul-c": "currentColor", "hdr-r": "0", "hdr-sh": "none", "hdr-bd": "0",
               "nav-on": "inset 0 -4px 0 #091C24", "card-bg": "#E9EEF2", "card-bd": "0", "chip-bd": "#091C24", "chip-on": "#091C24", "chip-on-ink": "#fff",
               "nl-bg": "#1D313E", "nl-ink": "#fff", "nl-btn": "#F39200", "nl-btn-ink": "#091C24", "prov-w": "132px", "prov-h": "64px", "prov-r": "0",
               "prov-sh": "none", "prov-bd": "0", "prov-j": "flex-start", "fig-c": "#091C24", "ava-r": "0"},
    "norm": {"canvas": "White", "paper": "White", "surface": "Mist", "ink": "Ink", "body": "Body", "primary": "Ink", "band": "Ink",
             "deep": "Navy", "accent": "Orange", "link": "Teal", "line": "Line", "control": "Control", "ok": "Success", "err": "Error", "focus": "Ink",
             "cta-bg": "#F39200", "cta-hover": "#091C24", "cta-hover-ink": "#fff", "cta-ink": "#091C24", "cta-shadow": "none",
             "alt-bg": "#fff", "alt-ink": "#091C24", "alt-border": "#091C24",
             "hero-bg": "#fff", "hero-ink": "#091C24", "lv-bg": "#fff", "lv-bd": "0", "r-chip": "0", "r-img": "0",
             "btn-w": "600", "btn-fs": "17px", "btn-ls": "0", "btn-tt": "none", "chip-fs": "16px",
             "eb-fs": "15px", "eb-ls": "0", "eb-tt": "none", "eb-ink": "#33434C", "w-head": "700", "w-label": "600", "nav-w": "600",
             "ul": "2px", "ul-c": "currentColor", "hdr-r": "0", "hdr-sh": "none", "hdr-bd": "0",
             "nav-on": "none", "card-bg": "#fff", "card-bd": "0", "chip-bd": "#091C24", "chip-on": "#091C24", "chip-on-ink": "#fff",
             "nl-bg": "#F0F4F8", "nl-ink": "#091C24", "nl-btn": "#F39200", "nl-btn-ink": "#091C24", "prov-w": "150px", "prov-h": "64px", "prov-r": "0",
             "prov-sh": "none", "prov-bd": "0", "prov-j": "flex-start", "fig-c": "#091C24", "ava-r": "0"},
}
# pairings added in draft 0.3: messages, the footer bar, selected text, focus rings
for _k in KEYS:
    _names = {n for n, _, _ in PALETTE[_k]}
    _have = {(f, b) for f, b, _ in PAIRS[_k]}
    _paper, _ground = LOOK[_k]["paper"], LOOK[_k]["surface"]
    _new = [("Ink", _ground, "Headings on the second ground, selected search result"), ("Error", _paper, "Error message"),
            ("Success", _paper, "Success message"), ("White", "Ink", "Footer bar"), ("Ink", "Orange", "Selected text"),
            (LOOK[_k]["focus"], _paper, "Focus ring")]
    if _k == "warm":
        _new += [("Teal", "Mist", "Links on Mist"), ("Control", "Mist", "Input border"), ("Teal", "Flame", "Focus ring on the gradient"),
                 ("Orange", "Teal", "Focus ring on Teal")]
    _at = next(i for i, x in enumerate(PAIRS[_k]) if x[2] == "Not used")
    PAIRS[_k][_at:_at] = [x for x in _new if (x[0], x[1]) not in _have and x[0] in _names and x[1] in _names]

# what a direction adds to the token block besides the shared tokens
EXTRA = {
    "timetable": ["--isaqb-label-column: 18rem;  /* left column of the ruling */", "--isaqb-rule: 1px solid #091C24;  /* the ruling and all section lines */",
                  "--isaqb-level-square: 2rem;  /* Ink square with the level letter */"],
    "layers": ["--isaqb-seam: 4px;  /* White joint between two dark layers */", "--isaqb-layer-open: #F39200;  /* exactly one open layer per screen */",
               "--isaqb-motion-layer: 500ms cubic-bezier(.16, 1, .3, 1);  /* the open layer moves */"],
    "planes": ["--isaqb-rail: 6px;  /* Ink rail on a joint, Sun ends of 16px */", "--isaqb-motion-plane: 700ms cubic-bezier(.16, 1, .3, 1);  /* level planes slide */"],
    "norm": ["--isaqb-frame: 2px solid #091C24;  /* around the first screen, and between its fields */", "--isaqb-tab: 2.5rem;  /* Orange clause tab */",
             "--isaqb-width-label: 88%;  /* font-stretch for navigation, buttons, labels */", "--isaqb-width-number: 75%;  /* font-stretch for clause numbers and table figures */"],
}
FOCUS_DARK = {"timetable": "Sun on dark grounds", "layers": "Sun on dark layers, Ink on the open layer", "planes": "Sun on dark planes", "norm": "White on Navy"}
SLUG = {"Table text": "table", "Column label": "column-label", "Level name, closed layer": "level", "Clause number": "clause",
        "Page headline": "h1", "Section heading": "h2", "Component heading": "h3", "Lead": "lead", "Reading text": "reading",
        "Navigation": "nav", "Navigation, button": "control", "Button": "button", "Eyebrow, filter": "eyebrow", "Eyebrow": "eyebrow", "Metadata": "meta"}
SHADOWS = {"cta-shadow": "button", "prov-sh": "tile", "hdr-sh": "header"}


SIZES = {"warm": {"h1": "48px", "h2": "34px", "h3": "22px", "lead": "20px", "p": "17px"},
         "clear": {"h1": "56px", "h2": "40px", "h3": "28px", "lead": "24px", "p": "20px"},
         "bridge": {"h1": "48px", "h2": "32px", "h3": "22px", "lead": "21px", "p": "18px"},
         "timetable": {"h1": "80px", "h2": "36px", "h3": "22px", "lead": "19px", "p": "18px"},
         "layers": {"h1": "80px", "h2": "40px", "h3": "24px", "lead": "21px", "p": "18px"},
         "planes": {"h1": "66px", "h2": "48px", "h3": "26px", "lead": "20px", "p": "19px"},
         "norm": {"h1": "60px", "h2": "36px", "h3": "22px", "lead": "21px", "p": "18px"}}
# measured on 10 December 2026: at these widths a line of reading text holds 70 to 71 characters, in English and in German.
# At 720px it held 83 to 96, against the rule of 55 to 75.
READ = {"warm": 608, "clear": 608, "bridge": 528, "timetable": 544, "layers": 560, "planes": 560, "norm": 560}
LH = {"Page headline": "lh-h1", "Section heading": "lh-h2", "Component heading": "lh-h3", "Lead": "lh-lead", "Reading text": "lh-p"}
# what a direction needs in its own CSS
OWN_CSS = {"warm": "the gradient, the wave and the photo with the half-round end", "clear": "the short rule",
           "bridge": "the slanted marker and the cut edge of the hero",
           "timetable": "the ruling, the board table and the level square", "layers": "the layer stack, its seam and the open layer",
           "planes": "the plane grid and the rails", "norm": "the frame, the title block and the clause tabs"}

ICONS = {
    "cert": '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M7 8h10M7 11h5"/><circle cx="16" cy="16" r="2.5"/><path d="M14.6 18.2 14 21l2-1 2 1-.6-2.8"/>',
    "exam": '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
    "body": '<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6M3 20h18"/>',
    "book": '<path d="M4 5c3-1 5-1 8 1 3-2 5-2 8-1v13c-3-1-5-1-8 1-3-2-5-2-8-1z"/><path d="M12 6v13"/>',
}
# icons of controls and messages: 24px grid, 1.75px stroke, drawn for this guide
UI_ICONS = {
    "SEARCH": '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    "INFO": '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    "OK": '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6.5"/>',
    "ERR": '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v5M12 17.5v.5"/>',
    "CHECK": '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    # added in draft 0.4: the header and the language switch
    "DOWN": '<path d="M6 9l6 6 6-6"/>',
    "MENU": '<path d="M4 7h16M4 12h16M4 17h16"/>',
    "GLOBE": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.6 3.6 5.6 3.6 9s-1.2 6.4-3.6 9c-2.4-2.6-3.6-5.6-3.6-9S9.6 5.6 12 3z"/>',
    # added in draft 0.5: the menu links, the partner cards and the FAQ
    "HELP": '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-.9.8-.9 1.4v.3M12 16.5v.5"/>',
    "MAIL": '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    "LOAD": '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4 19.5h16"/>',
    "TERMS": '<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 12.5h4"/>',
    "NEWS": '<rect x="3.5" y="5" width="17" height="14" rx="1.5"/><path d="M7 9h10M7 12.5h10M7 16h6"/>',
    "PEN": '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
    "HOUSE": '<path d="M4 20V10l8-6 8 6v10z"/><path d="M9.5 20v-6h5v6"/>',
    "SCHOOL": '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5V16c3 2.5 8 2.5 11 0v-4.5M21.5 9.5V15"/>',
    "CLOSE": '<path d="M6 6l12 12M18 6 6 18"/>',
}
# "chevron" since version 1.0. "wave" builds the signature of the drafts. render() sets it.
SIG = "chevron"
# the cut of version A2: a line at 24 degrees, and one bar along it. Ground and bar take their colours from the stylesheet.
CUT = ('<svg class="cut" viewBox="0 0 380 170" aria-hidden="true"><path class="cut-g" d="M0 170 380 0V176H0z"/>'
       '<path class="cut-b" d="M0 170 330 22.4 352.6 38.2 58.1 170z"/></svg>')
WAVE = ('<svg class="wave" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">'
        '<path d="M0 30C260 70 470 0 760 22c200 15 320 42 440 14v24H0z" fill="var(--surface)"/></svg>')
CARD_ITEMS = [("cert", "Certification", "The three CPSA levels and how they build on each other.", "See the levels"),
              ("exam", "Exams", "How the Foundation and Advanced exams work.", "About the exams"),
              ("body", '<span lang="de" style="hyphens:manual">Zertifi&shy;zierungs&shy;stellen</span>', "Independent bodies that examine and certify.", "Find a body"),
              ("book", "Curricula", "What each training teaches, free to read.", "Read the curricula")]

WIRE = [("Home", "entwurf_1, entwurf_2. Reordered: the levels and the training dates stand before news.",
         [("hd", "Header"), ("he", "Tall hero, one action"), ("tl", "The two levels"), ("tx", "Find a training"), ("tl", "News and blog teasers"), ("", "Figures"),
          ("bd", "Newsletter"), ("", "Provider logos"), ("ft", "Footer")]),
        ("Hub", "Zertifizierungen, Trainings, Partner, Über uns, News & Events. Partners has two partner cards and a comparison",
         [("hd", "Header"), ("he sm", "Title band"), ("tx", "Intro"), ("tl", "Up to four entry cards"), ("tx", "Text"), ("bd", "Newsletter"), ("", "Provider logos"), ("ft", "Footer")]),
        ("List", "Blog, News. Also the FAQ, with its topics as jump links instead of a filter",
         [("hd", "Header"), ("he sm", "Title band"), ("", "Topic filter"), ("tl", "Article teasers"), ("", "Pagination"), ("bd", "Newsletter"), ("ft", "Footer")]),
        ("Article", "Blog-Artikel, Verhaltenskodex, Community",
         [("hd", "Header"), ("he sm", "Title band"), ("tx", "Title, date, author"), ("tl", "Reading column"), ("", "Share row, author box"), ("tl", "Related articles"), ("ft", "Footer")]),
        ("Form and message", "Kontakt, 404",
         [("hd", "Header"), ("he sm", "Title band"), ("tx", "Message or addresses"), ("tl", "Form, or one button"), ("bd", "Newsletter"), ("ft", "Footer")]),
        ("Results", "Not in the samples: search results, training finder",
         [("hd", "Header"), ("he sm", "Title band"), ("tx", "Query or filters"), ("tl", "Result rows"), ("", "Pagination"), ("ft", "Footer")])]


def lum(hexv):
    hexv = hexv.lstrip("#")
    ch = [int(hexv[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in ch]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def ratio(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)


def only(key, inner, tag="div"):
    return f'<{tag} class="only {CLS[key]}">{inner}</{tag}>'


def pal(key):
    return {n: h for n, h, _ in PALETTE[key]}


def tokens():
    out = []
    for k in KEYS:
        p, look = pal(k), LOOK[k]
        d = {}
        for name, val in look.items():
            d[name] = p.get(val, val)
        d.update({"r-btn": SHAPE[k]["button"], "r-card": SHAPE[k]["card"], "r-input": SHAPE[k]["input"],
                  "f-head": FONTS[k]["head"][1], "f-body": FONTS[k]["body"][1], "f-ui": FONTS[k][UI[k]][1]})
        d.update(SIZES[k])
        d["read"] = f"{READ[k]}px"
        # a caption is 14px: the same number of characters needs a narrower box than reading text
        d["cap"] = str(round(READ[k] * 14 / float(SIZES[k]["p"].replace("px", "")))) + "px"
        for role, desk, _, _, _ in TYPE[k]:
            if role in LH:
                d[LH[role]] = desk.split("/")[1].strip()
        body = ";".join(f"--{n}:{v}" for n, v in d.items())
        sel = '#guide,#guide[data-v="warm"]' if k == "warm" else f'#guide[data-v="{k}"]'
        out.append(f"{sel}{{{body}}}")
    return "\n".join(out)


def swatches():
    out = []
    for k in KEYS:
        items = "".join(f'<div class="swt"><i style="background:{h}"></i><div><b>{html.escape(n)}</b><code>{h}</code><span>{html.escape(j)}</span></div></div>'
                        for n, h, j in PALETTE[k])
        out.append(only(k, f'<div class="sws">{items}</div>'))
    return "".join(out)


def contrast():
    out = []
    for k in KEYS:
        p = pal(k)
        rows = ""
        for fg, bg, use in PAIRS[k]:
            r = ratio(p[fg], p[bg])
            if use == "Input border" or use.startswith("Focus ring"):
                verdict = ('v-ok', "Passes for borders" if use == "Input border" else "Passes for a focus ring") if r >= 3 else ('v-no', "No-go")
            elif r >= 4.5:
                verdict = ('v-ok', "Passes for text")
            elif r >= 3:
                verdict = ('v-lg', "Large text only")
            else:
                verdict = ('v-no', "No-go")
            rows += (f'<tr><td><span class="pair" style="color:{p[fg]};background:{p[bg]}">{fg} on {bg}</span></td>'
                     f'<td class="num">{r:.2f}:1</td><td class="verdict {verdict[0]}">{verdict[1]}</td><td>{use}</td></tr>')
        out.append(only(k, f'<table><thead><tr><th scope="col">Pairing</th><th scope="col">Ratio</th><th scope="col">Result</th><th scope="col">Use</th></tr></thead><tbody>{rows}</tbody></table>'))
    return "".join(out)


def typescale():
    out = []
    for k in KEYS:
        rows = "".join(f'<tr><td>{r}</td><td class="num">{d}</td><td class="num">{m}</td><td class="num">{w}</td><td>{FONTS[k][f][0]}</td></tr>'
                       for r, d, m, w, f in TYPE[k])
        out.append(only(k, f'<table><thead><tr><th scope="col">Role</th><th scope="col">Desktop px / line height</th><th scope="col">Phone, below 544px</th><th scope="col">Weight</th><th scope="col">Family</th></tr></thead><tbody>{rows}</tbody></table>'))
    return "".join(out)


def build_table(k):
    t = {r[0]: r for r in TYPE[k]}
    base, h1, h2 = t["Reading text"], t["Page headline"], t["Section heading"]
    rows = [("Generator", "Astro builds static pages from Markdown. No WordPress and no page builder."),
            ("Tokens", "One stylesheet with the custom properties below. Templates use tokens, never hex values."),
            ("Typography, base", f'{FONTS[k]["body"][0]}, {base[3]}, {base[1]}'),
            ("Typography, headings H1 / H2", f'{FONTS[k]["head"][0]}, {h1[3]}: {h1[1]} · {h2[1]}'),
            ("Buttons", f'Radius {SHAPE[k]["button"]}, minimum height 48px, padding 8px 28px, sentence case'),
            ("Fields", f'Radius {SHAPE[k]["input"]}, minimum height 48px, padding 12px 16px, border 1.5px'),
            ("Filters and header controls", "Minimum height 44px, padding 0 16px"),
            ("Container", f"Width 1240px, reading width {READ[k]}px, 12 columns with 24px between them"),
            ("Header", "Logo, four main entries, the More button, search, the language button. Stays visible while scrolling. Below 921px the More button is labelled Menu and holds every entry."),
            ("Breakpoints", "921px and 544px"),
            ("Fonts", "WOFF2 files served from isaqb.org, no font service. The latin files are in <code>atrium-sandbox/layout/brand-guide-v4/assets/fonts/</code>."),
            ("Without JavaScript", "Every page shows its content. The search sends its form to the results page, and the logo marquee is a static row."),
            ("Own CSS", ("The gradient, the cut with its bar, the level path, the mark and the photo with the half-round end"
                         if k == "warm" and SIG == "chevron" else OWN_CSS[k].capitalize()) + ".")]
    body = "".join(f"<tr><td>{a}</td><td>{b}</td></tr>" for a, b in rows)
    return only(k, f'<table><thead><tr><th scope="col">Build setting</th><th scope="col">Value</th></tr></thead><tbody>{body}</tbody></table>')


def build_tables():
    return "".join(build_table(k) for k in KEYS)


def rem(px):
    return f"{float(px) / 16:g}rem"


def css_lines(k):
    """The CSS custom properties of direction k, as lines: chapter 13 shows them, and the tokens file holds them."""
    p, look = pal(k), LOOK[k]
    lines = [":root {"]
    for n, h, j in PALETTE[k]:
        lines.append(f"  --isaqb-{n.lower().replace(' ', '-')}: {h};  /* {j} */")
    if k == "warm":
        lines.append(f"  --isaqb-gradient: {GRAD};")
        lines.append(f"  --isaqb-gradient-hero: {HERO_GRAD};")
        if SIG == "chevron":
            lines += ["  --isaqb-chevron-fall: 35deg;  /* the upper arm of the logo's chevron */",
                      "  --isaqb-chevron-rise: 24deg;  /* the lower arm, and every cut and bar */",
                      "  --isaqb-cut-width: 300px;  /* below a hero. 200px below a title band, 220px at the footer */",
                      "  /* a cut is never wider than 42% of its band */",
                      "  /* the cut, in a viewBox of 380 by 170. Ground: M0 170 380 0V170z */",
                      "  /*   its bar: M0 170 330 22.4 352.6 38.2 58.1 170z */",
                      "  /* the footer cut, in a viewBox of 300 by 134. Ground: M0 0H300L0 134z */",
                      "  /*   its bar: M0 112 225 11.5 244.2 24.9 0 134z */",
                      "  /* the mark, in a viewBox of 12 by 14: M2 2.2 10.2 7.9 2 11.6, stroke 2.2, no fill */",
                      "  /* a step of the level path, 56px high:",
                      "     polygon(0 0, calc(100% - 49px) 0, 100% 61%, calc(100% - 49px) 100%, 0 100%, 49px 61%) */"]
        else:
            lines.append("  --isaqb-wave-height: 60px;  /* below a hero. 46px below a title band */")
            lines.append("  /* the wave, in a viewBox of 1200 by 60: M0 30C260 70 470 0 760 22c200 15 320 42 440 14v24H0z */")
    if k == "bridge":
        lines.append("  --isaqb-slant: 24deg;  /* marker 30 by 10px, and the hero cut */")
    lines += ["  " + x for x in EXTRA.get(k, [])]
    lines.append(f"  --isaqb-button-hover: {look['cta-hover']};  /* plus a 2px underline on the label */")
    if "cta-hover-ink" in look:
        lines.append(f"  --isaqb-button-hover-label: {look['cta-hover-ink']};")
    for part, v in SHAPE[k].items():
        lines.append(f"  --isaqb-radius-{part}: {v};")
    for token, name in SHADOWS.items():
        if look[token] != "none":
            lines.append(f"  --isaqb-shadow-{name}: {look[token]};")
    lines.append(f"  --isaqb-font-heading: {FONTS[k]['head'][1]};")
    lines.append(f"  --isaqb-font-body: {FONTS[k]['body'][1]};")
    if UI[k] != "head":
        lines.append(f"  --isaqb-font-control: var(--isaqb-font-{UI[k]});  /* navigation, buttons, filters, form labels */")
    lines.append("  --isaqb-font-code: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;  /* no file is loaded for code */")
    for role, desk, phone, weight, _ in TYPE[k]:
        size, rest = [s.strip() for s in desk.split("/", 1)]
        psize, prest = [s.strip() for s in phone.split("/", 1)]
        lines.append(f"  --isaqb-text-{SLUG[role]}: {rem(size)};  /* {size}px / {rest}, weight {weight}. Phone: {rem(psize)} ({psize}px / {prest}) */")
    for v in [4, 8, 12, 16, 24, 32, 40, 64, 96]:
        lines.append(f"  --isaqb-space-{v}: {v}px;")
    lines.append("  --isaqb-space-section: 96px;  /* 64px below 544px */")
    ul = look["ul-c"] if look["ul-c"] != "currentColor" else "currentColor"
    lines += [f"  --isaqb-link-underline: {look['ul']} {ul};",
              f"  --isaqb-focus-ring: 3px solid {p[look['focus']]};  /* offset 3px. {FOCUS_DARK.get(k, 'Orange on dark grounds')} */",
              "  --isaqb-motion-state: 180ms ease-out;",
              f"  --isaqb-selection: {p[look['accent']]};  /* selected text, with Ink */",
              f"  --isaqb-accent-color: {p[look['primary']]};  /* native checkboxes, radio buttons, the text cursor */",
              "  --isaqb-target: 44px;", "  --isaqb-button-height: 48px;",
              "  --isaqb-width-content: 1240px;", f"  --isaqb-width-reading: {rem(READ[k])};  /* {READ[k]}px */",
              "  --isaqb-grid-columns: 12;", "  --isaqb-grid-gutter: 24px;",
              "  /* Breakpoints, as numbers because media queries cannot read custom properties:",
              "     phone below 544px, menu button below 921px */", "}"]
    return lines


def cssblock():
    out = []
    for k in KEYS:
        lines = css_lines(k)
        out.append(only(k, f'<pre tabindex="0" role="region" aria-label="CSS tokens">{html.escape(chr(10).join(lines))}</pre>'))
    return "".join(out)


def hero():
    chev = SIG == "chevron"
    steps = ('<li{0}><b>CPSA-F</b><span>Foundation Level</span></li><li{0}><b>CPSA-A</b><span>Advanced Level</span></li>'
             )  # the Expert Level has no training: no step, no button on the home page
    # version A2: in direction A the three levels are a path below the buttons, and the column on the right stays free for the cut
    path = '<div class="lvp only w"><ol class="path" aria-label="The levels with trainings">' + steps.format("") + '</ol></div>' if chev else ""
    levels = ('<span class="only c b">Each of the three levels on the right is a link to its page.</span>'
              '<span class="only w">The two levels with trainings are a path of two links, from Foundation to Advanced. The Expert Level has no training and no step here. The cut and its bar close the band at the lower right.</span>'
              if chev else
              'Each of the three levels on the right is a link to its page.<span class="only w"> They have 14px corners, as cards do, so nobody takes them for buttons.</span>')
    return ('<div class="only w c b"><div class="hero"><div class="hero-copy"><span class="sig"></span>'
            '<p class="eyebrow">Certified Professional for Software Architecture</p>'
            '<h3>The international standard for software architecture training and certification</h3>'
            '<p class="hero-lead only c b">Public curricula, accredited trainings, independent exams.</p>'
            '<div class="row"><span class="btn">Find a training</span><span class="btn alt only w b">See the levels</span>'
            '<a class="lnk only c" href="#c01">See the certification levels</a></div>' + path + '</div>'
            '<div class="hero-art' + (" only c b" if chev else "") + '"><ul class="levels" aria-label="The three certification levels">'
            + steps.format(' class="lv"') + '</ul></div>' + (CUT if chev else WAVE) + '</div>'
            '<p class="cap" style="margin-top:12px">The first screen of the home page. The headline is the page headline of the type scale. '
            + levels + '</p></div>')


def cards():
    items = "".join(f'<a class="card" href="#c06"><span class="card-art"><svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[i]}</svg></span>'
                    f'<span class="card-tx"><b>{t}</b><span>{d}</span></span><span class="card-go"><em>{a}</em></span></a>' for i, t, d, a in CARD_ITEMS)
    return f'<div class="cards">{items}</div>'


def wireframes():
    out = ""
    for name, pages, blocks in WIRE:
        out += f'<div class="wf"><h4>{name}</h4>' + "".join(f'<i class="{c}">{t}</i>' for c, t in blocks) + f'<p>Covers: {html.escape(pages)}</p></div>'
    return out


def fonts():
    """@font-face rules with the WOFF2 files inside, so the guide loads nothing from a font service."""
    d = HERE / "assets" / "fonts"
    out = []
    for f in json.loads((d / "fonts.json").read_text()):
        data = base64.b64encode((d / f["file"]).read_bytes()).decode()
        stretch = f"font-stretch:{f['stretch']};" if f["stretch"] else ""
        out.append(f"@font-face{{font-family:'{f['family']}';font-style:{f['style']};font-weight:{f['weight']};{stretch}font-display:swap;"
                   f"src:url(data:font/woff2;base64,{data}) format('woff2');unicode-range:{f['range']}}}")
    return "\n".join(out)


def datauri(path):
    kind = "jpeg" if path.endswith(".jpg") else "png"
    return f"data:image/{kind};base64," + base64.b64encode((HERE / "assets" / path).read_bytes()).decode()


def render(sig="wave"):
    global SIG
    SIG = sig
    t = (HERE / "template.html").read_text()
    pw = pal("warm")
    repl = {"FONTS": fonts(), "TOKENS": tokens(), "SWATCHES": swatches(), "CONTRAST": contrast(), "TYPESCALE": typescale(), "BUILD": build_tables(),
            "WAVE": CUT if sig == "chevron" else WAVE,
            "CSSBLOCK": cssblock(), "HERO": hero(), "CARDS": cards(), "WIREFRAMES": wireframes(),
            "LOGO": datauri("isaqb-logo.png"), "CPSA_F": datauri("cpsa-f.png"), "CPSA_A": datauri("cpsa-a.png"),
            "WK_HOME": datauri("wolkenhart/home.jpg"), "WK_HUB": datauri("wolkenhart/hub.jpg"),
            "WK_ARTICLE": datauri("wolkenhart/article.jpg"), "WK_CONTACT": datauri("wolkenhart/contact.jpg"),
            "DATE": DATE, "VERSION": VERSION,
            "WHITE_ON_SUN": f'{ratio("#FFFFFF", pw["Sun"]):.2f}', "WHITE_ON_FLAME": f'{ratio("#FFFFFF", pw["Flame"]):.2f}'}
    for name, d in UI_ICONS.items():
        repl["I_" + name] = f'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>'
    for k, v in repl.items():
        t = t.replace("{{" + k + "}}", v)
    # the orange differs per direction, so this number is direction-specific
    oow = "".join(f'<span class="only {CLS[k]}">{ratio(pal(k)["Orange"], "#FFFFFF"):.2f}</span>' for k in KEYS)
    t = t.replace("{{ORANGE_ON_WHITE}}", oow)

    # the two versions of direction A: whole blocks first, then short texts. Neither may hold another placeholder.
    t = re.sub(r"<!--(wave|chevron)-->(.*?)<!--/\1-->", lambda m: m.group(2) if m.group(1) == sig else "", t, flags=re.S)
    t = re.sub(r"\{\{sig\|([^|{}]*)\|([^|{}]*)\}\}", lambda m: m.group(2 if sig == "chevron" else 1), t)
    assert "{{sig" not in t, "a {{sig|..|..}} holds a pipe or a brace: " + t[t.index("{{sig"):][:90]

    vre = r"\{\{v\|(.*?)\|(.*?)\|(.*?)\}\}"
    for m in re.finditer(vre, t, flags=re.S):
        assert t[m.end():m.end() + 4] == "{{x|", "no {{x|..}} for D to G after: " + m.group(0)[:70]

    def variant(keys):
        # only the text of a direction that is built goes into the page
        return lambda m: "".join(f'<span class="only {CLS[k]}">{txt}</span>' for k, txt in zip(keys, m.groups()) if txt and k in KEYS)
    t = re.sub(r"\{\{v\|(.*?)\|(.*?)\|(.*?)\}\}", variant(OLD), t, flags=re.S)
    t = re.sub(r"\{\{x\|(.*?)\|(.*?)\|(.*?)\|(.*?)\}\}", variant(NEW), t, flags=re.S)
    t = re.sub(r"\{\{ratio\|(#\w+)\|(#\w+)\}\}", lambda m: f"{ratio(m.group(1), m.group(2)):.1f}", t)
    left = re.findall(r"\{\{[^}]*\}\}", t)
    assert not left, f"unfilled placeholders: {left[:5]}"
    return t


def shell_of(head, body):
    return ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<style>body{margin:0}img{max-width:100%}</style>\n' + head + '</head>\n<body>\n' + body + '\n</body>\n</html>\n')


def main():
    DIST.mkdir(exist_ok=True)
    page = render("chevron")
    head, body = page.split("<!--BODY-->")
    one = shell_of(head, body)
    a = '<div id="guide" data-v="warm">'
    assert one.count(a) == 1, a
    one = one.replace(a, '<div id="guide" data-v="warm" data-sig="chevron">')
    # no direction menu and no link to another version: B to G and the wave are not built
    assert 'id="dir"' not in one and "<option value=" not in one.split("<main")[0]
    assert "A-warm-" not in one and f"version {VERSION}" in one
    guide = DIST / f"isaqb-brand-guide-{VERSION}.html"
    guide.write_text(one)
    tokens_css = DIST / f"isaqb-brand-tokens-{VERSION}.css"
    tokens_css.write_text(f"/* iSAQB brand tokens, version {VERSION} of {DATE}. Generated by build.py of the iSAQB brand guide\n"
                          "   (https://github.com/isaqb-org/atrium/tree/main/isaqb-brand-guide). Do not edit a copy: change build.py and rebuild. */\n"
                          + "\n".join(css_lines("warm")) + "\n")
    if "--pdf" in sys.argv:
        chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
        subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=4000",
                        f"--print-to-pdf={guide.with_suffix('.pdf')}", guide.as_uri()], check=True, capture_output=True)
    for f in sorted(DIST.iterdir()):
        print(f"{f.stat().st_size / 1024:8.0f} KB  {f.name}")


if __name__ == "__main__":
    main()
