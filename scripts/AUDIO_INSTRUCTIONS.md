# Instructions pour l'audio de la vidéo TOMYA

## 1. Voice-over

### Option A: Utiliser Eleven Labs (recommandé)

1. Créez un compte sur [Eleven Labs](https://elevenlabs.io/)
2. Récupérez votre clé API
3. Exécutez le script:
   ```bash
   ELEVEN_LABS_API_KEY=votre_cle_api node scripts/generate-voiceover.js
   ```

### Option B: Générer manuellement

Utilisez l'un de ces services:
- [Eleven Labs](https://elevenlabs.io/) - Meilleure qualité
- [Murf AI](https://murf.ai/) - Alternative française
- [Play.ht](https://play.ht/) - Simple à utiliser

**Script du voice-over:**

```
Bienvenue chez TOMYA, l'agence qui transforme votre manière de gérer une auto-école.
Grâce à notre expertise en intelligence artificielle et automatisation, nous apportons des solutions simples et efficaces pour améliorer votre productivité et optimiser la gestion de vos élèves et de vos rendez-vous.

Chez TOMYA, nous comprenons les défis quotidiens des auto-écoles.
C'est pourquoi nous avons créé une plateforme sur-mesure qui vous aide à gérer tous les aspects de votre activité en un seul endroit.

Notre système intelligent automatique vous permet de gérer les rendez-vous de vos élèves, d'envoyer des rappels automatiques, et de gérer votre communication sans effort.
Finis les oublis et les tâches répétitives !

Les élèves peuvent réserver leurs créneaux directement via notre plateforme, et les moniteurs suivent leurs plannings en temps réel.
Tout se fait automatiquement. Vos équipes peuvent se concentrer sur ce qui compte vraiment : l'enseignement.

Grâce à notre système de paiement intégré, vous pouvez facilement suivre les paiements, envoyer des factures, et même proposer des forfaits personnalisés.
Tout est automatisé, vous gagnant ainsi du temps et de l'énergie.

Les avantages ? Une gestion simplifiée, des élèves plus satisfaits, et des moniteurs moins stressés.
Avec TOMYA, vous restez compétitif et prêt à affronter l'avenir de la conduite.

Prêt à booster votre auto-école avec TOMYA ?
Contactez-nous dès aujourd'hui pour découvrir comment l'intelligence artificielle peut révolutionner votre business.
```

Enregistrez le fichier en MP3 dans: `public/audio/voiceover.mp3`

---

## 2. Musique de fond

### Sources recommandées (libres de droits):

- [Epidemic Sound](https://www.epidemicsound.com/) - Abonnement
- [Artlist](https://artlist.io/) - Abonnement
- [Pixabay Music](https://pixabay.com/music/) - Gratuit
- [Uppbeat](https://uppbeat.io/) - Gratuit avec attribution

### Style recherché:
- **Genre**: Corporate / Tech / Inspirant
- **Tempo**: Modéré (100-120 BPM)
- **Ambiance**: Professionnelle, moderne, optimiste
- **Instruments**: Piano léger, synthés doux, percussions subtiles

### Suggestions de mots-clés pour la recherche:
- "Corporate motivational"
- "Tech startup"
- "Business innovation"
- "Modern corporate"
- "Inspiring technology"

Enregistrez le fichier en MP3 dans: `public/audio/background-music.mp3`

---

## 3. Activer l'audio dans la vidéo

Une fois les fichiers audio en place, modifiez `src/TomyaVideo/index.tsx`:

```typescript
// Changer cette ligne:
const AUDIO_ENABLED = false;

// En:
const AUDIO_ENABLED = true;
```

---

## 4. Rendu de la vidéo

```bash
npm run build:tomya
```

La vidéo sera générée dans: `out/tomya-auto-ecole.mp4`
