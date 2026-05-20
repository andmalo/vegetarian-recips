# 🥦 Ricette Vegetariane

App React per cercare e scoprire ricette vegetariane, costruita con Vite e l'API Spoonacular.

## Funzionalità

- Cerca ricette vegetariane per nome o ingrediente
- Visualizza fino a 12 risultati per ricerca
- Pagina di dettaglio con immagine, tempo di preparazione, porzioni e istruzioni

## Tech stack

- React 18 + Vite
- React Router v6
- Axios
- Spoonacular API
- CSS Modules

## Avvio in locale

1. Clona il repository:
   ```bash
   git clone https://github.com/andmalo/vegetarian-recips.git
   cd vegetarian-recips
   ```

2. Installa le dipendenze:
   ```bash
   npm install
   ```

3. Crea un file `.env` nella root con la tua chiave API Spoonacular:
   ```
   VITE_SPOONACULAR_KEY=la_tua_chiave
   ```

4. Avvia il server di sviluppo:
   ```bash
   npm run dev
   ```

L'app sarà disponibile su `http://localhost:5173`.

## Ottenere una chiave API

Registrati gratuitamente su [spoonacular.com](https://spoonacular.com/food-api) per ottenere la tua API key.
