# תוכנית החזרת גוגל אדס, Florida Breeze Air Duct

נכתב ב־24 בדצמבר 2026. החשבון: florida services, ‏3740553360.
כל המספרים כאן נמשכו מהחשבון באותו יום.

## מה מצאתי בחשבון

| קמפיין | מתי רץ | הוצאה | קליקים | המרות |
|---|---|---|---|---|
| קמפיין לידים באתר | מאי 2026 | $393.94 | 25 | 0 |
| קמפיין לידים dryer | מאי 2026 | $463.64 | 6 | 0 |
| FBAD Search South Florida (EN/ES) | ספטמבר 2026 | $28.78 | 4 | 0 |

- **הקמפיינים של מאי היו בזבוז:** $857 על 31 קליקים. בקמפיין הדרייר יצא בערך $77 לקליק, והוא בכלל הופיע על "air duct cleaning".
- **FBAD בנוי טוב אבל כמעט לא רץ:** יש בו 5 קבוצות ממוקדות ("Pockets": ריח עובש, עובש בתעלות, מחיר תעלות, מחיר דרייר, ספרדית), 2 קבוצות רחבות מושבתות, כ־50 מילים שליליות ו־3 מחוזות. התקציב הוא $30 ליום, והבידינג הוא מקסימום קליקים.

## ⛔ חובה לתקן לפני ההפעלה

1. **תוסף השיחות (Call asset) מפנה למספרים הלא נכונים:**
   - (813) 300-1379, המספר של הגראז' והדרייר.
   - 561-897-9930, המספר הישן.

   **מה לעשות:** ליצור Call asset חדש עם (786) 788-0118, לשייך אותו לקמפיין FBAD, ולהסיר את שני הישנים.
   מסלול: Campaigns ← FBAD ← Assets ← + Asset ← Call.
2. **מדידת שיחות מהמודעה:** באותו Call asset להפעיל Call reporting, וליצור המרה בשם "Calls from ads" עם סף של 60 שניות שיחה.
   מסלול: Goals ← Conversions ← New conversion action ← Phone calls ← Calls from ads.
3. **ניקוי ההמרות הראשיות.** כרגע מוגדרים כ־Primary:
   - "טופס לקוחות פוטנציאליים - שליחה", טופס לידים של גוגל שלא בשימוש.
   - generate_lead מ־GA4.
   - phone_call מ־GA4.

   **מה לעשות:** להשאיר כ־Primary רק את generate_lead, את phone_call ואת "Calls from ads" החדשה. את טופס הלידים של גוגל להעביר ל־Secondary.

## ההגדרות להפעלה

| הגדרה | ערך |
|---|---|
| קבוצות פעילות | Mainstream Air Duct (EN) **להפעיל**, Pocket 5 ספרדית, Pocket 3 מחיר תעלות, Pocket 1 ריח עובש, Pocket 2 עובש |
| קבוצות כבויות | Mainstream Dryer (EN) ו־Pocket 4 Dryer, כי לדרייר יש אתר נפרד |
| תקציב | $40 ליום, ניסיון של 14 יום (בערך $560) |
| בידינג, שבועיים ראשונים | Maximize clicks, עם תקרת CPC של $12 |
| בידינג, אחרי 15 המרות | Maximize conversions |
| מיקום | Miami-Dade, Broward, Palm Beach. ב־Location options לבחור Presence: people in or regularly in |
| שעות | 24/7, כי אלכס עונה בכל שעה |
| רשתות | Search בלבד, בלי Search partners ובלי Display |

## נוסחי מודעות (RSA)

בתוך טקסט המודעה אין מספר טלפון, כי גוגל פוסל את זה. המספר נכנס דרך ה־Call asset.

**אנגלית, כותרות (עד 30 תווים):**
- Air Duct Cleaning South FL
- $300 to $600 Per System
- New Year Special: $50 Off
- Calls Answered 24/7
- Price Confirmed Before Booking
- Same Week Appointments
- NADCA Standard Cleaning
- Miami, Broward & Palm Beach
- Insured Technicians

**אנגלית, תיאורים (עד 90 תווים):**
- Whole system source removal cleaning, $300 to $600 per system. Price before we book.
- Calls answered 24/7. $50 off a full duct cleaning through January 15.
- Musty smell, dust from the vents or black specks? We clean the ducts and the vents.

**ספרדית, כותרות:**
- Limpieza de Ductos en Miami
- $300 a $600 por Sistema
- Atendemos Llamadas 24/7
- $50 de Descuento Año Nuevo
- Precio Antes de Agendar
- Citas Esta Misma Semana
- Hablamos Español

**ספרדית, תיאורים:**
- Limpieza completa por extracción en la fuente, de $300 a $600 por sistema.
- Atendemos 24/7. $50 de descuento en una limpieza completa hasta el 15 de enero.

כל טענה כאן כבר מופיעה באתר: המחיר, ההנחה של $50 מהפופאפ, "same week", "insured", NADCA ו־24/7 בטלפון. את מודעות ה"New Year" ו־"$50 off" צריך להוריד ב־16 בינואר.

**דפי נחיתה:**
- אנגלית: `/services/air-duct-cleaning/`
- ספרדית: `/es/servicios/air-duct-cleaning/`
- ריח עובש: `/services/air-duct-sanitizing/`, כמו היום.

## מילים שליליות להוסיף

deerfield il, illinois, chicago, coil cleaning kit, filter, filters, lysol, vacuum, shop vac, cost of new ac, ac replacement, hvac installation, near me jobs.
הרשימה הקיימת טובה ונשארת.

## למה לצפות (הערכה, לא הבטחה)

- **עלות לקליק:** בערך $8 עד $15 על ניקוי תעלות בדרום פלורידה, כלומר 3 עד 5 קליקים ביום בתקציב של $40.
- **לידים:** אם 10% עד 15% מהקליקים מתקשרים או משאירים פרטים, בערך ליד אחד כל יומיים. זה 5 עד 8 לידים בשבועיים, בעלות של כ־$60 עד $110 לליד.
- **סייג:** בחשבון הזה אין עדיין היסטוריה של המרות, אז השבוע הראשון הוא לימוד.

## כללי בקרה

| מתי | מה עושים |
|---|---|
| יום 2 ויום 3 | לבדוק את Search terms ולהוסיף שליליות לכל מה שלא רלוונטי |
| יום 7 | לכבות מילות מפתח שהוציאו מעל $60 בלי שיחה או טופס |
| $300 בלי אף ליד | לעצור ולבדוק: את המספר, את דף הנחיתה ואת המילים |
| 15 המרות | לעבור ל־Maximize conversions |
| 16 בינואר | להוריד את נוסחי ה"New Year" וה־"$50 off" |

## מה אני לא יכול לעשות מכאן

את השינויים בחשבון הפרסום (עריכה, הפעלה ותקציב) רק אתה יכול לבצע. החיבור שלי לגוגל אדס מאפשר קריאה בלבד, וגם הוצאת כסף דורשת את האישור שלך. אחרי שתפעיל, אני יכול לבדוק כל יום את מילות החיפוש, את ההוצאה ואת ההמרות, ולהגיד לך מה לכבות.
