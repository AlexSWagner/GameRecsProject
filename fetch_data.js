require('dotenv').config({ path: '.env' }); // Load from root .env
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const download = require('image-downloader');

const API_KEY = process.env.RAWG_API_KEY;
if (!API_KEY) {
  console.error('RAWG_API_KEY not found in .env file in the root directory.');
  process.exit(1);
}

const BASE_URL = 'https://api.rawg.io/api';
const NUM_GAMES = 200; // Fetch hundreds of diverse top games
const PAGE_SIZE = 40; // RAWG max per page
const NUM_PAGES = Math.ceil(NUM_GAMES / PAGE_SIZE);

// Define output paths for both projects
const REACT_ASSETS_DIR = './gamerecs-ui/public/assets';
const ANGULAR_ASSETS_DIR = './gamerecs-discovery/src/assets';
const IMAGE_SUBDIR = 'images';

// --- Helper function for delays to avoid rate limiting ---
async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchGames() {
  console.log('Starting to fetch game data from RAWG API...');
  try {
    // --- Step 1: Fetch the list of top games for specific platforms ---
    let gamesList = [];
    for (let page = 1; page <= NUM_PAGES; page++) {
      console.log(`Fetching page ${page} of ${NUM_PAGES}...`);
      const response = await axios.get(`${BASE_URL}/games`, {
        params: {
          key: API_KEY,
          page: page,
          page_size: PAGE_SIZE,
          dates: '2017-01-01,2025-12-31',
          ordering: '-rating',
          genres: 'action,role-playing-games-rpg,strategy,shooter,adventure,puzzle,indie,simulation',
          parent_platforms: '1,2,3' // 1: PC, 2: PlayStation, 3: Xbox
        }
      });
      gamesList = [...gamesList, ...response.data.results];
      await delay(500); // Short delay between list pages
    }
    gamesList = gamesList.slice(0, NUM_GAMES);
    console.log(`Successfully fetched list of ${gamesList.length} games for PC, PlayStation, and Xbox.`);

    // --- Step 2: Create directories if they don't exist ---
    const reactImageDir = path.join(REACT_ASSETS_DIR, IMAGE_SUBDIR);
    const angularImageDir = path.join(ANGULAR_ASSETS_DIR, IMAGE_SUBDIR);
    fs.mkdirSync(reactImageDir, { recursive: true });
    fs.mkdirSync(angularImageDir, { recursive: true });
    console.log('Asset directories are ready.');

    // --- Step 3: Fetch details and download image for each game ---
    const detailedGames = [];
    for (const [index, game] of gamesList.entries()) {
      try {
        console.log(`Processing game ${index + 1}/${NUM_GAMES}: ${game.name}`);
        const detailsResponse = await axios.get(`${BASE_URL}/games/${game.slug}?key=${API_KEY}`);
        const data = detailsResponse.data;

        const rawPlatforms = data.platforms ? data.platforms.map(p => p.platform.name) : [];
        const simplifiedPlatforms = new Set();
        rawPlatforms.forEach(p => {
          const platformLower = p.toLowerCase();
          if (platformLower.includes('pc')) simplifiedPlatforms.add('PC');
          if (platformLower.includes('playstation')) simplifiedPlatforms.add('PlayStation');
          if (platformLower.includes('xbox')) simplifiedPlatforms.add('Xbox');
        });
        const platforms = Array.from(simplifiedPlatforms);

        const publisher = data.publishers && data.publishers.length > 0 ? data.publishers[0].name : 'N/A';
        const releaseYear = data.released ? new Date(data.released).getFullYear() : null;
        const imageUrl = data.background_image;
        let localImagePath = '';

        if (imageUrl && platforms.length > 0) {
          const imageName = `${game.slug}.jpg`;
          
          // *** THE FIX IS HERE: Use path.resolve() to create an absolute path ***
          // This tells the downloader exactly where to save the file.
          const absoluteDestPath = path.resolve(reactImageDir, imageName);
          
          const options = {
            url: imageUrl,
            dest: absoluteDestPath,
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36'
            }
          };

          await download.image(options);
          // The path in the JSON file remains relative, which is correct for the web app.
          localImagePath = `assets/images/${imageName}`;
        }

        if (platforms.length > 0 && localImagePath) {
          detailedGames.push({
            id: data.id,
            title: data.name,
            genres: data.genres ? data.genres.map(g => g.name) : [],
            platforms,
            rating: data.rating || 0,
            releaseYear,
            publisher,
            description: data.description_raw || 'No description available.',
            image: localImagePath
          });
        } else {
            console.log(`Skipping game ${game.name} due to missing image or platform info.`);
        }

        await delay(500);
      } catch (gameError) {
        console.error(`Could not process game ${game.name}. Skipping. Error: ${gameError.message}`);
      }
    }

    // --- Step 4: Save the final JSON and copy assets ---
    const finalJson = JSON.stringify(detailedGames, null, 2);
    fs.writeFileSync(path.join(REACT_ASSETS_DIR, 'games.json'), finalJson);
    fs.writeFileSync(path.join(ANGULAR_ASSETS_DIR, 'games.json'), finalJson);
    console.log('`games.json` created in React project.');
    console.log('`games.json` created in Angular project.');
    
    fs.readdirSync(reactImageDir).forEach(file => {
        fs.copyFileSync(path.join(reactImageDir, file), path.join(angularImageDir, file));
    });
    console.log('Images successfully copied to Angular project.');

    console.log(`\n✅ Data fetching complete! Processed ${detailedGames.length} games.`);

  } catch (error) {
    console.error('\n❌ A critical error occurred during the script execution:', error.message);
    if (error.response) {
        console.error('API Response Status:', error.response.status);
        console.error('API Response Data:', error.response.data);
    }
  }
}

fetchGames();

