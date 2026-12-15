# Ósemka

Aplikacje do przygotowania do egzaminu ósmoklasisty (maj 2027). Strony statyczne, bez logowania; postępy zapisują się w przeglądarce ucznia.

- `site/` – to, co publikuje Netlify: `index.html` (start), `polski/`, `matma/`, `korepetytor/`
- `src/` – źródła strony z matematyki i strony dla korepetytora; `./build.sh` składa je do `site/`
