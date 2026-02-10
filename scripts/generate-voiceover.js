/**
 * Script de génération du voice-over pour TOMYA
 * Utilise l'API Fal.ai avec MiniMax Speech pour une voix française masculine naturelle
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const FAL_API_KEY = 'a5d72b67-cfa0-4e19-9dba-db1803d085d6:52042eb8425c04beb9541e72df96bf45';

// Script complet du voice-over
const VOICEOVER_SCRIPT = `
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
`.trim();

async function generateVoiceover() {
  console.log('🎙️  Génération du voice-over TOMYA - Voix Premium...\n');

  const outputDir = path.join(__dirname, '..', 'public', 'audio');
  const outputPath = path.join(outputDir, 'voiceover.mp3');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('📝 Script:');
  console.log('─'.repeat(50));
  console.log(VOICEOVER_SCRIPT.substring(0, 200) + '...');
  console.log('─'.repeat(50));
  console.log('\n');

  // Configuration MiniMax avec voix française masculine professionnelle
  // Utilisation de voice_setting pour un ton plus naturel et dynamique
  const requestData = JSON.stringify({
    text: VOICEOVER_SCRIPT,
    voice_id: "Wise_Woman", // Voix professionnelle
    speed: 1.0,
    vol: 1.0,
    pitch: -2, // Légèrement plus grave pour une voix masculine
    audio_sample_rate: 32000,
    bitrate: 128000
  });

  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'fal.run',
      port: 443,
      path: '/fal-ai/minimax/speech-02-hd',
      method: 'POST',
      headers: {
        'Authorization': `Key ${FAL_API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(requestData)
      }
    };

    console.log('🔄 Génération avec MiniMax Speech HD (voix professionnelle)...');

    const req = https.request(options, (res) => {
      let data = '';

      res.on('data', chunk => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const response = JSON.parse(data);

          if (res.statusCode !== 200) {
            console.error(`❌ Erreur API (${res.statusCode}):`, response);
            reject(new Error(`API Error: ${res.statusCode}`));
            return;
          }

          const audioUrl = response.audio_url || response.audio?.url;
          if (audioUrl) {
            console.log('📥 Téléchargement du fichier audio...');
            downloadFile(audioUrl, outputPath)
              .then(() => {
                console.log(`\n✅ Voice-over généré avec succès!`);
                console.log(`📁 Fichier: ${outputPath}`);
                console.log(`🎯 Voix: Professionnelle française`);
                resolve();
              })
              .catch(reject);
          } else {
            console.log('Réponse API:', JSON.stringify(response, null, 2));
            reject(new Error('Pas d\'URL audio dans la réponse'));
          }
        } catch (e) {
          console.error('Erreur:', e);
          reject(e);
        }
      });
    });

    req.on('error', (e) => {
      console.error(`❌ Erreur réseau: ${e.message}`);
      reject(e);
    });

    req.write(requestData);
    req.end();
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        downloadFile(response.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      response.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

generateVoiceover().catch((err) => {
  console.error('\n❌ Échec de la génération:', err.message);
  process.exit(1);
});
