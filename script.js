// Adventure Data with 15 destinations
const adventureData = {
    hiking: [
        {
            id: 1,
            title: "Himalayan Trek",
            description: "Experience the majestic Himalayas with breathtaking views of snow-capped peaks. This 10-day trek takes you through remote villages and high-altitude passes.",
            location: "Himalayas, India",
            coordinates: "27.9881,86.9250", // Mount Everest coordinates
            budget: "high",
            duration: "long",
            season: "summer",
            image: "assets/himalayas.jpg",
            rating: 4.8,
            price: 2500,
            activities: ["Trekking", "Camping", "Village Visits"],
            bestFor: ["Adventure seekers", "Nature lovers"]
        },
        {
            id: 2,
            title: "Western Ghats Hike",
            description: "Explore the lush green forests and waterfalls of the Western Ghats. Perfect for monsoon trekking with moderate difficulty levels.",
            location: "Kerala, India",
            coordinates: "10.0889,77.0595", // Munnar coordinates
            budget: "medium",
            duration: "medium",
            season: "monsoon",
            image: "assets/western-ghats.jpg",
            rating: 4.5,
            price: 1200,
            activities: ["Hiking", "Waterfall Rappelling", "Bird Watching"],
            bestFor: ["Couples", "Solo travelers"]
        },
        {
            id: 3,
            title: "Grand Canyon Hike",
            description: "Explore one of the world's most spectacular natural wonders with guided hikes along the South Rim and into the canyon itself.",
            location: "Arizona, USA",
            coordinates: "36.1069,112.1129", // Grand Canyon coordinates
            budget: "high",
            duration: "long",
            season: "spring",
            image: "assets/grand-canyon.jpg",
            rating: 4.9,
            price: 3200,
            activities: ["Hiking", "Photography", "Helicopter Tours"],
            bestFor: ["Adventure seekers", "Photographers"]
        }
    ],
    beach: [
        {
            id: 4,
            title: "Goa Beach Vacation",
            description: "Relax on the golden sands of Goa's beautiful beaches with vibrant nightlife, water sports, and delicious seafood.",
            location: "Goa, India",
            coordinates: "15.2993,74.1240", // Goa coordinates
            budget: "medium",
            duration: "medium",
            season: "winter",
            image: "assets/goa.jpg",
            rating: 4.7,
            price: 1500,
            activities: ["Beach Relaxation", "Water Sports", "Nightlife"],
            bestFor: ["Groups", "Couples"]
        },
        {
            id: 5,
            title: "Andaman Islands",
            description: "Pristine beaches, coral reefs, and water sports in this tropical paradise. Perfect for snorkeling and scuba diving enthusiasts.",
            location: "Andaman Islands, India",
            coordinates: "11.7401,92.6586", // Andaman coordinates
            budget: "high",
            duration: "long",
            season: "summer",
            image: "assets/andaman.jpg",
            rating: 4.9,
            price: 2800,
            activities: ["Scuba Diving", "Snorkeling", "Island Hopping"],
            bestFor: ["Families", "Honeymooners"]
        },
        {
            id: 6,
            title: "Maldives Getaway",
            description: "Luxury overwater bungalows with crystal clear waters perfect for romantic getaways and underwater adventures.",
            location: "Maldives",
            coordinates: "3.2028,73.2207", // Maldives coordinates
            budget: "high",
            duration: "medium",
            season: "winter",
            image: "assets/maldives.jpg",
            rating: 5.0,
            price: 4500,
            activities: ["Snorkeling", "Spa", "Sunset Cruises"],
            bestFor: ["Couples", "Luxury travelers"]
        }
    ],
    cultural: [
        {
            id: 7,
            title: "Golden Triangle Tour",
            description: "Explore India's rich history with Delhi, Agra, and Jaipur's iconic landmarks including the Taj Mahal and Amber Fort.",
            location: "North India",
            coordinates: "27.1751,78.0421", // Taj Mahal coordinates
            budget: "medium",
            duration: "medium",
            season: "autumn",
            image: "assets/golden-triangle.jpg",
            rating: 4.6,
            price: 1800,
            activities: ["Historical Sites", "Shopping", "Cultural Shows"],
            bestFor: ["Families", "History buffs"]
        },
        {
            id: 8,
            title: "Kyoto Cultural Experience",
            description: "Immerse yourself in traditional Japan with temple visits, tea ceremonies, and cherry blossom viewing (seasonal).",
            location: "Kyoto, Japan",
            coordinates: "35.0116,135.7681", // Kyoto coordinates
            budget: "high",
            duration: "medium",
            season: "spring",
            image: "assets/kyoto.jpeg",
            rating: 4.8,
            price: 3500,
            activities: ["Temple Visits", "Tea Ceremonies", "Kimono Experience"],
            bestFor: ["Culture enthusiasts", "Solo travelers"]
        },
        {
            id: 9,
            title: "Rome Historical Tour",
            description: "Walk through ancient history with visits to the Colosseum, Vatican City, and other iconic Roman landmarks.",
            location: "Rome, Italy",
            coordinates: "41.9028,12.4964", // Rome coordinates
            budget: "high",
            duration: "medium",
            season: "autumn",
            image: "assets/rome.jpg",
            rating: 4.7,
            price: 3000,
            activities: ["Museum Tours", "Historical Walks", "Food Tours"],
            bestFor: ["History lovers", "Foodies"]
        }
    ],
    wildlife: [
        {
            id: 10,
            title: "Ranthambore Safari",
            description: "Spot tigers and other wildlife in their natural habitat at this famous national park with expert guides.",
            location: "Rajasthan, India",
            coordinates: "26.0167,76.5022", // Ranthambore coordinates
            budget: "medium",
            duration: "short",
            season: "winter",
            image: "assets/ranthambore.jpg",
            rating: 4.7,
            price: 1200,
            activities: ["Jeep Safaris", "Bird Watching", "Nature Walks"],
            bestFor: ["Wildlife enthusiasts", "Families"]
        },
        {
            id: 11,
            title: "African Safari",
            description: "Experience the ultimate wildlife adventure in the Serengeti with the Great Migration (seasonal).",
            location: "Tanzania",
            coordinates: "-2.1540,34.6857", // Serengeti coordinates
            budget: "high",
            duration: "long",
            season: "summer",
            image: "assets/african-safari.jpg",
            rating: 4.9,
            price: 5000,
            activities: ["Game Drives", "Hot Air Balloon", "Cultural Visits"],
            bestFor: ["Adventure seekers", "Photographers"]
        },
        {
            id: 12,
            title: "Amazon Rainforest",
            description: "Explore the biodiversity hotspot with river cruises, jungle treks, and wildlife spotting.",
            location: "Brazil",
            coordinates: "-3.4653,-62.2159", // Amazon coordinates
            budget: "high",
            duration: "long",
            season: "winter",
            image: "assets/amazon.jpg",
            rating: 4.6,
            price: 3800,
            activities: ["Jungle Treks", "River Cruises", "Bird Watching"],
            bestFor: ["Nature lovers", "Adventure seekers"]
        }
    ],
    extreme: [
        {
            id: 13,
            title: "Rishikesh River Rafting",
            description: "White water rafting on the Ganges with professional guides and safety equipment. Includes camping by the riverside.",
            location: "Rishikesh, India",
            coordinates: "30.0869,78.2676", // Rishikesh coordinates
            budget: "low",
            duration: "short",
            season: "summer",
            image: "assets/rishikesh.jpg",
            rating: 4.8,
            price: 800,
            activities: ["River Rafting", "Bungee Jumping", "Camping"],
            bestFor: ["Thrill seekers", "Groups"]
        },
        {
            id: 14,
            title: "New Zealand Adventure",
            description: "Extreme sports capital of the world offering bungee jumping, skydiving, and glacier hiking.",
            location: "Queenstown, NZ",
            coordinates: "-45.0312,168.6626", // Queenstown coordinates
            budget: "high",
            duration: "long",
            season: "summer",
            image: "assets/new-zealand.jpg",
            rating: 4.9,
            price: 4200,
            activities: ["Bungee Jumping", "Skydiving", "Jet Boating"],
            bestFor: ["Adrenaline junkies", "Groups"]
        },
        {
            id: 15,
            title: "Swiss Alps Skiing",
            description: "World-class ski resorts with breathtaking alpine views and après-ski activities.",
            location: "Swiss Alps",
            coordinates: "46.5584,8.5606", // Swiss Alps coordinates
            budget: "high",
            duration: "medium",
            season: "winter",
            image: "assets/swiss-alps.jpg",
            rating: 4.8,
            price: 3800,
            activities: ["Skiing", "Snowboarding", "Mountain Dining"],
            bestFor: ["Winter sports lovers", "Couples"]
        }
    ],
    roadtrip: [
        {
            id: 16,
            title: "Ladakh Road Trip",
            description: "Journey through the highest motorable roads in the world with stunning landscapes and Buddhist culture.",
            location: "Ladakh, India",
            coordinates: "34.1526,77.5771", // Ladakh coordinates
            budget: "medium",
            duration: "long",
            season: "summer",
            image: "assets/ladakh.jpg",
            rating: 4.9,
            price: 2200,
            activities: ["Monastery Visits", "Pangong Lake", "High-Altitude Driving"],
            bestFor: ["Adventure seekers", "Photographers"]
        }
    ],
    spiritual: [
        {
            id: 17,
            title: "Varanasi Retreat",
            description: "Spiritual journey along the Ganges with yoga, meditation, and ancient temple visits.",
            location: "Varanasi, India",
            coordinates: "25.3176,82.9739", // Varanasi coordinates
            budget: "low",
            duration: "short",
            season: "winter",
            image: "assets/varanasi.jpg",
            rating: 4.5,
            price: 900,
            activities: ["Yoga", "Meditation", "Ganga Aarti"],
            bestFor: ["Spiritual seekers", "Solo travelers"]
        }
    ]
};

// DOM Elements
const tripForm = document.getElementById('trip-form');
const resultsSection = document.querySelector('.results-section');
const resultsContainer = document.getElementById('results-container');
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotContainer = document.getElementById('chatbot-container');
const closeChatbot = document.getElementById('close-chatbot');
const minimizeChatbot = document.getElementById('minimize-chatbot');
const chatbotMessages = document.getElementById('chatbot-messages');
const userInput = document.getElementById('user-input');
const sendMessage = document.getElementById('send-message');
const quickReplies = document.getElementById('quick-replies');
const sortPriceBtn = document.getElementById('sort-price');
const sortRatingBtn = document.getElementById('sort-rating');
const sortDurationBtn = document.getElementById('sort-duration');
const prevPageBtn = document.getElementById('prev-page');
const nextPageBtn = document.getElementById('next-page');
const pageInfo = document.getElementById('page-info');
const backToTopBtn = document.getElementById('back-to-top');
const destinationsGrid = document.querySelector('.destinations-grid');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('nav ul');
const navItems = document.querySelectorAll('nav ul li a');
const loader = document.querySelector('.loader');
const testimonialCarousel = document.querySelector('.testimonial-carousel');
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');

// Global Variables
let currentPage = 1;
const resultsPerPage = 6;
let filteredResults = [];
let isChatbotOpen = false;
let testimonialIndex = 0;
let chatContext = {};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader after 2 seconds
    setTimeout(() => {
        loader.classList.add('fade-out');
    }, 2000);

    // Populate destinations
    populateDestinations();

    // Form submission handler
    tripForm.addEventListener('submit', function(e) {
        e.preventDefault();
        planAdventure();
    });

    // Chatbot toggle
    chatbotToggle.addEventListener('click', toggleChatbot);
    closeChatbot.addEventListener('click', toggleChatbot);
    minimizeChatbot.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
        isChatbotOpen = false;
    });

    // Chatbot message handlers
    sendMessage.addEventListener('click', sendChatMessage);
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });

    // Quick reply buttons
    document.querySelectorAll('.quick-reply').forEach(button => {
        button.addEventListener('click', function() {
            const replyText = this.textContent;
            addUserMessage(replyText);
            respondToMessage(replyText);
        });
    });

    // Sorting buttons
    sortPriceBtn.addEventListener('click', () => sortResults('price'));
    sortRatingBtn.addEventListener('click', () => sortResults('rating'));
    sortDurationBtn.addEventListener('click', () => sortResults('duration'));

    // Pagination
    prevPageBtn.addEventListener('click', goToPrevPage);
    nextPageBtn.addEventListener('click', goToNextPage);

    // Back to top button
    window.addEventListener('scroll', toggleBackToTop);
    backToTopBtn.addEventListener('click', scrollToTop);

    // Mobile menu
    hamburger.addEventListener('click', toggleMobileMenu);
    navItems.forEach(item => {
        item.addEventListener('click', closeMobileMenu);
    });

    // Testimonial carousel
    setInterval(nextTestimonial, 5000);
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showTestimonial(index));
    });

    // Animate stats
    animateStats();

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', headerScrollEffect);

    // Initialize chatbot with welcome message
    setTimeout(() => {
        addBotMessage("Hello adventurer! 🌍 I'm your personal travel assistant. How can I help you plan your next trip today?");
    }, 1500);
});

// Enhanced destination recommendation based on form inputs
function planAdventure() {
    const interest = document.getElementById('interest').value;
    const budget = document.getElementById('budget').value;
    const duration = document.getElementById('duration').value;
    const season = document.getElementById('season').value;
    const groupSize = document.getElementById('group-size').value;

    // Filter adventures based on user preferences
    filteredResults = [];
    
    if (interest && adventureData[interest]) {
        filteredResults = adventureData[interest].filter(adventure => {
            const budgetMatch = !budget || adventure.budget === budget;
            const durationMatch = !duration || adventure.duration === duration;
            const seasonMatch = !season || adventure.season === season;
            
            let groupMatch = true;
            if (groupSize) {
                const groupCategories = {
                    'solo': 'Solo travelers',
                    'couple': 'Couples',
                    'family': 'Families',
                    'group': 'Groups'
                };
                groupMatch = adventure.bestFor.includes(groupCategories[groupSize]);
            }
            
            return budgetMatch && durationMatch && seasonMatch && groupMatch;
        });
    }

    // If no exact matches found, try to find similar options
    if (filteredResults.length === 0) {
        // First try relaxing the season constraint
        filteredResults = adventureData[interest].filter(adventure => {
            const budgetMatch = !budget || adventure.budget === budget;
            const durationMatch = !duration || adventure.duration === duration;
            
            let groupMatch = true;
            if (groupSize) {
                const groupCategories = {
                    'solo': 'Solo travelers',
                    'couple': 'Couples',
                    'family': 'Families',
                    'group': 'Groups'
                };
                groupMatch = adventure.bestFor.includes(groupCategories[groupSize]);
            }
            
            return budgetMatch && durationMatch && groupMatch;
        });
        
        // If still no results, relax budget constraint
        if (filteredResults.length === 0) {
            filteredResults = adventureData[interest].filter(adventure => {
                const durationMatch = !duration || adventure.duration === duration;
                
                let groupMatch = true;
                if (groupSize) {
                    const groupCategories = {
                        'solo': 'Solo travelers',
                        'couple': 'Couples',
                        'family': 'Families',
                        'group': 'Groups'
                    };
                    groupMatch = adventure.bestFor.includes(groupCategories[groupSize]);
                }
                
                return durationMatch && groupMatch;
            });
        }
    }

    // Reset pagination
    currentPage = 1;
    
    // Display results
    if (filteredResults.length > 0) {
        displayResults(filteredResults);
        resultsSection.style.display = 'block';
        window.location.href = '#results';
        
        // Generate a summary of the recommendations
        const summary = generateRecommendationSummary(interest, budget, duration, season, groupSize);
        addBotMessage(summary, true);
        
        // Show quick replies for follow-up questions
        showQuickReplies([
            "Show me more options",
            "Suggest similar adventures",
            "What's the best time to visit?",
            "What should I pack?",
            "How to book?"
        ]);
    } else {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <img src="assets/no-results.svg" alt="No results">
                <h3>No adventures match your exact criteria</h3>
                <p>But don't worry! Here are some popular ${interest} adventures you might like:</p>
                <a href="#destinations" class="cta-button primary">Explore Destinations</a>
            </div>
        `;
        
        // Show some default recommendations for the selected interest
        filteredResults = adventureData[interest].slice(0, 3);
        displayResults(filteredResults);
        resultsSection.style.display = 'block';
        window.location.href = '#results';
        
        addBotMessage(`I couldn't find exact matches for your criteria, but here are some great ${interest} adventures you might enjoy!`, true);
    }
}

// Generate a personalized recommendation summary
function generateRecommendationSummary(interest, budget, duration, season, groupSize) {
    let summary = `Based on your preferences:\n`;
    summary += `🌄 <strong>Adventure Type:</strong> ${interest.charAt(0).toUpperCase() + interest.slice(1)}\n`;
    if (budget) summary += `💰 <strong>Budget:</strong> ${budget.charAt(0).toUpperCase() + budget.slice(1)}\n`;
    if (duration) summary += `⏳ <strong>Duration:</strong> ${getDurationText(duration)}\n`;
    if (season) summary += `🌤️ <strong>Season:</strong> ${season.charAt(0).toUpperCase() + season.slice(1)}\n`;
    if (groupSize) {
        const groupText = {
            'solo': 'Solo Travel',
            'couple': 'Couple Trip',
            'family': 'Family Vacation',
            'group': 'Group Adventure'
        };
        summary += `👥 <strong>Group:</strong> ${groupText[groupSize]}\n`;
    }
    
    summary += `\nHere are my top recommendations for you:`;
    
    // Add top 3 recommendations
    filteredResults.slice(0, 3).forEach((result, index) => {
        summary += `\n${index + 1}️⃣ <strong>${result.title}</strong> - $${result.price} (Rating: ${result.rating}⭐)`;
    });
    
    summary += `\n\nWould you like more details about any of these?`;
    
    return summary;
}

// Enhanced chatbot responses
function respondToMessage(message) {
    const lowerMessage = message.toLowerCase();
    let response;
    
    // Clear quick replies while processing
    quickReplies.style.display = 'none';
    
    // Store context for follow-up questions
    if (!chatContext.lastQuestion) {
        chatContext.lastQuestion = '';
    }
    
    // Greetings
    if (lowerMessage.includes('hi') || lowerMessage.includes('hello') || lowerMessage.includes('hey')) {
        response = "Hello adventurer! 🌍 How can I help you plan your next trip today?";
        showQuickReplies([
            "Suggest hiking destinations",
            "Best beach vacations",
            "Cultural experiences",
            "Wildlife safaris"
        ]);
    } 
    // Help
    else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
        response = createHelpResponse();
        chatContext.lastQuestion = 'help';
    }
    // Thanks
    else if (lowerMessage.includes('thank') || lowerMessage.includes('appreciate')) {
        response = "You're very welcome! 😊 Happy to help with your adventure planning. Is there anything else you'd like to know?";
    }
    // Adventure types
    else if (lowerMessage.includes('hiking') || lowerMessage.includes('trek') || lowerMessage.includes('mountain')) {
        response = createAdventureResponse('hiking');
        chatContext.lastQuestion = 'hiking';
    }
    else if (lowerMessage.includes('beach') || lowerMessage.includes('sea') || lowerMessage.includes('island')) {
        response = createAdventureResponse('beach');
        chatContext.lastQuestion = 'beach';
    }
    else if (lowerMessage.includes('culture') || lowerMessage.includes('historical') || lowerMessage.includes('heritage')) {
        response = createAdventureResponse('cultural');
        chatContext.lastQuestion = 'cultural';
    }
    else if (lowerMessage.includes('wildlife') || lowerMessage.includes('safari') || lowerMessage.includes('animal')) {
        response = createAdventureResponse('wildlife');
        chatContext.lastQuestion = 'wildlife';
    }
    else if (lowerMessage.includes('extreme') || lowerMessage.includes('adventure') || lowerMessage.includes('sport')) {
        response = createAdventureResponse('extreme');
        chatContext.lastQuestion = 'extreme';
    }
    // Seasons
    else if (lowerMessage.includes('winter')) {
        response = createSeasonResponse('winter');
        chatContext.lastQuestion = 'winter';
    }
    else if (lowerMessage.includes('summer')) {
        response = createSeasonResponse('summer');
        chatContext.lastQuestion = 'summer';
    }
    else if (lowerMessage.includes('spring')) {
        response = createSeasonResponse('spring');
        chatContext.lastQuestion = 'spring';
    }
    else if (lowerMessage.includes('autumn') || lowerMessage.includes('fall')) {
        response = createSeasonResponse('autumn');
        chatContext.lastQuestion = 'autumn';
    }
    else if (lowerMessage.includes('monsoon') || lowerMessage.includes('rain')) {
        response = createSeasonResponse('monsoon');
        chatContext.lastQuestion = 'monsoon';
    }
    // Budget
    else if (lowerMessage.includes('budget') || lowerMessage.includes('cheap') || lowerMessage.includes('price')) {
        response = "We have options for all budgets:\n" +
                   "💰 <strong>Budget</strong> ($500-$1000)\n" +
                   "💵 <strong>Comfort</strong> ($1000-$3000)\n" +
                   "💎 <strong>Luxury</strong> ($3000+)\n\n" +
                   "What type of adventure are you looking for?";
        chatContext.lastQuestion = 'budget';
    }
    // Duration
    else if (lowerMessage.includes('weekend') || lowerMessage.includes('short') || lowerMessage.includes('2-3')) {
        response = "For weekend getaways, I recommend:\n" +
                   "1️⃣ <strong>Rishikesh River Rafting</strong> (2 days)\n" +
                   "2️⃣ <strong>Varanasi Spiritual Retreat</strong> (3 days)\n" +
                   "3️⃣ <strong>Goa Beach Break</strong> (3 days)";
        chatContext.lastQuestion = 'short';
    }
    else if (lowerMessage.includes('week') || lowerMessage.includes('7 day') || lowerMessage.includes('medium')) {
        response = "For 1-week trips, consider:\n" +
                   "1️⃣ <strong>Himalayan Trek</strong> (7 days)\n" +
                   "2️⃣ <strong>Golden Triangle Tour</strong> (7 days)\n" +
                   "3️⃣ <strong>Andaman Islands</strong> (7 days)";
        chatContext.lastQuestion = 'medium';
    }
    else if (lowerMessage.includes('long') || lowerMessage.includes('2 week') || lowerMessage.includes('extended')) {
        response = "For longer adventures (2 weeks+):\n" +
                   "1️⃣ <strong>African Safari</strong> (14 days)\n" +
                   "2️⃣ <strong>New Zealand Adventure</strong> (15 days)\n" +
                   "3️⃣ <strong>Amazon Rainforest</strong> (16 days)";
        chatContext.lastQuestion = 'long';
    }
    // Group size
    else if (lowerMessage.includes('solo') || lowerMessage.includes('alone') || lowerMessage.includes('single')) {
        response = "Great for solo travelers:\n" +
                   "1️⃣ <strong>Western Ghats Hike</strong> (Meet other travelers)\n" +
                   "2️⃣ <strong>Kyoto Cultural Experience</strong> (Safe and welcoming)\n" +
                   "3️⃣ <strong>Varanasi Retreat</strong> (Spiritual journey)";
        chatContext.lastQuestion = 'solo';
    }
    else if (lowerMessage.includes('couple') || lowerMessage.includes('romantic') || lowerMessage.includes('honeymoon')) {
        response = "Perfect romantic getaways:\n" +
                   "1️⃣ <strong>Maldives Luxury</strong> (Overwater bungalows)\n" +
                   "2️⃣ <strong>Swiss Alps Skiing</strong> (Cozy mountain lodges)\n" +
                   "3️⃣ <strong>Goa Beaches</strong> (Sunset dinners)";
        chatContext.lastQuestion = 'couple';
    }
    else if (lowerMessage.includes('family') || lowerMessage.includes('kids') || lowerMessage.includes('children')) {
        response = "Family-friendly adventures:\n" +
                   "1️⃣ <strong>Ranthambore Safari</strong> (Kids love the tigers!)\n" +
                   "2️⃣ <strong>Golden Triangle Tour</strong> (Educational & fun)\n" +
                   "3️⃣ <strong>Andaman Islands</strong> (Beach activities for all)";
        chatContext.lastQuestion = 'family';
    }
    else if (lowerMessage.includes('group') || lowerMessage.includes('friends') || lowerMessage.includes('buddies')) {
        response = "Awesome group adventures:\n" +
                   "1️⃣ <strong>Rishikesh River Rafting</strong> (Thrills together)\n" +
                   "2️⃣ <strong>New Zealand Extreme</strong> (Adrenaline packed)\n" +
                   "3️⃣ <strong>Ladakh Road Trip</strong> (Shared experience)";
        chatContext.lastQuestion = 'group';
    }
    // Follow-up questions
    else if (lowerMessage.includes('more') || lowerMessage.includes('options') || lowerMessage.includes('other')) {
        if (chatContext.lastQuestion) {
            if (['hiking', 'beach', 'cultural', 'wildlife', 'extreme'].includes(chatContext.lastQuestion)) {
                response = createAdventureResponse(chatContext.lastQuestion);
            } else if (['winter', 'summer', 'spring', 'autumn', 'monsoon'].includes(chatContext.lastQuestion)) {
                response = createSeasonResponse(chatContext.lastQuestion);
            } else {
                response = "Here are some more great options for you to consider:\n" +
                           "1️⃣ <strong>Ladakh Road Trip</strong> (Breathtaking landscapes)\n" +
                           "2️⃣ <strong>Swiss Alps Skiing</strong> (Winter wonderland)\n" +
                           "3️⃣ <strong>Amazon Rainforest</strong> (Unique biodiversity)";
            }
        } else {
            response = "Here are some more great options for you to consider:\n" +
                       "1️⃣ <strong>Ladakh Road Trip</strong> (Breathtaking landscapes)\n" +
                       "2️⃣ <strong>Swiss Alps Skiing</strong> (Winter wonderland)\n" +
                       "3️⃣ <strong>Amazon Rainforest</strong> (Unique biodiversity)";
        }
    }
    else if (lowerMessage.includes('best time') || lowerMessage.includes('when to go')) {
        if (chatContext.lastQuestion && ['hiking', 'beach', 'cultural', 'wildlife', 'extreme'].includes(chatContext.lastQuestion)) {
            const seasonInfo = {
                'hiking': "The best time for hiking is usually spring or autumn when temperatures are moderate. Summer is great for high-altitude treks.",
                'beach': "Beach destinations are best in summer or winter, depending on the location. Tropical beaches are great year-round!",
                'cultural': "Cultural destinations are often best in spring or autumn when the weather is pleasant for sightseeing.",
                'wildlife': "Wildlife viewing varies by destination. Generally, dry seasons are best as animals gather around water sources.",
                'extreme': "Extreme sports seasons vary - winter for snow sports, summer for water sports, and year-round for some activities."
            };
            response = seasonInfo[chatContext.lastQuestion];
        } else {
            response = "The best time to visit depends on the destination and activities you're interested in. Could you tell me more about what type of trip you're planning?";
        }
    }
    else if (lowerMessage.includes('pack') || lowerMessage.includes('what to bring')) {
        if (chatContext.lastQuestion && ['hiking', 'beach', 'cultural', 'wildlife', 'extreme'].includes(chatContext.lastQuestion)) {
            const packingTips = {
                'hiking': "For hiking trips, pack: comfortable hiking boots, moisture-wicking clothing, layers for changing weather, a good backpack, sunscreen, and plenty of water.",
                'beach': "For beach vacations: swimwear, sunscreen, hat, sunglasses, beach towel, water shoes, and a good book!",
                'cultural': "For cultural trips: comfortable walking shoes, modest clothing for temple visits, a guidebook, camera, and a small backpack for day trips.",
                'wildlife': "For wildlife safaris: neutral-colored clothing, binoculars, camera with zoom lens, sun protection, and a good field guide.",
                'extreme': "For extreme sports: check with your operator for specific gear requirements. Generally, athletic wear, proper footwear, and any personal safety gear you prefer."
            };
            response = packingTips[chatContext.lastQuestion];
        } else {
            response = "Packing lists vary based on your destination and activities. Could you tell me more about your trip plans so I can give specific advice?";
        }
    }
    else if (lowerMessage.includes('book') || lowerMessage.includes('reserve') || lowerMessage.includes('how to book')) {
        response = "You can book adventures directly through our website by clicking the 'Book Now' button on any adventure page. " +
                   "Would you like me to guide you through the booking process or answer any questions about a specific trip?";
    }
    // Default response
    else {
        response = "I'm not sure I understand. Try asking about:\n" +
                   "🌄 <strong>Trekking destinations</strong>\n" +
                   "🏖️ <strong>Beach vacations</strong>\n" +
                   "🦁 <strong>Wildlife safaris</strong>\n" +
                   "⛷️ <strong>Adventure sports</strong>\n" +
                   "💰 <strong>Budget options</strong>\n" +
                   "Or type <strong>'help'</strong> for more options.";
    }
    
    addBotMessage(response);
    
    // Show appropriate quick replies based on context
    if (chatContext.lastQuestion) {
        if (['hiking', 'beach', 'cultural', 'wildlife', 'extreme'].includes(chatContext.lastQuestion)) {
            showQuickReplies([
                "Best time to visit?",
                "What should I pack?",
                "How to book?",
                "Suggest similar trips"
            ]);
        } else if (['winter', 'summer', 'spring', 'autumn', 'monsoon'].includes(chatContext.lastQuestion)) {
            showQuickReplies([
                "Best destinations?",
                "Activities to do?",
                "Packing tips",
                "Budget options"
            ]);
        } else if (['solo', 'couple', 'family', 'group'].includes(chatContext.lastQuestion)) {
            showQuickReplies([
                "Best activities",
                "Budget options",
                "Duration suggestions",
                "Safety tips"
            ]);
        }
    }
}

// Enhanced quick replies
function showQuickReplies(replies) {
    quickReplies.innerHTML = '';
    
    if (!replies) {
        replies = [
            "Budget trips",
            "Best for summer",
            "Solo travel",
            "Family vacations",
            "Weekend getaways",
            "Luxury experiences"
        ];
    }
    
    replies.forEach(reply => {
        const button = document.createElement('button');
        button.className = 'quick-reply';
        button.textContent = reply;
        button.addEventListener('click', function() {
            addUserMessage(reply);
            respondToMessage(reply);
            quickReplies.style.display = 'none';
        });
        quickReplies.appendChild(button);
    });
    
    quickReplies.style.display = 'flex';
}

function populateDestinations() {
    // Get 6 random destinations from all categories
    const allDestinations = [];
    Object.values(adventureData).forEach(category => {
        allDestinations.push(...category);
    });
    
    const shuffled = allDestinations.sort(() => 0.5 - Math.random());
    const selectedDestinations = shuffled.slice(0, 6);

    selectedDestinations.forEach(destination => {
        const destinationCard = document.createElement('div');
        destinationCard.className = 'destination-card';
        destinationCard.innerHTML = `
            <img src="${destination.image}" alt="${destination.title}" class="destination-image" data-coordinates="${destination.coordinates}">
            <div class="destination-info">
                <h3>${destination.title}</h3>
                <p>${destination.description.substring(0, 100)}...</p>
                <div class="destination-meta">
                    <span class="destination-price">$${destination.price}</span>
                    <div class="destination-rating">
                        <i class="fas fa-star"></i>
                        <span>${destination.rating}</span>
                    </div>
                </div>
            </div>
        `;
        destinationsGrid.appendChild(destinationCard);
    });

    // Add click event to destination images for Google Maps
    document.querySelectorAll('.destination-image').forEach(img => {
        img.addEventListener('click', function() {
            const coordinates = this.getAttribute('data-coordinates');
            if (coordinates) {
                window.open(`https://www.google.com/maps?q=${coordinates}`, '_blank');
            }
        });
    });
}

function displayResults(results) {
    const start = (currentPage - 1) * resultsPerPage;
    const end = start + resultsPerPage;
    const paginatedResults = results.slice(start, end);
    
    resultsContainer.innerHTML = '';
    
    paginatedResults.forEach(adventure => {
        const adventureCard = document.createElement('div');
        adventureCard.className = 'result-card';
        adventureCard.innerHTML = `
            <img src="${adventure.image}" alt="${adventure.title}" class="result-image" data-coordinates="${adventure.coordinates}">
            <div class="result-content">
                <h3>${adventure.title}</h3>
                <div class="result-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${adventure.location}</span>
                </div>
                <p class="result-description">${adventure.description}</p>
                <div class="result-meta">
                    <div class="result-rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star${adventure.rating < 4.5 ? '-half-alt' : ''}"></i>
                        <span>${adventure.rating}</span>
                    </div>
                    <div class="result-price">$${adventure.price}</div>
                </div>
                <div class="result-details">
                    <div class="detail">
                        <i class="fas fa-calendar-alt"></i>
                        <span>${getDurationText(adventure.duration)}</span>
                    </div>
                    <div class="detail">
                        <i class="fas fa-sun"></i>
                        <span>${adventure.season.charAt(0).toUpperCase() + adventure.season.slice(1)}</span>
                    </div>
                    <div class="detail">
                        <i class="fas fa-users"></i>
                        <span>${adventure.bestFor.join(', ')}</span>
                    </div>
                </div>
                <div class="result-actions">
                    <button class="save-btn" data-id="${adventure.id}">
                        <i class="far fa-bookmark"></i> Save
                    </button>
                    <button class="book-btn">
                        <i class="fas fa-suitcase"></i> Book Now
                    </button>
                </div>
            </div>
        `;
        resultsContainer.appendChild(adventureCard);
    });
    
    // Update pagination controls
    updatePaginationControls(results.length);
    
    // Add event listeners to save buttons
    document.querySelectorAll('.save-btn').forEach(button => {
        button.addEventListener('click', function() {
            const adventureId = parseInt(this.getAttribute('data-id'));
            saveAdventure(adventureId);
            this.innerHTML = '<i class="fas fa-bookmark"></i> Saved';
            this.style.backgroundColor = '#e0e0e0';
        });
    });
    
    // Add event listeners to book buttons
    document.querySelectorAll('.book-btn').forEach(button => {
        button.addEventListener('click', function() {
            // In a real app, this would redirect to booking page
            addBotMessage("Great choice! Would you like me to help you book this adventure?");
            toggleChatbot();
        });
    });

    // Add click event to result images for Google Maps
    document.querySelectorAll('.result-image').forEach(img => {
        img.addEventListener('click', function() {
            const coordinates = this.getAttribute('data-coordinates');
            if (coordinates) {
                window.open(`https://www.google.com/maps?q=${coordinates}`, '_blank');
            }
        });
    });
}

function getDurationText(duration) {
    switch(duration) {
        case 'short': return '2-3 days';
        case 'medium': return '1 Week';
        case 'long': return '2 Weeks+';
        default: return duration;
    }
}

function updatePaginationControls(totalResults) {
    const totalPages = Math.ceil(totalResults / resultsPerPage);
    
    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;
}

function goToPrevPage() {
    if (currentPage > 1) {
        currentPage--;
        displayResults(filteredResults);
        window.scrollTo({
            top: resultsSection.offsetTop - 100,
            behavior: 'smooth'
        });
    }
}

function goToNextPage() {
    const totalPages = Math.ceil(filteredResults.length / resultsPerPage);
    
    if (currentPage < totalPages) {
        currentPage++;
        displayResults(filteredResults);
        window.scrollTo({
            top: resultsSection.offsetTop - 100,
            behavior: 'smooth'
        });
    }
}

function sortResults(criteria) {
    // Update active sort button
    document.querySelectorAll('.filter-button').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Sort the results
    filteredResults.sort((a, b) => {
        if (criteria === 'price') {
            return a.price - b.price;
        } else if (criteria === 'rating') {
            return b.rating - a.rating;
        } else if (criteria === 'duration') {
            const durationOrder = { 'short': 1, 'medium': 2, 'long': 3 };
            return durationOrder[a.duration] - durationOrder[b.duration];
        }
        return 0;
    });
    
    // Reset to first page and display
    currentPage = 1;
    displayResults(filteredResults);
}

function saveAdventure(adventureId) {
    let savedAdventures = JSON.parse(localStorage.getItem('savedAdventures')) || [];
    
    if (!savedAdventures.includes(adventureId)) {
        savedAdventures.push(adventureId);
        localStorage.setItem('savedAdventures', JSON.stringify(savedAdventures));
        
        // Show notification
        showNotification('Adventure saved to your list!');
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function toggleChatbot() {
    if (isChatbotOpen) {
        chatbotContainer.classList.remove('active');
        isChatbotOpen = false;
    } else {
        chatbotContainer.classList.add('active');
        isChatbotOpen = true;
        // Remove notification badge when opened
        document.querySelector('.notification-badge').style.display = 'none';
        // Scroll to bottom of messages
        scrollChatToBottom();
    }
}

function sendChatMessage() {
    const message = userInput.value.trim();
    if (message === '') return;
    
    addUserMessage(message);
    userInput.value = '';
    
    // Simulate bot thinking
    setTimeout(() => {
        respondToMessage(message);
    }, 500);
}

function addUserMessage(message) {
    const messageGroup = document.createElement('div');
    messageGroup.className = 'message-group';
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'user-message';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = `<p>${message}</p>`;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = getCurrentTime();
    
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    messageGroup.appendChild(messageDiv);
    
    chatbotMessages.appendChild(messageGroup);
    scrollChatToBottom();
}

function addBotMessage(message, isQuickReply = false) {
    if (!isChatbotOpen) {
        // Show notification badge if chatbot is closed
        document.querySelector('.notification-badge').style.display = 'flex';
    }
    
    const messageGroup = document.createElement('div');
    messageGroup.className = 'message-group';
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'bot-message';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    if (typeof message === 'string') {
        contentDiv.innerHTML = `<p>${message}</p>`;
    } else {
        // Handle message as DOM element
        contentDiv.appendChild(message);
    }
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = getCurrentTime();
    
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    messageGroup.appendChild(messageDiv);
    
    chatbotMessages.appendChild(messageGroup);
    scrollChatToBottom();
    
    if (isQuickReply) {
        // Add slight delay before showing quick replies
        setTimeout(() => {
            quickReplies.style.display = 'flex';
        }, 300);
    }
}

function scrollChatToBottom() {
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createAdventureResponse(category) {
    const adventures = adventureData[category];
    const randomAdventures = [...adventures].sort(() => 0.5 - Math.random()).slice(0, 3);
    
    let response = `Top ${category} adventures:\n`;
    randomAdventures.forEach((adv, index) => {
        response += `${index + 1}️⃣ <strong>${adv.title}</strong> (${adv.location}, $${adv.price})\n`;
    });
    response += `\nWould you like more details about any of these?`;
    
    return response;
}

function createSeasonResponse(season) {
    let seasonAdventures = [];
    Object.values(adventureData).forEach(category => {
        category.forEach(adv => {
            if (adv.season === season) {
                seasonAdventures.push(adv);
            }
        });
    });
    
    // Get 3 random seasonal adventures
    const randomAdventures = [...seasonAdventures].sort(() => 0.5 - Math.random()).slice(0, 3);
    
    if (randomAdventures.length === 0) {
        return `I don't have specific ${season} adventures right now, but you can try searching by activity type instead.`;
    }
    
    let response = `Perfect ${season} adventures:\n`;
    randomAdventures.forEach((adv, index) => {
        response += `${index + 1}️⃣ <strong>${adv.title}</strong> (${adv.location}, $${adv.price})\n`;
    });
    response += `\nWhat type of experience are you looking for?`;
    
    return response;
}

function createHelpResponse() {
    const helpDiv = document.createElement('div');
    helpDiv.innerHTML = `
        <p>I can help you with:</p>
        <div class="help-options">
            <div class="help-option">
                <div class="help-icon">🌄</div>
                <div class="help-text">Find trekking/hiking trips</div>
            </div>
            <div class="help-option">
                <div class="help-icon">🏖️</div>
                <div class="help-text">Suggest beach destinations</div>
            </div>
            <div class="help-option">
                <div class="help-icon">🦁</div>
                <div class="help-text">Recommend wildlife safaris</div>
            </div>
            <div class="help-option">
                <div class="help-icon">⛷️</div>
                <div class="help-text">Plan adventure sports trips</div>
            </div>
            <div class="help-option">
                <div class="help-icon">💰</div>
                <div class="help-text">Find budget-friendly options</div>
            </div>
            <div class="help-option">
                <div class="help-icon">👨‍👩‍👧‍👦</div>
                <div class="help-text">Suggest family-friendly trips</div>
            </div>
        </div>
        <p>Just ask about what interests you!</p>
    `;
    
    return helpDiv;
}

function nextTestimonial() {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
}

function showTestimonial(index) {
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    testimonialIndex = index;
}

function animateStats() {
    const statsSection = document.querySelector('.about-section');
    const stats = document.querySelectorAll('.stat');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                stats.forEach(stat => {
                    const number = stat.querySelector('.number');
                    const target = parseInt(number.getAttribute('data-count'));
                    const duration = 2000;
                    const start = 0;
                    const increment = target / (duration / 16);
                    
                    let current = start;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            clearInterval(timer);
                            current = target;
                        }
                        number.textContent = Math.floor(current);
                    }, 16);
                });
                
                // Unobserve after animation
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
}

function toggleBackToTop() {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
}

function headerScrollEffect() {
    if (window.scrollY > 50) {
        document.querySelector('header').classList.add('scrolled');
    } else {
        document.querySelector('header').classList.remove('scrolled');
    }
}

function initMap() {
    console.log("Google Maps initialized");
}

async function fetchWeather(location) {
    try {
        const mockWeather = {
            temp: Math.floor(Math.random() * 30) + 10,
            conditions: ['Sunny', 'Partly Cloudy', 'Rainy', 'Clear'][Math.floor(Math.random() * 4)]
        };
        
        return mockWeather;
    } catch (error) {
        console.error("Weather API error:", error);
        return null;
    }
}