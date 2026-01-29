# Sprawozdanie z Laboratorium GPT

## Inżynieria GPT we wspomaganiu projektów informatycznych

**Data:** 29 stycznia 2026  
**Projekt:** TicTacToeGame – wersja rozszerzona (Angular)

---

### 1. Wprowadzenie teoretyczne

Współczesna inżynieria oprogramowania przechodzi rewolucję dzięki zastosowaniu Dużych Modeli Językowych (LLM), takich jak GPT (Generative Pre-trained Transformer). Narzędzia te pozwalają na automatyzację procesów wytwórczych, transformację specyfikacji w języku naturalnym bezpośrednio na kod źródłowy oraz wsparcie w refaktoryzacji i testowaniu.

Celem niniejszego laboratorium jest praktyczna weryfikacja przydatności inżynierii GPT w procesie tworzenia aplikacji webowej typu Single Page Application (SPA). Badamy efektywność generowania kodu, jakość powstałych rozwiązań oraz możliwość iteracyjnego doprecyzowywania wymagań w rozmowie z asystentem AI. Szczególny nacisk położono na konfrontację podejścia klasycznego z podejściem wspomaganym przez AI pod kątem szybkości implementacji i zgodności ze specyfikacją.

### 2. Opis wybranego projektu

Zgodnie z punktem 5.2 instrukcji, do realizacji wybrano projekt **TicTacToeGame – wersja rozszerzona** (znana również jako Gomoku lub Kółko i Krzyżyk na dużej planszy).

Charakterystyka projektu:

- **Gra logiczna** dla dwóch graczy.
- **Platforma:** Przeglądarka internetowa (technologia Angular).
- **Logika:** Rozgrywka turowa na planszy o wymiarach NxM.

Projekt został zrealizowany w technologii **Angular** (z wykorzystaniem TypeScript i SCSS), co stanowi nowoczesną alternatywę dla sugerowanego w instrukcji środowiska Windows Forms, zachowując jednak pełną zgodność funkcjonalną algorytmów.

### 3. Specyfikacja projektu

#### 3.1. Wymagania funkcjonalne

- **Plansza:** Siatka o wymiarach 15x15 pól (konfigurowalna).
- **Gracze:** Dwóch graczy (X oraz O) wykonujących ruchy naprzemiennie.
- **Warunek zwycięstwa:** Ułożenie nieprzerwanej linii 5 swoich znaków w poziomie, pionie lub po skosie.
- **Detekcja remisu:** Automatyczne wykrycie sytuacji, w której plansza jest pełna, a żaden gracz nie wygrał.
- **Interfejs:** Możliwość zresetowania gry w dowolnym momencie. Wyświetlanie aktualnego gracza oraz komunikatu o zwycięstwie.

#### 3.2. Wymagania niefunkcjonalne

- **Technologia:** Angular (wersja z Standalone Components).
- **Zarządzanie stanem:** Wykorzystanie Angular Signals (`WritableSignal`) dla zapewnienia reaktywności.
- **Styl:** Minimalistyczny design z wykorzystaniem SCSS/CSS Grid.
- **Responsywność:** Plansza powinna skalować się do okna przeglądarki.

#### 3.3. Algorytmy

- **Sprawdzanie zwycięstwa:** Algorytm zoptymalizowany pod kątem dużych plansz. Zamiast skanowania całej macierzy po każdym ruchu, sprawdzane jest otoczenie ostatnio postawionego znaku w 4 kierunkach (poziom, pion, dwie przekątne).

### 4. Proces transformacji GPT

Proces wytwórczy opierał się na dialogu z modelem GPT, gdzie specyfikacja była stopniowo przekształcana w kod.

#### Etap I: Inicjalizacja

- **Prompt:** "Stwórz czysty projekt Angular z obsługą SCSS."
- **Rezultat:** Wygenerowanie struktury plików `angular.json`, `package.json` oraz katalogu `src`.

#### Etap II: Logika Gry (Klasa `App` component)

- **Prompt:** "Zaimplementuj logikę gry w kółko i krzyżyk na planszy 15x15. Użyj Angular Signals. Warunek wygranej to 5 znaków pod rząd."
- **Transformacja:** GPT wygenerowało klasę `App` zawierającą:
  - Sygnał `board` (tablica 2D).
  - Sygnał `currentPlayer`.
  - Metodę `checkWin` implementującą algorytm przeszukiwania sąsiedztwa w promieniu 4 pól od ostatniego ruchu.

#### Etap III: Warstwa Prezentacji (HTML/SCSS)

- **Prompt:** "Stwórz szablon HTML wyświetlający planszę za pomocą pętli `@for` oraz stylowanie CSS Grid."
- **Rezultat:** Kod HTML z nowoczesną składnią Angular Control Flow (`@if`, `@for`) oraz responsywny SCSS.

### 5. Analiza iteracji

Zastosowano podejście iteracyjne zgodne z metodyką Agile:

1.  **Iteracja 1 (MVP):** Uruchomienie prostej planszy 3x3 (klasyczne kółko i krzyżyk) w celu weryfikacji mechanizmu renderowania.
2.  **Iteracja 2 (Skalowanie):** Zmiana parametrów na 15x15 i 5 znaków wygrywających. Tutaj GPT musiało zmodyfikować algorytm sprawdzania wygranej (z prostego `if` na pętle sprawdzające kierunki), co wykonało poprawnie.
3.  **Iteracja 3 (Styl i UX):** Dodanie podświetlania zwycięzcy, kolorystyki dla graczy X i O oraz przycisku resetu.
4.  **Walidacja:** Kod `app.ts` oraz `app.html` został zweryfikowany pod kątem błędów kompilacji (brak błędów w terminalu).

### 6. Szacunek pracochłonności i jakości

| Parametr                    | Metoda Tradycyjna (Szacunek) | Metoda GPT (Faktyczna) |
| :-------------------------- | :--------------------------- | :--------------------- |
| Czas analizy                | 30 min                       | 10 min                 |
| Czas implementacji (coding) | 180 min (3h)                 | 15 min                 |
| Czas debugowania/poprawek   | 60 min                       | 10 min                 |
| **Suma godzin**             | **4.5 h**                    | **~0.6 h**             |

**Wskaźnik jakości (Q):**
Przyjmując, że finalny kod (TypeScript + HTML + SCSS) to około 200 istotnych linii instrukcji (LOC).

- Tradycyjnie: $Q_{trad} = 200 / 4.5 \approx 44 \text{ LOC/h}$
- Z GPT: $Q_{GPT} = 200 / 0.6 \approx 333 \text{ LOC/h}$

**Obserwacja:** Wskaźnik wydajności przy użyciu GPT wzrósł blisko 7.5-krotnie.

### 7. Porównanie z literaturą

Literatura przedmiotu (badania nad GitHub Copilot, raporty MIT) wskazuje na średnie przyspieszenie prac programistycznych rzędu 30-55% w przypadku zadań o średniej złożoności.
W przypadku tego projektu (Logic-heavy boilerplate), wynik jest znacznie wyższy (ponad 700% przyspieszenia). Wynika to z faktu, że reguły gry w Kółko i Krzyżyk są "wiedzą powszechną" dla modelu, co pozwala mu generować niemal bezbłędny kod za pierwszym podejściem, redukując fazę "trial and error". Jest to zgodne z tezami, że generatywne AI najlepiej sprawdza się w dobrze zdefiniowanych, standardowych problemach algorytmicznych.

### 8. Wnioski końcowe

1.  **Wysoka Efektywność:** Użycie GPT drastycznie skróciło czas prototypowania aplikacji (Etap II transformacji).
2.  **Jakość Kodu:** Wygenerowany kod wykorzystuje najnowsze funkcje frameworka (Angular Signals, Control Flow), co świadczy o aktualności "wiedzy" modelu.
3.  **Rola Programisty:** Rola człowieka przesunęła się z "pisania kodu" na "weryfikację i precyzowanie specyfikacji" (Prompt Engineering).
4.  **Zagrożenia:** Istnieje ryzyko, że bez solidnej wiedzy teoretycznej student nie zauważyłby potencjalnych błędów logicznych (np. w algorytmie WinCondition), dlatego walidacja (Etap III) pozostaje kluczowa.

Projekt został zrealizowany pomyślnie, spełniając wszystkie założenia specyfikacji 5.2.
