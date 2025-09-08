require('dotenv').config({ path: '.env' }); // Load from root .env
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const API_KEY = process.env.RAWG_API_KEY;
if (!API_KEY) {
    console.error('RAWG_API_KEY not found in .env');
    process.exit(1);
}

const BASE_URL = 'https://api.rawg.io/api';
const NUM_GAMES = 200; // Fetch hundreds of diverse top games
const PAGE_SIZE = 40; // RAWG max per page
const NUM_PAGES = Math.ceil(NUM_GAMES / PAGE_SIZE);
const OUTPUT_JSON = './gamerecs-ui/public/games.json'; // Duplicate to Angular later
const IMAGE_DIR = './gamerecs-ui/public/assets/images'; // Duplicate to Angular

async function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function downloadImage(url, filepath) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(filepath);
        const request = url.startsWith('https') ? https : http;
        
        request.get(url, (response) => {
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to download: ${response.statusCode}`));
                return;
            }
            
            response.pipe(file);
            
            file.on('finish', () => {
                file.close();
                resolve();
            });
            
            file.on('error', (err) => {
                fs.unlink(filepath, () => {}); // Delete the file on error
                reject(err);
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
}

async function fetchGames() {
    try {
        let gamesList = [];
        console.log(`Fetching ${NUM_GAMES} games from RAWG API...`);
        
        for (let page = 1; page <= NUM_PAGES; page++) {
            console.log(`Fetching page ${page} of ${NUM_PAGES}...`);
            const response = await axios.get(`${BASE_URL}/games`, {
                params: {
                    key: API_KEY,
                    page: page,
                    page_size: PAGE_SIZE,
                    dates: '2015-01-01,2025-09-08',
                    ordering: '-rating',
                    genres: 'action,role-playing-games-rpg,strategy,shooter,adventure,puzzle,indie,simulation,sports,racing'
                }
            });
            gamesList = [...gamesList, ...response.data.results];
            await delay(1000); // 1s delay to avoid rate limits
        }
        
        gamesList = gamesList.slice(0, NUM_GAMES); // Trim if over
        console.log(`Found ${gamesList.length} games. Fetching detailed information...`);

        // Create image directory if it doesn't exist
        if (!fs.existsSync(IMAGE_DIR)) {
            fs.mkdirSync(IMAGE_DIR, { recursive: true });
            console.log(`Created directory: ${IMAGE_DIR}`);
        }

        const detailedGames = [];
        for (let i = 0; i < gamesList.length; i++) {
            const game = gamesList[i];
            console.log(`Processing game ${i + 1} of ${gamesList.length}: ${game.name}`);
            
            try {
                const details = await axios.get(`${BASE_URL}/games/${game.slug}`, {
                    params: { key: API_KEY }
                });
                const data = details.data;

                const platforms = data.platforms ? data.platforms.map(p => p.platform.name) : [];
                const genres = data.genres ? data.genres.map(g => g.name) : [];
                const publisher = data.publishers && data.publishers.length > 0 ? data.publishers[0].name : 'Unknown';
                const releaseYear = data.released ? new Date(data.released).getFullYear() : null;
                const imageUrl = data.background_image || '';
                let imagePath = '';

                if (imageUrl) {
                    const ext = path.extname(new URL(imageUrl).pathname) || '.jpg';
                    const imageName = `${game.slug}${ext}`;
                    imagePath = `assets/images/${imageName}`;
                    const fullImagePath = path.join(IMAGE_DIR, imageName);
                    
                    try {
                        await downloadImage(imageUrl, fullImagePath);
                        console.log(`Downloaded image: ${imageName}`);
                    } catch (imgError) {
                        console.log(`Failed to download image for ${game.name}: ${imgError.message}`);
                        imagePath = ''; // Clear image path if download failed
                    }
                }

                detailedGames.push({
                    id: data.id,
                    title: data.name,
                    genres,
                    platforms,
                    rating: data.rating || 0,
                    releaseYear,
                    publisher,
                    description: data.description_raw || data.description || 'No description available.',
                    image: imagePath
                });

                await delay(1000); // Delay between detail fetches
            } catch (error) {
                console.log(`Failed to fetch details for ${game.name}: ${error.message}`);
                // Continue with basic game info if detailed fetch fails
                detailedGames.push({
                    id: game.id,
                    title: game.name,
                    genres: game.genres ? game.genres.map(g => g.name) : [],
                    platforms: game.platforms ? game.platforms.map(p => p.platform.name) : [],
                    rating: game.rating || 0,
                    releaseYear: game.released ? new Date(game.released).getFullYear() : null,
                    publisher: 'Unknown',
                    description: 'No description available.',
                    image: ''
                });
            }
        }

        // Save games data
        fs.writeFileSync(OUTPUT_JSON, JSON.stringify(detailedGames, null, 2));
        console.log(`Saved ${detailedGames.length} games to ${OUTPUT_JSON}`);

        // Copy games.json to Angular project
        const angularJsonPath = './gamerecs-discovery/public/games.json';
        fs.copyFileSync(OUTPUT_JSON, angularJsonPath);
        console.log(`Copied games.json to ${angularJsonPath}`);

        // Copy images directory to Angular project
        const angularImageDir = './gamerecs-discovery/public/assets/images';
        if (!fs.existsSync(angularImageDir)) {
            fs.mkdirSync(angularImageDir, { recursive: true });
        }
        
        if (fs.existsSync(IMAGE_DIR)) {
            const files = fs.readdirSync(IMAGE_DIR);
            for (const file of files) {
                fs.copyFileSync(path.join(IMAGE_DIR, file), path.join(angularImageDir, file));
            }
            console.log(`Copied ${files.length} images to Angular project`);
        }

        console.log('Data fetched and saved successfully!');
        console.log(`Total games: ${detailedGames.length}`);
        console.log(`Images downloaded: ${detailedGames.filter(g => g.image).length}`);
        
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

fetchGames();
