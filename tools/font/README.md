# Ellaj, the font

A hand-drawn font based on the ellaj.studio logo. The letters a, d, e, i, j, o, s, t, u and the period come from the logo itself. Everything else is drawn as pen strokes with the same weight and lean.

| File | What's there |
|---|---|
| `settings.py` | Stroke weight, lean, heights and spacing |
| `logo_letters.py` | Cuts the logo's letters out of `src/assets/logo/logo-smooth.svg` |
| `drawn_glyphs.py` | Every other character, as lists of points |
| `build.py` | Puts them together and writes the font files |

To see it, run `npm run dev` and open <http://localhost:5180/tools/font/specimen.html>. You can type in the samples.

After a change, rebuild:

```bash
cd tools/font
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python build.py
```

The files go to `src/assets/fonts/`: `Ellaj-Regular.otf` to install on a computer, `Ellaj-Regular.woff2` for the web.
