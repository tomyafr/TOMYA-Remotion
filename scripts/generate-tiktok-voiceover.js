/**
 * Script de génération du voice-over TikTok pour TOMYA
 * Voix masculine dynamique via Fal.ai MiniMax Speech-02-HD
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const FAL_API_KEY = 'a5d72b67-cfa0-4e19-9dba-db1803d085d6:52042eb8425c04beb9541e72df96bf45';

// Script TikTok avec pauses naturelles
const TIKTOK_SCRIPT = `Tu gères une autoécole ou un secrétariat d'archives ? Non parce qu'à voir ton emploi du temps, on se pose la question.

Entre les appels à 21h, les élèves qui oublient leurs heures et les paiements que tu dois réclamer trois fois... Tu ne formes plus des conducteurs, tu subis ta paperasse.

C'est là que TOMYA entre en scène. On a pris le meilleur de l'intelligence artificielle pour tout automatiser. Ton planning ? Il se remplit seul. Tes rappels ? Ils partent en automatique. Ta compta ? On s'en occupe.

Résultat : Tu gagnes dix heures par semaine. Moins de stress pour tes moniteurs, plus de clarté pour tes élèves, et surtout, un business qui tourne même quand tu dors.

Arrête de conduire ton entreprise avec le frein à main. Rejoins la révolution TOMYA. Lien en bio pour transformer ton autoécole dès aujourd'hui.`;

async function generateVoiceover() {
  console.log('🎙️ Génération du voice-over TikTok (voix masculine)...\n');

  const outputDir = path.join(__dirname, '..', 'public', 'audio');
  const outputPath = path.join(outputDir, 'tiktok-voiceover.mp3');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const requestData = JSON.stringify({
    text: TIKTOK_SCRIPT,
    voice_id: "Calm_Man", // Voix masculine calme et professionnelle
    speed: 1.0,
    pitch: 0, // Voix naturelle
    timber: "broadcast" // Ton broadcast/présentateur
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

    console.log('🔄 Envoi de la requête à Fal.ai MiniMax...');
    console.log('   Voix: Masculine (Calm_Man)');
    console.log('   Vitesse: 1.0x');
    console.log('   Script: ~200 mots\n');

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
            // Essayer avec une autre voix
            console.log('\n🔄 Tentative avec voix alternative (Inspiring_Male)...');
            generateWithAlternativeVoice(outputPath).then(resolve).catch(reject);
            return;
          }

          const audioUrl = response.audio?.url || response.audio_url || response.output?.url;
          if (audioUrl) {
            console.log('📥 Téléchargement du voice-over...');
            downloadFile(audioUrl, outputPath)
              .then(() => {
                console.log(`\n✅ Voice-over TikTok généré avec succès!`);
                console.log(`📁 Fichier: ${outputPath}`);
                resolve();
              })
              .catch(reject);
          } else {
            console.log('Réponse API:', JSON.stringify(response, null, 2));
            reject(new Error('Format de réponse inattendu'));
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

async function generateWithAlternativeVoice(outputPath) {
  const requestData = JSON.stringify({
    text: TIKTOK_SCRIPT,
    voice_id: "Inspiring_Male",
    speed: 1.0,
    pitch: 0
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

          const audioUrl = response.audio?.url || response.audio_url || response.output?.url;
          if (audioUrl) {
            console.log('📥 Téléchargement du voice-over...');
            downloadFile(audioUrl, outputPath)
              .then(() => {
                console.log(`\n✅ Voice-over TikTok généré avec succès!`);
                console.log(`📁 Fichier: ${outputPath}`);
                resolve();
              })
              .catch(reject);
          } else {
            reject(new Error('Format de réponse inattendu'));
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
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

generateVoiceover().catch(() => {
  console.error('\n❌ Échec de la génération.');
  process.exit(1);
});
