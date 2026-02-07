/**
 * AI Asset Generation Script for Whale Watcher Pro
 * Using Z Image Turbo API
 */

const fs = require('fs');
const path = require('path');

const API_KEY = 'sk-1LX9XjaGNZPPNGRcFXGGTgtFdxlcCkByt7tIBva2vYw2Ea32';
const API_URL = 'https://api.evolink.ai/v1/images/generations';

// Asset generation configurations
const assets = [
  {
    name: 'app_logo',
    prompt: 'A futuristic cyberpunk whale logo, glowing neon cyan and blue colors, digital matrix background, Solana blockchain theme, minimalist design, high contrast, dark background with electric blue accents, crypto trading app icon style',
    size: '1:1'
  },
  {
    name: 'radar_background',
    prompt: 'Dark cyberpunk radar screen background, deep ocean blue and black gradient, digital grid lines, circular radar waves pulsing from center, holographic UI elements, sci-fi military command center aesthetic, tech particles floating, neon cyan accents',
    size: '9:16'
  },
  {
    name: 'alert_icon',
    prompt: 'Red emergency alert siren light, glowing warning beacon, cyberpunk style, dark background, neon red and orange gradient, flashing effect, high contrast, app notification icon design',
    size: '1:1'
  },
  {
    name: 'whale_avatar',
    prompt: 'Abstract whale silhouette, glowing edges with electric blue neon light, dark ocean depths background, blockchain data streams, minimalist crypto art, high-end fintech logo style',
    size: '1:1'
  },
  {
    name: 'splash_background',
    prompt: 'Deep ocean blue digital background, flowing data particles, blockchain network visualization, glowing connection nodes, futuristic technology theme, dark navy to cyan gradient, cinematic lighting, mobile app splash screen',
    size: '9:16'
  },
  {
    name: 'card_background',
    prompt: 'Dark glassmorphism card background, subtle grid pattern, cyberpunk UI element, dark navy blue with cyan glow edges, premium fintech aesthetic, subtle texture',
    size: '16:9'
  }
];

async function generateImage(asset) {
  console.log(`🎨 Generating: ${asset.name}...`);
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'z-image-turbo',
        prompt: asset.prompt,
        size: asset.size
      })
    });

    if (!response.ok) {
      const error = await response.json();
      console.error(`❌ Failed to generate ${asset.name}:`, error);
      return null;
    }

    const data = await response.json();
    console.log(`✅ Task created: ${data.id}`);
    
    // Save task info for later retrieval
    return {
      name: asset.name,
      taskId: data.id,
      status: data.status
    };
  } catch (error) {
    console.error(`❌ Error generating ${asset.name}:`, error.message);
    return null;
  }
}

async function checkTaskStatus(taskId) {
  try {
    const response = await fetch(`https://api.evolink.ai/v1/tasks/${taskId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${API_KEY}`
      }
    });

    if (!response.ok) {
      console.error(`❌ Failed to check task ${taskId}`);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`❌ Error checking task:`, error.message);
    return null;
  }
}

async function generateAllAssets() {
  console.log('🚀 Starting AI Asset Generation for Whale Watcher Pro\n');
  
  const results = [];
  
  for (const asset of assets) {
    const result = await generateImage(asset);
    if (result) {
      results.push(result);
    }
    // Small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 500));
  }

  // Save task IDs to file
  const tasksFile = path.join(__dirname, 'src', 'assets', 'generated', 'generation_tasks.json');
  fs.mkdirSync(path.dirname(tasksFile), { recursive: true });
  fs.writeFileSync(tasksFile, JSON.stringify(results, null, 2));
  
  console.log(`\n📁 Task IDs saved to: ${tasksFile}`);
  console.log('\n⏳ Waiting for generation to complete...\n');
  
  // Poll for completion
  let completed = 0;
  let attempts = 0;
  const maxAttempts = 30;
  
  while (completed < results.length && attempts < maxAttempts) {
    completed = 0;
    
    for (const result of results) {
      const status = await checkTaskStatus(result.taskId);
      if (status) {
        if (status.status === 'completed') {
          result.status = 'completed';
          result.url = status.results?.[0];
          completed++;
          process.stdout.write(`✅ ${result.name}: COMPLETE\n`);
        } else if (status.status === 'failed') {
          result.status = 'failed';
          completed++;
          process.stdout.write(`❌ ${result.name}: FAILED\n`);
        } else {
          process.stdout.write(`⏳ ${result.name}: ${status.progress}%\r`);
        }
      }
    }
    
    if (completed < results.length) {
      attempts++;
      await new Promise(r => setTimeout(r, 3000));
    }
  }
  
  // Save final results
  fs.writeFileSync(tasksFile, JSON.stringify(results, null, 2));
  
  console.log('\n\n🎉 Generation Complete!');
  console.log('\n📥 Download URLs:');
  results.forEach(r => {
    if (r.url) {
      console.log(`${r.name}: ${r.url}`);
    }
  });
  
  // Generate download script
  const downloadScript = results
    .filter(r => r.url)
    .map(r => `curl -L "${r.url}" -o "src/assets/generated/${r.name}.png"`)
    .join('\n');
  
  fs.writeFileSync('download_assets.sh', downloadScript);
  console.log('\n📄 Run ./download_assets.sh to download all images');
}

// Run generation
generateAllAssets().catch(console.error);
