# SJICHASSO Website

Tovuti ya **St. Joseph Ikelu College of Health and Allied Sciences Students' Organisations**.

## Muundo
- Tovuti tuli (GitHub Pages)
- Firebase (Firestore + Auth) kwa data ya admin
- Admin: `admin.html`

## Jinsi ya kusimamia (Admin)

Ingia kwa: `sjichosso.ikelu@gmail.com`

### Tabs zilizopo
1. **Maombi** – orodha ya maombi, futa, pakua CSV
2. **Wanaojiunga** – wanaojiunga na barua pepe
3. **Picha na video** – hapa ndipo unadhibiti:
   - Logo (nembo)
   - Hero
   - Picha + **jina** la kila kiongozi
   - Video ya YouTube
4. **Habari** – chapisha / hariri / futa
5. **Nyaraka** – Katiba, Kanuni, Kalenda + "Ongeza waraka"

### Kanuni muhimu (kama tulivyokubaliana)
- **Hakuna placeholder automatic**.  
  Picha, jina, cheo, simu au email **huonekana tu** baada ya wewe kuziweka na kuhifadhi kwenye Admin.
- Ikiwa hujapakia picha au hujaiandika jina → kadi hiyo haionekani (au inaonekana tupu bila data bandia).
- Logo inawekwa kupitia Admin (sehemu ya "Nembo").

## Faili muhimu
- `admin.html` – paneli ya usimamizi
- `app.js` – mantiki ya tovuti + media
- `config.js` – mipangilio ya msingi (contact, social, n.k.)
- `firestore.rules` – sheria za usalama (weka kwenye Firebase Console)
- `logo.png` – nembo (unaweza kubadilisha kupitia Admin)

## Deploy
Pakia yaliyomo kwenye GitHub repository yako na washa GitHub Pages.

Data ya media (picha, majina, habari, nyaraka) huhifadhiwa kwenye Firestore hati `site/media`.
