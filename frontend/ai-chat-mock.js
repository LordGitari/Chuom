function toggleAIChat() {
    const chatBox = document.getElementById('aiChatBox');
    chatBox.style.display = chatBox.style.display === 'none' ? 'flex' : 'none';
}

async function sendAIMessage() {
    const input = document.getElementById('aiChatInput');
    const message = input.value.trim();
    if (!message) return;
    
    const messagesContainer = document.getElementById('aiChatMessages');
    
    messagesContainer.innerHTML += `
        <div style="display: flex; gap: 12px; margin-bottom: 20px; flex-direction: row-reverse;">
            <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; box-shadow: 0 4px 12px rgba(0,0,0,0.2);">
                <i class="fas fa-user"></i>
            </div>
            <div style="background: linear-gradient(135deg, #000 0%, #333 100%); color: white; padding: 12px 16px; border-radius: 18px; max-width: 75%; box-shadow: 0 2px 8px rgba(0,0,0,0.08); line-height: 1.6; font-size: 14px;">
                ${message}
            </div>
        </div>
    `;
    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    messagesContainer.innerHTML += `<div id="typing" style="display: flex; gap: 12px; margin-bottom: 20px;"><div style="width: 45px; height: 45px; border-radius: 50%; background: linear-gradient(135deg, #000 0%, #333 100%); display: flex; align-items: center; justify-content: center; padding: 5px;"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="35" height="35"><path d="M 65 30 Q 75 30 75 40 L 75 60 Q 75 70 65 70 L 40 70 L 40 65 L 63 65 Q 68 65 68 60 L 68 40 Q 68 35 63 35 L 40 35 L 40 30 Z" fill="#fff"/><circle cx="45" cy="75" r="4" fill="#fff"/><circle cx="60" cy="75" r="4" fill="#fff"/><ellipse cx="52" cy="50" rx="8" ry="3" fill="#FFD700" opacity="0.9"/><circle cx="52" cy="47" r="5" fill="#FF6B6B" opacity="0.9"/></svg></div><div style="background: white; padding: 12px 18px; border-radius: 18px;">...</div></div>`;
    
    setTimeout(() => {
        document.getElementById('typing')?.remove();
        
        const responses = {
            'swahili': 'Ndio, naweza kuzungumza Kiswahili! 🇰🇪 Karibu Chuom - mahali ambapo ladha inakutana na mtaa! Ninaweza kukusaidia kupata chakula bora, kulinganisha bei, na kuweka oda. Unataka nini leo?',
            'kiswahili': 'Ndiyo, ninazungumza Kiswahili vizuri! Mimi ni msaidizi wako wa Chuom AI. Naweza kukusaidia kupata wauza bora, kulinganisha bei, na kuweka oda. Je, unahitaji msaada gani?',
            'speak swahili': 'Ndio, naweza! 😊 Karibu Chuom! Ninaweza kukusaidia kwa Kiswahili au Kiingereza. Unataka nini leo?',
            'can you': 'Yes, I can help with many things! I can find vendors, compare prices, track orders, recommend food, check ratings, and answer questions about Chuom. I also speak both English and Swahili! What would you like me to do?',
            'what can you': 'I can do a lot to make your street food experience amazing! I can:\n\n🔍 Find vendors near you\n⭐ Show ratings and reviews\n💰 Compare prices\n📱 Help place and track orders\n🍽️ Recommend dishes\n🌍 Speak English and Swahili\n⏰ Check business hours\n\nWhat interests you?',
            'who are you': 'I\'m Chuom AI, your personal street food assistant! 🤖 I\'m here to help you discover the best Kenyan street food vendors, compare prices, read reviews, and place orders. I speak both English and Swahili, and I know everything about our vendors and their delicious food. How can I help you today?',
            'habari': 'Habari yako! Karibu Chuom - mahali ambapo ladha inakutana na mtaa! Ninaweza kukusaidia kupata wauza chakula bora, kulinganisha bei, na kuweka oda. Unataka nini leo?',
            'jambo': 'Jambo! Mimi ni msaidizi wako wa Chuom AI. Naweza kukusaidia kupata Nyama Choma, Smocha, Mandazi na zaidi. Je, unatamani nini?',
            'saidia': 'Niko hapa kukusaidia! Ninaweza:\n\n🔍 Kupata wauza karibu nawe\n⭐ Kuonyesha ukadiriaji na maoni\n💰 Kulinganisha bei\n📱 Kusaidia kuweka na kufuatilia oda\n🍽️ Kupendekeza chakula\n\nUnataka nini?',
            'chakula': 'Chuom ina chakula halisi cha mtaani cha Kenya! Chaguo maarufu ni:\n\n🍖 Nyama Choma (KSh 500)\n🥟 Samosa (KSh 20)\n🍟 Smocha (KSh 150)\n🍩 Mandazi (KSh 10)\n🌭 Mutura (KSh 50)\n🌭 Smokies (KSh 30)\n\nUnapenda nini?',
            'bei': 'Naweza kukusaidia kulinganisha bei! Kwa mfano:\n\n• Samosa: KSh 15-25\n• Smocha: KSh 120-180\n• Nyama Choma: KSh 450-600\n\nUnataka kulinganisha chakula gani?',
            'asante': 'Karibu sana! Niko hapa kukusaidia wakati wowote. Furahia chakula chako cha mtaani! 😊',
            'pole': 'Pole sana! Naweza kukusaidia namna gani? Niulize chochote kuhusu wauza, chakula, au jinsi ya kuweka oda.',
            'hello': 'Hello! Welcome to Chuom - Where Flavor Meets the Street! 🎉 I can help you discover the best street food vendors, compare prices, check ratings, and place orders. What are you looking for today?',
            'hi': 'Hi there! I\'m your Chuom AI assistant. Whether you\'re craving Nyama Choma, Smocha, or Mandazi, I can help you find the perfect vendor near you with the best ratings and prices. What sounds good?',
            'help': 'I\'m here to make your street food experience amazing! I can:\n\n🔍 Find vendors near you with real-time availability\n⭐ Show ratings, reviews, and hygiene scores\n💰 Compare prices across different vendors\n📱 Help you place and track orders\n🍽️ Recommend dishes based on your preferences\n⏰ Check vendor business hours and wait times\n\nWhat would you like to explore?',
            'food': 'Chuom features authentic Kenyan street food! Popular choices include:\n\n🍖 Nyama Choma (KSh 500) - Grilled meat perfection\n🥟 Samosa (KSh 20) - Crispy and delicious\n🍟 Smocha (KSh 150) - The ultimate combo\n🍩 Mandazi (KSh 10) - Sweet fried dough\n🌭 Mutura (KSh 50) - Traditional sausage\n🌭 Smokies (KSh 30) - Quick snack\n\nI can show you which vendors have the best ratings for each! What\'s your favorite?',
            'vendor': 'Our platform features verified street food vendors across Nairobi! Each vendor profile includes:\n\n✅ Verified hygiene ratings\n⭐ Customer reviews and ratings (food quality, service, cleanliness)\n📍 Location and distance from you\n⏰ Business hours and current status (Open/Closed)\n💵 Full menu with prices\n📊 Price comparison with other vendors\n\nWant me to recommend top-rated vendors in your area?',
            'order': 'Placing an order is easy! Here\'s how:\n\n1️⃣ Browse vendors and select your favorite\n2️⃣ Choose items from their menu\n3️⃣ Schedule a pickup time (or order now)\n4️⃣ Pay securely via M-Pesa, Card, or Cash on Pickup\n5️⃣ Track your order status in real-time\n6️⃣ Pick up and enjoy!\n\nPro tip: Pre-ordering saves time and guarantees availability. Ready to order?',
            'price': 'Smart shopping! I can help you compare prices across vendors. For example:\n\n• Samosa: KSh 15-25 (cheapest at Samosa Palace)\n• Smocha: KSh 120-180 (best value at Smocha King)\n• Nyama Choma: KSh 450-600 (Mama Njeri\'s offers great portions)\n\nWhich item would you like to compare?',
            'rating': 'Our top-rated vendors this week:\n\n🥇 Smocha King - 4.9/5.0 ("Best smocha in town!")\n🥈 Mama Njeri\'s Kitchen - 4.8/5.0 ("Affordable & clean")\n🥉 Samosa Palace - 4.9/5.0 ("Crispy perfection")\n\nAll ratings include food quality, hygiene, and service scores from real customers!',
            'nyama choma': 'Nyama Choma is one of our most popular items! 🍖 You can find it at:\n\n⭐ Mama Njeri\'s Kitchen (4.8/5) - KSh 500\n⭐ Mutura Master (4.8/5) - KSh 550\n\nBoth vendors are open now! Click on any vendor card on the homepage to view their full menu and place an order.',
            'samosa': 'Samosas are a customer favorite! 🥟 Available at:\n\n⭐ Samosa Palace (4.9/5) - KSh 20\n⭐ Mama Njeri\'s Kitchen (4.8/5) - KSh 25\n\nCheck out the vendors section to order fresh, crispy samosas!',
            'smocha': 'Smocha lovers, we got you! 🍟 Best spots:\n\n⭐ Smocha King (4.9/5) - KSh 150\n⭐ Chips Mwitu Zone (4.7/5) - KSh 160\n\nVisit the homepage to browse vendors and place your order!',
            'mandazi': 'Fresh Mandazi available! 🍩 Top vendors:\n\n⭐ Mandazi Corner (4.6/5) - KSh 10\n⭐ Mama Njeri\'s Kitchen (4.8/5) - KSh 15\n\nScroll through our vendor list to order now!',
            'mutura': 'Authentic Mutura! 🌭 Find it at:\n\n⭐ Mutura Master (4.8/5) - KSh 50\n⭐ Mama Njeri\'s Kitchen (4.8/5) - KSh 60\n\nCheck the vendors on the homepage to place your order!',
            'smokies': 'Smokies ready for you! 🌭 Available at:\n\n⭐ Smokie Hub (4.5/5) - KSh 30\n⭐ Mutura Master (4.8/5) - KSh 35\n\nBrowse our vendors to order fresh smokies!',
            'thank': 'You\'re very welcome! I\'m always here to help you find the best street food. Enjoy your meal! 😊',
            'thanks': 'My pleasure! Feel free to ask me anything about vendors, food, or orders anytime. Happy eating! 🍽️'
        };
        
        const lowerMessage = message.toLowerCase();
        let aiResponse = '';
        
        // Check for specific keywords first
        for (let key in responses) {
            if (lowerMessage.includes(key)) {
                aiResponse = responses[key];
                break;
            }
        }
        
        // If no match, generate contextual default response
        if (!aiResponse) {
            const isSwahili = /habari|jambo|saidia|asante|tafadhali|nini|chakula/i.test(message);
            const defaultResponses = isSwahili ? [
                'Samahani, sijaelewa vizuri. Unaweza kuuliza kuhusu:\n\n• Wauza wa chakula\n• Bei na ukadiriaji\n• Jinsi ya kuweka oda\n• Chakula maalum\n\nNisaidie vipi?',
                'Ahsante kwa ujumbe wako! Naweza kukusaidia kupata chakula bora cha mtaani. Unataka nini leo?',
                'Karibu Chuom! Niulize chochote kuhusu wauza, chakula, au oda. Niko hapa kukusaidia!'
            ] : [
                'I\'m here to help! You can ask me about:\n\n• Specific foods (Nyama Choma, Samosa, etc.)\n• Vendor recommendations\n• Prices and ratings\n• How to place orders\n\nWhat would you like to know?',
                'Great question! I can help you find the best street food vendors, compare prices, and place orders. What are you looking for?',
                'Welcome to Chuom! I\'m here to make your street food experience amazing. Try asking about specific dishes, vendors, or ordering!',
                'Looking for something delicious? I can recommend vendors, show you prices, and help you order. What sounds good?'
            ];
            aiResponse = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
        }
        
        messagesContainer.innerHTML += `
            <div style="display: flex; gap: 12px; margin-bottom: 20px;">
                <div style="width: 45px; height: 45px; border-radius: 50%; background: linear-gradient(135deg, #000 0%, #333 100%); display: flex; align-items: center; justify-content: center; padding: 5px; box-shadow: 0 4px 12px rgba(0,0,0,0.2);">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="35" height="35">
                        <path d="M 65 30 Q 75 30 75 40 L 75 60 Q 75 70 65 70 L 40 70 L 40 65 L 63 65 Q 68 65 68 60 L 68 40 Q 68 35 63 35 L 40 35 L 40 30 Z" fill="#fff"/>
                        <circle cx="45" cy="75" r="4" fill="#fff"/>
                        <circle cx="60" cy="75" r="4" fill="#fff"/>
                        <ellipse cx="52" cy="50" rx="8" ry="3" fill="#FFD700" opacity="0.9"/>
                        <circle cx="52" cy="47" r="5" fill="#FF6B6B" opacity="0.9"/>
                    </svg>
                </div>
                <div style="background: white; padding: 12px 16px; border-radius: 18px; max-width: 75%; box-shadow: 0 2px 8px rgba(0,0,0,0.08); line-height: 1.6; font-size: 14px; border: 1px solid #f0f0f0;">
                    ${aiResponse}
                </div>
            </div>
        `;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
}
