/**
 * Script de génération de la musique de fond pour TOMYA
 * Utilise l'API Fal.ai avec Beatoven pour générer une musique professionnelle
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const FAL_API_KEY = 'a5d72b67-cfa0-4e19-9dba-db1803d085d6:52042eb8425c04beb9541e72df96bf45';

async function generateMusic() {
  console.log('🎵 Génération de la musique de fond via Fal.ai Beatoven...\n');

  const outputDir = path.join(__dirname, '..', 'public', 'audio');
  const outputPath = path.join(outputDir, 'background-music.mp3');

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const requestData = JSON.stringify({
    prompt: "Corporate inspirational background music, modern technology feel, professional and optimistic, subtle piano and soft synths, moderate tempo around 100 BPM, suitable for business presentation video",
    duration: 100 // 100 secondes pour correspondre à la durée de la vidéo
  });

  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'fal.run',
      port: 443,
      path: '/fal-ai/beatoven/generate-music',
      method: 'POST',
      headers: {
        'Authorization': `Key ${FAL_API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(requestData)
      }
    };

    console.log('🔄 Envoi de la requête à Fal.ai Beatoven...');
    console.log('   Style: Corporate inspirational');
    console.log('   Durée: 100 secondes\n');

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
            console.log('\n💡 Alternative: Téléchargez une musique libre de droits depuis:');
            console.log('   - https://pixabay.com/music/');
            console.log('   - https://uppbeat.io/');
            console.log(`\n📁 Placez le fichier ici: ${outputPath}`);
            reject(new Error(`API Error: ${res.statusCode}`));
            return;
          }

          const audioUrl = response.audio_url || response.audio?.url || response.output?.url;
          if (audioUrl) {
            console.log('📥 Téléchargement de la musique...');
            downloadFile(audioUrl, outputPath)
              .then(() => {
                console.log(`\n✅ Musique générée avec succès!`);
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

generateMusic().catch(() => {
  console.error('\n❌ Échec de la génération. Utilisez une musique libre de droits.');
  process.exit(1);
});
