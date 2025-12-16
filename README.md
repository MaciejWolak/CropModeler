# 🌾 CropModeler - Kalkulator Symulacji Plonowania Roślin

Interaktywna aplikacja webowa do symulacji i prognozowania plonowania roślin uprawnych z uwzględnieniem różnych czynników środowiskowych i agrotechnicznych.

## ✨ Funkcjonalność

### 📊 Parametry Rośliny

Wpisz podstawowe dane o roślinie uprawnej:

- **Norma wysiewu** - w kg/ha (automatycznie przelicza się na ilość nasion)
- **Masa 1 nasiona** - w gramach (MTZ - masa tysiąca ziaren)
- **Liczba kłosów z jednego nasiona** - potencjał krzaczenia rośliny
- **Liczba nasion w kłosie** - efektywność owocowania
- **Zdolność kiełkowania** - procent nasion, które wykiełkują

### 🎯 Automatyczne Obliczenia

Aplikacja automatycznie oblicza:

- ✅ Liczba wykiełkowanych roślin na hektar
- ✅ Całkowita liczba kłosów na hektar
- ✅ Całkowita liczba nasion w zbiorze
- **🎯 URODZAJ TEORETYCZNY** - potencjalny plon bez czynników 外 nych

### 🌍 Czynniki Wpływające na Plon

Dostosuj poziom optymalizacji każdego czynnika (0-100%):

1. **🌱 Jakość gleby**

   - Rodzaj gleby, pH (6.5-7.5 optymalne), zasobność w NPK
   - Max redukcja: -50%

2. **💧 Woda / Opady**

   - Dostęp do wody w okresach krytycznych
   - Max redukcja: -45%

3. **❄️ Warunki klimatyczne & Przymrozki**

   - Temperatura, nasłonecznienie, wiatr, mrozy wiosenne/jesienne
   - Max redukcja: -60%

4. **🐛 Choroby & Szkodniki**
   - Choroby grzybowe (mączniak, rdza, fuzarium), insekty, gryzonie
   - Max redukcja: -70%

### 📈 Wyniki Symulacji

- **URODZAJ TEORETYCZNY** - plon bez uwzględnienia czynników (kg/ha)
- **URODZAJ PROGNOZOWANY** - plon z uwzględnieniem czynników (kg/ha)
- **Procent redukcji** - łączny wpływ wyłączonych/niezoptymalizowanych czynników
- **Tabelka podsumowania** - przegląd wszystkich danych i wyników

## 🚀 Jak Używać

### 1. Uruchomienie

Otwórz plik `index.html` w Live Server:

```bash
# Jeśli masz Live Server extension w VSCode
# Kliknij "Go Live" w pasku dolnym
```

### 2. Wprowadź Dane

- Wpisz parametry rośliny w **Kolumnie 1** (Parametry Rośliny)
- Wszystkie obliczenia są aktualizowane w **czasie rzeczywistym**

### 3. Dostosuj Czynniki

W **Kolumnie 2** (Czynniki na Plon):

- ☑️ **Checkbox włączony** = czynnik wpływa na plon
- 🎚️ **Suwak** = poziom optymalizacji (0% = najgorsza strata, 100% = brak straty)
- ☑️ **Checkbox wyłączony** = czynnik nie wpływa na plon

### 4. Obserwuj Wyniki

W **Kolumnie 3** (Wyniki):

- 🎯 Porównaj urodzaj teoretyczny i prognozowany
- 📊 Przeglądaj szczegółową tabelę podsumowania

## 📋 Przykład Użycia

**Pszenica zwyczajna:**

- Norma wysiewu: 150 kg/ha
- Masa 1 nasiona (MTZ): 50g
- Kłosy/roślina: 3
- Nasiona/kłos: 30
- Kiełkowanie: 95%

**Rezultat bez czynników:**

- Teoretycznie: ~2700 kg/ha

**Po dostosowaniu czynników (gleba słaba, brak wody):**

- Prognoza: ~1350 kg/ha
- Redukcja: -50%

## 🛠️ Struktura Projektu

```
CropModeler/
├── index.html                 # Strona główna
├── app.js                     # Konfiguracja Vue Router
├── styles.css                 # Style CSS
├── components/
│   ├── header/
│   │   └── NavBar.js         # Pasek nawigacji
│   └── footer/
│       └── Footer.js         # Stopka
├── config/
│   ├── routes.js             # Routing aplikacji
│   └── factors.js            # Definicja czynników wpływających
├── layouts/
│   └── MainLayout.js         # Layout główny
└── sections/
    └── CropCalculator.js     # Komponent kalkulatora
```

## ⚙️ Technologia

- **Vue.js 3** - Framework reaktywny
- **Tailwind CSS** - Framework CSS
- **JavaScript (ES6+)** - Logika aplikacji
- **Brak Vue Single File Components (.vue)** - Komponenty jako obiekty JavaScript

## 📝 Notatki

### Konfiguracja Czynników

Czynniki można dostosować w pliku `config/factors.js`:

```javascript
{
  id: "soil",                    // Unikalny identyfikator
  name: "Jakość gleby",         // Nazwa wyświetlana
  description: "...",           // Krótki opis
  icon: "🌱",                   // Emoji
  enabled: true,                // Domyślnie włączony
  impact: 100,                  // Domyślny poziom (0-100)
  maxReduction: 50,             // Maksymalna redukcja w %
  tips: "..."                   // Wskazówka dla użytkownika
}
```

### Jednostki

- **Norma wysiewu**: kg/ha
- **Masa nasiona**: gramy
- **Urodzaj**: kg/ha
- **Kiełkowanie**: procent

## 💡 Wskazówki Użytkownika

1. **Zacznij od danych rzeczywistych** - użyj MTZ (masa tysiąca ziaren) ze świadectwa nasiennego
2. **Dostosuj czynniki do warunków** - każdy rok jest inny, więc zmień poziomy optymalizacji
3. **Porównuj scenariusze** - spróbuj różnych kombinacji, aby zobaczyć wpływ na plon
4. **Używaj jako narzędzie edukacyjne** - dowiedz się, które czynniki mają największy wpływ

## 📄 Licencja

Darmowe narzędzie edukacyjne do celów symulacji i nauki.

## 👨‍💻 Autor

Aplikacja stworzona w Vue.js 3 bez plików `.vue` - idealna do edycji w Live Server.

---

**Wersja:** 1.0  
**Data:** Grudzień 2025  
**Status:** ✅ Działająca
