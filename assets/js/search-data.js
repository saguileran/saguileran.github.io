// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Publications by categories in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "A growing collection of your cool projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "A detailed description of my profile with all my experience, education, and interests.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Materials for courses I have taught. Brief descriptions are shown below, click any course to access the full course material: schedules, materials, and resources.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "dropdown-bio",
              title: "Bio",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/bio/";
              },
            },{id: "dropdown-bookshelf",
              title: "Bookshelf",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/books/";
              },
            },{id: "dropdown-my-watch-list",
              title: "My Watch List",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/animes/";
              },
            },{id: "post-birds-birds-and-more-birds",
        
          title: "Birds, birds, and more birds",
        
        description: "Birds and graffiti around the world.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/birds_in_everywhere/";
          
        },
      },{id: "post-master-39-s-thesis-presentations",
        
          title: "Master&#39;s thesis presentations",
        
        description: "Presentations given during my master&#39;s degree.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/masters_talks/";
          
        },
      },{id: "post-building-websites-using-github-pages",
        
          title: "Building websites using Github pages",
        
        description: "A basic tutorial to implement a personal, or for projects, website",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/github-pages/";
          
        },
      },{id: "post-free-software-development-logbook",
        
          title: "Free Software Development Logbook",
        
        description: "Logbook and notes for the free software development course at IME-USP, 2025-1",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/free-software-development/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-testing-poems",
        
          title: "Testing poems",
        
        description: "In process",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/poem-for-mj/";
          
        },
      },{id: "post-el-carmen-norte-de-santander",
        
          title: "El Carmen, Norte de Santander",
        
        description: "A wonderful place with kindly people and great festivals",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/el-carmen-NS/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "animes-saint-seiya-knights-of-the-zodiac",
          title: 'Saint Seiya: Knights of the Zodiac',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/saint_seiya/";
            },},{id: "animes-dragon-ball",
          title: 'Dragon Ball',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/dragon_ball/";
            },},{id: "animes-dragon-ball-gt",
          title: 'Dragon Ball GT',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/dragon_ball%20_gt/";
            },},{id: "animes-inuyasha",
          title: 'Inuyasha',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/inuyasha/";
            },},{id: "animes-dragon-ball-z",
          title: 'Dragon Ball Z',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/dbz/";
            },},{id: "animes-rurouni-kenshin-meiji-swordsman-romantic-story-samurai-x",
          title: 'Rurouni Kenshin: Meiji Swordsman Romantic Story / Samurai X',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/rurouni_kenshin/";
            },},{id: "animes-naruto",
          title: 'Naruto',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/naruto/";
            },},{id: "animes-naruto-shippuden",
          title: 'Naruto Shippuden',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/naruto_shippuden/";
            },},{id: "animes-captain-tsubasa",
          title: 'Captain Tsubasa',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/captain_tsubasa/";
            },},{id: "animes-attack-on-titan",
          title: 'Attack on Titan',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/aot/";
            },},{id: "animes-yu-gi-oh",
          title: 'Yu-Gi-Oh!',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/yu_gi_oh/";
            },},{id: "animes-dragon-ball-super",
          title: 'Dragon Ball Super',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/dragon_ball%20_super/";
            },},{id: "animes-ranma",
          title: 'Ranma ½',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/ranma_12/";
            },},{id: "animes-knights-of-sidonia",
          title: 'Knights of Sidonia',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/knights_of_sidonia/";
            },},{id: "animes-cowboy-bebop",
          title: 'Cowboy Bebop',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/cowboy_bebop/";
            },},{id: "animes-sword-art-online",
          title: 'Sword Art Online',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/sao/";
            },},{id: "animes-ajin-demi-human",
          title: 'Ajin: Demi-Human',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/ajin/";
            },},{id: "animes-my-hero-academia",
          title: 'My Hero Academia',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/boku_no_hero/";
            },},{id: "animes-food-wars-shokugeki-no-soma",
          title: 'Food Wars!: Shokugeki no Soma',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/food_wars/";
            },},{id: "animes-fullmetal-alchemist-brotherhood",
          title: 'Fullmetal Alchemist: Brotherhood',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/full_metal_brotherhood/";
            },},{id: "animes-god-eater",
          title: 'God Eater',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/god_eater/";
            },},{id: "animes-one-piece",
          title: 'One Piece',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/one_piece/";
            },},{id: "animes-bleach",
          title: 'Bleach',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/bleach/";
            },},{id: "animes-blue-exorcist",
          title: 'Blue Exorcist',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/blue_exorcist/";
            },},{id: "animes-samurai-champloo",
          title: 'Samurai Champloo',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/samurai_champloo/";
            },},{id: "animes-code-geass-lelouch-of-the-rebellion",
          title: 'Code Geass: Lelouch of the Rebellion',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/code_geass/";
            },},{id: "animes-one-punch-man",
          title: 'One-Punch Man',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/one_punch_man/";
            },},{id: "animes-death-note",
          title: 'Death Note',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/death_note/";
            },},{id: "animes-the-seven-deadly-sins",
          title: 'The Seven Deadly Sins',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/the_seven_deadly_sins/";
            },},{id: "animes-boruto",
          title: 'Boruto',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/boruto/";
            },},{id: "animes-magi-adventure-of-sinbad",
          title: 'Magi: Adventure of Sinbad',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/sinbad/";
            },},{id: "animes-kakegurui",
          title: 'Kakegurui',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/kakegurui/";
            },},{id: "animes-parasyte-the-maxim",
          title: 'Parasyte: The Maxim',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/parasyte/";
            },},{id: "animes-hunter-hunter",
          title: 'Hunter × Hunter',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/hunter_x_hunter/";
            },},{id: "animes-black-clover",
          title: 'Black Clover',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/black_clover/";
            },},{id: "animes-fullmetal-alchemist",
          title: 'Fullmetal Alchemist',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/full_metal/";
            },},{id: "animes-inuyashiki",
          title: 'Inuyashiki',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/inuyashiki/";
            },},{id: "animes-gangsta",
          title: 'Gangsta',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/gangsta/";
            },},{id: "animes-megalobox",
          title: 'Megalobox',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/megalobox/";
            },},{id: "animes-mob-psycho-100",
          title: 'Mob Psycho 100',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/mobe_pshyco_100/";
            },},{id: "animes-golden-kamuy",
          title: 'Golden Kamuy',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/golden_kamuy/";
            },},{id: "animes-fate-zero",
          title: 'Fate/Zero',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/fate_zero/";
            },},{id: "animes-fairy-tail",
          title: 'Fairy Tail',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/fairy_tail/";
            },},{id: "animes-the-boy-and-the-beast",
          title: 'The Boy and the Beast',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/bakemono_no_ko/";
            },},{id: "animes-that-time-i-got-reincarnated-as-a-slime",
          title: 'That Time I Got Reincarnated as a Slime',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/slime/";
            },},{id: "animes-radiant",
          title: 'Radiant',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/radiant/";
            },},{id: "animes-goblin-slayer",
          title: 'Goblin Slayer',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/goblin_slayer/";
            },},{id: "animes-dororo",
          title: 'Dororo',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/dororo/";
            },},{id: "animes-the-rising-of-the-shield-hero",
          title: 'The Rising of the Shield Hero',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/tate_no_yusha/";
            },},{id: "animes-the-promised-neverland",
          title: 'The Promised Neverland',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/the_promised_neverland/";
            },},{id: "animes-hellsing",
          title: 'Hellsing',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/hellsing/";
            },},{id: "animes-noragami-stray-god",
          title: 'Noragami: Stray God',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/noragami/";
            },},{id: "animes-demon-slayer",
          title: 'Demon Slayer',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/demon_slayer/";
            },},{id: "animes-dr-stone",
          title: 'Dr. Stone',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/doctor_stone/";
            },},{id: "animes-vinland-saga",
          title: 'Vinland Saga',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/vinland_saga/";
            },},{id: "animes-soul-eater",
          title: 'Soul Eater',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/soul_eater/";
            },},{id: "animes-afro-samurai",
          title: 'Afro Samurai',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/afro_samurai/";
            },},{id: "animes-kill-la-kill",
          title: 'Kill la Kill',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/kill_la_kill/";
            },},{id: "animes-the-saga-of-tanya-the-evil",
          title: 'The Saga of Tanya the Evil',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/yojo_senki/";
            },},{id: "animes-91-days",
          title: '91 Days',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/91_days/";
            },},{id: "animes-tower-of-god",
          title: 'Tower of God',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/tower_of_god/";
            },},{id: "animes-grappler-baki",
          title: 'Grappler Baki',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/baki/";
            },},{id: "animes-scissor-seven-killer-7",
          title: 'Scissor Seven / Killer 7',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/seven_scissors/";
            },},{id: "animes-akame-ga-kill",
          title: 'Akame ga Kill!',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/akame_ga_kill/";
            },},{id: "animes-lupin-the-third",
          title: 'Lupin the Third',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/lupin_III/";
            },},{id: "animes-ghost-in-the-shell",
          title: 'Ghost in the Shell',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/ghost_in_the_shell/";
            },},{id: "animes-the-god-of-high-school",
          title: 'The God of High School',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/the_god_of_high_school/";
            },},{id: "animes-deca-dence",
          title: 'Deca-Dence',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/deca_dence/";
            },},{id: "animes-burn-the-witch",
          title: 'Burn the Witch',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/burn_the_witch/";
            },},{id: "animes-sorcery-battle",
          title: 'Sorcery Battle',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/jujutsu_kaisen/";
            },},{id: "animes-akudama-drive",
          title: 'Akudama Drive',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/akudama_drive/";
            },},{id: "animes-juni-taisen-zodiac-war",
          title: 'Juni Taisen: Zodiac War',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/juni_taisen/";
            },},{id: "animes-mushoku-tensei-jobless-reincarnation",
          title: 'Mushoku Tensei: Jobless Reincarnation',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/mushoku_tensei/";
            },},{id: "animes-avatar-the-last-airbender",
          title: 'Avatar: The Last Airbender',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/avatar/";
            },},{id: "animes-the-way-of-the-househusband",
          title: 'The Way of the Househusband',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/gokushufudou/";
            },},{id: "animes-tokyo-revengers",
          title: 'Tokyo Revengers',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/tokyo_revengers/";
            },},{id: "animes-tokyo-ghoul",
          title: 'Tokyo Ghoul',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/tokyo_ghoul/";
            },},{id: "animes-wound-story",
          title: 'Wound Story',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/kizumonogatari/";
            },},{id: "animes-paprika",
          title: 'Paprika',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/paprika/";
            },},{id: "animes-blood-blockade-battlefront",
          title: 'Blood Blockade Battlefront',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/kekkai_sensen/";
            },},{id: "animes-shaman-king",
          title: 'Shaman King',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/shaman_king/";
            },},{id: "animes-record-of-ragnarok",
          title: 'Record of Ragnarok',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/ragnarok/";
            },},{id: "animes-tsukimichi-moonlit-fantasy",
          title: 'Tsukimichi - Moonlit Fantasy',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/makoto/";
            },},{id: "animes-the-faraway-paladin",
          title: 'The Faraway Paladin',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/the_faraway_paladin/";
            },},{id: "animes-log-horizon",
          title: 'Log Horizon',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/log_horizon/";
            },},{id: "animes-no-guns-life",
          title: 'No Guns Life',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/no_guns_life/";
            },},{id: "animes-orient",
          title: 'Orient',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/orient/";
            },},{id: "animes-the-first-step",
          title: 'The First Step',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/hajime_no_ippo/";
            },},{id: "animes-rust-eater-bisco",
          title: 'Rust-Eater Bisco',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/sabikui_bisco/";
            },},{id: "animes-the-legend-of-korra",
          title: 'The Legend of Korra',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/avatar_korra/";
            },},{id: "animes-jojo-39-s-bizarre-adventure-the-animation",
          title: 'JoJo&amp;#39;s Bizarre Adventure The Animation',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/jojos/";
            },},{id: "animes-gantz",
          title: 'Gantz',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/gantz/";
            },},{id: "animes-cyberpunk-edgerunners",
          title: 'Cyberpunk: Edgerunners',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/cyberpunk/";
            },},{id: "animes-chainsaw-main",
          title: 'Chainsaw Main',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/chainsawman/";
            },},{id: "animes-akira",
          title: 'Akira',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/akira/";
            },},{id: "animes-campfire-cooking-in-another-world-with-my-absurd-skill",
          title: 'Campfire Cooking in Another World with My Absurd Skill',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/campfire_cooking/";
            },},{id: "animes-mashle-magic-and-muscles",
          title: 'Mashle: Magic and Muscles',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/mashle/";
            },},{id: "animes-violet-evergarden",
          title: 'Violet Evergarden',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/violet_evergarden/";
            },},{id: "animes-elfen-lied",
          title: 'Elfen Lied',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/elfen_lied/";
            },},{id: "animes-spy-family",
          title: 'Spy × Family',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/spy_family/";
            },},{id: "animes-berserk",
          title: 'Berserk',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/berserk/";
            },},{id: "animes-shangri-la-frontier",
          title: 'Shangri-La Frontier',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/shangri_la_frontier/";
            },},{id: "animes-under-ninja",
          title: 'Under Ninja',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/under_ninja/";
            },},{id: "animes-undead-unluck",
          title: 'Undead Unluck',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/undead_unluck/";
            },},{id: "animes-pluto-urasawa-x-tezuka",
          title: 'Pluto: Urasawa x Tezuka',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/pluto/";
            },},{id: "animes-assassination-classroom",
          title: 'Assassination Classroom',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/assassination_classroom/";
            },},{id: "animes-ishura",
          title: 'Ishura',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/ishura/";
            },},{id: "animes-overload",
          title: 'Overload',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/overload/";
            },},{id: "animes-solo-leveling-only-i-level-up",
          title: 'Solo Leveling / Only I Level Up',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/solo_leveling/";
            },},{id: "animes-ninja-kamui",
          title: 'Ninja Kamui',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/ninja_kamui/";
            },},{id: "animes-steins-gate",
          title: 'Steins;Gate',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/steins_gate/";
            },},{id: "animes-i-was-reincarnated-as-the-7th-prince-so-i-can-take-my-time-perfecting-my-magical-ability",
          title: 'I Was Reincarnated as the 7th Prince so I Can Take My Time...',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/tensei_shitara/";
            },},{id: "animes-wind-breaker",
          title: 'Wind Breaker',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/wind_breaker/";
            },},{id: "animes-kaiju-no-8",
          title: 'Kaiju No. 8',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/kaju/";
            },},{id: "animes-re-zero-starting-life-in-another-world",
          title: 'Re:Zero − Starting Life in Another World',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/re_zero/";
            },},{id: "animes-neon-genesis-evangelion",
          title: 'Neon Genesis Evangelion',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/evangeleon/";
            },},{id: "animes-the-ossan-newbie-adventurer-trained-to-death-by-the-most-powerful-party-became-invincible",
          title: 'The Ossan Newbie Adventurer, Trained to Death by the Most Powerful Party, Became...',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/the_ossan_newbie_adventurer/";
            },},{id: "animes-i-parry-everything-what-do-you-mean-i-39-m-the-strongest-i-39-m-not-even-an-adventurer-yet",
          title: 'I Parry Everything: What Do You Mean I&amp;#39;m the Strongest? I&amp;#39;m Not Even...',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/i_parry_everything/";
            },},{id: "animes-the-boy-and-the-heron",
          title: 'The Boy and the Heron',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/the_boy_and_the_heron/";
            },},{id: "animes-spiral",
          title: 'Spiral',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/uzumaki/";
            },},{id: "animes-dan-da-dan",
          title: 'Dan Da Dan',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/dandadan/";
            },},{id: "animes-orb-on-the-movements-of-the-earth",
          title: 'Orb: On the Movements of the Earth',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/chi/";
            },},{id: "animes-sakamoto-days",
          title: 'Sakamoto Days',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/sakamoto_days/";
            },},{id: "animes-devil-may-cry-the-animated-series",
          title: 'Devil May Cry: The Animated Series',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/devil_may_cry/";
            },},{id: "animes-from-old-country-bumpkin-to-master-swordsman-my-hotshot-disciples-are-all-grown-up-now-and-they-won-39-t-leave-me-alone",
          title: 'From Old Country Bumpkin to Master Swordsman: My Hotshot Disciples Are All Grown...',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/master_swordsman/";
            },},{id: "animes-yaiba-samurai-legend",
          title: 'Yaiba: Samurai Legend',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/yaiba/";
            },},{id: "animes-lazarus",
          title: 'Lazarus',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/lazarus/";
            },},{id: "animes-monster",
          title: 'Monster',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/monster/";
            },},{id: "animes-bartender",
          title: 'Bartender',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/bartender/";
            },},{id: "animes-serial-experiments-lain",
          title: 'Serial Experiments Lain',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/lain/";
            },},{id: "animes-clevatess-the-king-of-magical-beasts-the-baby-and-the-corpse-hero",
          title: 'Clevatess: The King of Magical Beasts, the Baby, and the Corpse Hero',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/clevatess/";
            },},{id: "animes-uglymug-epicfighter",
          title: 'Uglymug, Epicfighter',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/busamen_gachi/";
            },},{id: "animes-gachiakuta",
          title: 'Gachiakuta',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/gachiakuta/";
            },},{id: "animes-made-in-abyss",
          title: 'Made in Abyss',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/made_in_abyss/";
            },},{id: "animes-devilman-crybaby",
          title: 'Devilman Crybaby',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/devilman_crybaby/";
            },},{id: "animes-perfect-blue",
          title: 'Perfect Blue',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/perfect_blue/";
            },},{id: "animes-a-gatherer-39-s-adventure-in-isekai",
          title: 'A Gatherer&amp;#39;s Adventure in Isekai',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/sozai_saishuka/";
            },},{id: "animes-ninja-vs-gokudo",
          title: 'Ninja vs. Gokudo',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/ninva_vs_gokudo/";
            },},{id: "animes-psycho-pass",
          title: 'Psycho-Pass',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/psyco_pass/";
            },},{id: "animes-erased",
          title: 'Erased',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/erased/";
            },},{id: "animes-dimension-w",
          title: 'Dimension W',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/dimension_w/";
            },},{id: "animes-dorohedoro",
          title: 'Dorohedoro',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/dorohedoro/";
            },},{id: "animes-banana-fish",
          title: 'Banana Fish',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/banan_fish/";
            },},{id: "animes-trigun",
          title: 'Trigun',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/trigun/";
            },},{id: "animes-gankutsuou-the-count-of-monte-cristo",
          title: 'Gankutsuou: The Count of Monte Cristo',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/gankutsuou/";
            },},{id: "animes-sentenced-to-be-a-hero-the-prison-records-of-penal-hero-unit-9004",
          title: 'Sentenced to Be a Hero: The Prison Records of Penal Hero Unit 9004...',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/sentenced_to_be_a_hero/";
            },},{id: "animes-kingdom",
          title: 'Kingdom',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/kingdom/";
            },},{id: "animes-fire-force",
          title: 'Fire Force',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/fire_force/";
            },},{id: "animes-frieren-beyond-journey-39-s-end",
          title: 'Frieren: Beyond Journey&amp;#39;s End',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/freiren/";
            },},{id: "animes-hell-39-s-paradise",
          title: 'Hell&amp;#39;s Paradise',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/hells_paradaise/";
            },},{id: "animes-tempal-item-no-chikara-overgeared",
          title: 'Tempal: Item no Chikara (Overgeared)',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/tempal_tem_no_chikara/";
            },},{id: "animes-tengen-toppa-gurren-lagann",
          title: 'Tengen Toppa Gurren Lagann',
          description: "",
          section: "Animes",handler: () => {
              window.location.href = "/animes/tengen_toppa/";
            },},{id: "books-el-mundo-y-sus-demonios",
          title: 'El mundo y sus demonios',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/el_mundo_y_sus_demonios/";
            },},{id: "books-leer-es-resistir",
          title: 'Leer es Resistir',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/leer_es_resistir/";
            },},{id: "books-one-hundread-years-of-solitude",
          title: 'One hundread years of solitude',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/100_years_of_solitude/";
            },},{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "books-the-communist-manifesto",
          title: 'The Communist Manifesto',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_communist_manifesto/";
            },},{id: "books-the-hitchhiker-39-s-guide-to-the-galaxy",
          title: 'The Hitchhiker&amp;#39;s Guide to the Galaxy',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_hitchhikers_guide_to_the_galaxy/";
            },},{id: "books-1984",
          title: '1984',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/1984/";
            },},{id: "books-la-luz-difícil",
          title: 'La luz difícil',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/la_luz_dificil/";
            },},{id: "books-rebelión-en-la-granja",
          title: 'Rebelión en la granja',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/rebelion_en_la_granja/";
            },},{id: "books-la-casa-de-los-espíritus",
          title: 'La casa de los espíritus',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/la_casa_de_los_espirituos/";
            },},{id: "books-ficciones",
          title: 'Ficciones',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/ficciones/";
            },},{id: "books-una-habitación-propia",
          title: 'Una habitación propia',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/una_habitacion_propia/";
            },},{id: "books-la-metamorfosis-y-otros-cuentos",
          title: 'La Metamorfosis y Otros Cuentos',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/metamorfosis/";
            },},{id: "books-cadaver-exquisito",
          title: 'Cadaver Exquisito',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/cadaver_exquisito/";
            },},{id: "books-el-milagro-metabólico",
          title: 'El milagro metabólico',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/el_milagro_metabolico/";
            },},{id: "books-ensayo-sobre-la-ceguera",
          title: 'Ensayo sobre la ceguera',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/ensayo_sobre_la_ceguera/";
            },},{id: "books-un-mundo-feliz",
          title: 'Un Mundo Feliz',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/un_mundo_feliz/";
            },},{id: "books-meditaciones",
          title: 'Meditaciones',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/meditaciones/";
            },},{id: "books-fahrenheit-451",
          title: 'Fahrenheit 451',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/451F/";
            },},{id: "books-crimen-y-castigo",
          title: 'Crimen y castigo',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/crimen_y_castigo/";
            },},{id: "news-hello-united-states",
          title: 'Hello, United States!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_1/";
            },},{id: "news-finally-physicist",
          title: 'Finally, physicist! 🎓 🎉',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-simulating-molecules-in-sao-carlos-university-of-sao-paulo-brazil-️",
          title: 'Simulating molecules in Sao Carlos, University of Sao Paulo, Brazil ✈️',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_3/";
            },},{id: "news-admitted-to-cs-master-39-s-degree-at-ime-usp",
          title: 'Admitted to CS master&amp;#39;s degree at IME-USP =)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_7/";
            },},{id: "news-programmer-professor-at-etitc",
          title: 'Programmer Professor at ETITC 👨🏽‍🏫',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_4/";
            },},{id: "news-biodiversity-engenieering-conference-in-etitc-️",
          title: 'Biodiversity engenieering conference in ETITC 🎙️',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_5/";
            },},{id: "news-poster-pesentation-in-mapi-3-️",
          title: 'Poster pesentation in MAPI-3 🖼️',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_6/";
            },},{id: "news-ankle-accident",
          title: 'Ankle accident 🤕 🩼',
          description: "I broke my ankle (fibula) in the second semester of my masters.",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_8/";
            },},{id: "news-mother-39-s-heavy-accident",
          title: 'Mother&amp;#39;s heavy accident 🤕 🩼🩼',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_10/";
            },},{id: "news-qualified",
          title: 'Qualified!! 🎉🥳🥂',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_11/";
            },},{id: "news-goodbye-lolita",
          title: 'Goodbye Lolita 🐶 😢 🐕',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_9/";
            },},{id: "projects-birdsongs",
          title: 'Birdsongs',
          description: "Bachelor&#39;s tesis dissertation. Design, development, and evaluation of a computational-physical model for generating synthetic birdsongs from recorded samples using the motor gestures for birdsongs model created by Gabriel Mindlin at LSD of UBA.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-molecular-modeling-and-simulation",
          title: 'Molecular Modeling and Simulation',
          description: "Study and evaluation of the un/binding kinetics of Mineralocorticoid receptor steroid agonist Aldosterone, Cortisol, and Progesterone ligands using Molecular Dynamics and Monte Carlo simulations.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-green-house",
          title: 'Green House',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-aprender",
          title: 'Aprender',
          description: "A start up of digital interactive course initiative designed to prepare students for university entrance exams. The program included classes and mock tests for the UNAL admission exam and the ICFES assessment.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-wavesongs",
          title: 'WaveSongs',
          description: "Python package of the motor gestures for birdsongs model (in progress)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "teachings-data-bases-i",
          title: 'Data Bases I',
          description: "This course covers modeling, querying, and using relational databases for data storage and manipulation, considering multi-user transactional environments.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-bases-1-2024-1/";
            },},{id: "teachings-data-bases-i",
          title: 'Data Bases I',
          description: "This course covers modeling, querying, and using relational databases for data storage and manipulation, considering multi-user transactional environments.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-bases-1-2024-2/";
            },},{id: "teachings-data-structure",
          title: 'Data Structure',
          description: "This course covers strategies to analyze, design, and program data structures for efficient data organization, search, and manipulation.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data_structure-2024-1/";
            },},{id: "teachings-data-structure",
          title: 'Data Structure',
          description: "This course covers strategies to analyze, design, and program data structures for efficient data organization, search, and manipulation.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data_structure-2024-2/";
            },},{id: "teachings-operating-systems-i",
          title: 'Operating Systems I',
          description: "This course presents the fundamental operating principles of the most common commercially used operating systems.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/operating-systems-1-2024-1/";
            },},{id: "teachings-programming-ii",
          title: 'Programming II',
          description: "This course presents programming logic fundamentals to define, create, code, and structure algorithms for problem solving.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/programming-2-2024-2/";
            },},{id: "teachings-programming-iii",
          title: 'Programming III',
          description: "This course covers the client-server model for web development, using front-end tools and server-side Java technologies (Servlets, JSP) to build responsive applications.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/programming-3-2024-1/";
            },},{id: "teachings-software-design-i",
          title: 'Software Design I',
          description: "This course presents the structures and methodologies required for software design and the support of computer systems or related activities.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/software-design-2024-2/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv/cv.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%73%61%67%75%69%6C%65%72%61%6E@%69%6D%65.%75%73%70.%62%72", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/saguileran", "_blank");
        },
      },{
        id: 'social-gitlab',
        title: 'GitLab',
        section: 'Socials',
        handler: () => {
          window.open("https://gitlab.com/saguileran", "_blank");
        },
      },{
        id: 'social-kaggle',
        title: 'Kaggle',
        section: 'Socials',
        handler: () => {
          window.open("https://www.kaggle.com/9930992", "_blank");
        },
      },{
        id: 'social-lattes',
        title: 'Lattes',
        section: 'Socials',
        handler: () => {
          window.open("http://lattes.cnpq.br/4675277688054618", "_blank");
        },
      },{
        id: 'social-letterboxd_id',
        title: 'Letterboxd_id',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/saguileran", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-spotify',
        title: 'Spotify',
        section: 'Socials',
        handler: () => {
          window.open("https://open.spotify.com/user/31vhpnaqfvcrfmylvm74m23enxnu", "_blank");
        },
      },{
        id: 'social-strava',
        title: 'Strava',
        section: 'Socials',
        handler: () => {
          window.open("https://www.strava.com/athletes/155507192", "_blank");
        },
      },{
        id: 'social-telegram',
        title: 'telegram',
        section: 'Socials',
        handler: () => {
          window.open("https://telegram.me/saguileran", "_blank");
        },
      },{
        id: 'social-whatsapp',
        title: 'whatsapp',
        section: 'Socials',
        handler: () => {
          window.open("https://wa.me/573195140529", "_blank");
        },
      },{
        id: 'social-youtube',
        title: 'YouTube',
        section: 'Socials',
        handler: () => {
          window.open("https://youtube.com/@sebastianaguilera3803", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
