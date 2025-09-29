// 1. Import Express
const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON request bodies (for POST)
app.use(express.json());

// 2. In-Memory Data Storage
// Initialize the card collection based on the API response example (image_544413.png)
let cards = [
    { id: 1, suit: "Hearts", value: "Ace" },
    { id: 2, suit: "Spades", value: "King" },
    { id: 3, suit: "Diamonds", value: "Queen" }
];
let nextId = 4; // Start the next ID counter after the initial cards (image_544431.png shows id: 4)

// --- API Endpoints ---

// 3. GET /cards - Retrieve All Cards (Collection Read)
app.get('/cards', (req, res) => {
    console.log('GET /cards requested');
    res.status(200).json(cards);
});

// 4. GET /cards/:id - Retrieve a Specific Card (Resource Read)
app.get('/cards/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const card = cards.find(c => c.id === id);

    if (card) {
        console.log(`GET /cards/${id} found`);
        res.status(200).json(card);
    } else {
        console.log(`GET /cards/${id} not found`);
        res.status(404).json({ message: `Card with ID ${id} not found` });
    }
});

// 5. POST /cards - Add a New Card (Resource Creation)
app.post('/cards', (req, res) => {
    // Expects { "suit": "Clubs", "value": "Jack" } in the body (image_544431.png)
    const { suit, value } = req.body;

    if (!suit || !value) {
        return res.status(400).json({ message: "Missing required fields: suit and value" });
    }

    const newCard = {
        id: nextId++, // Assign the current ID and increment the counter
        suit,
        value
    };

    cards.push(newCard);
    
    console.log('POST /cards created new card:', newCard);
    // Respond with 201 Created status
    res.status(201).json(newCard);
});

// 6. DELETE /cards/:id - Delete a Specific Card (Resource Deletion)
app.delete('/cards/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const cardIndex = cards.findIndex(c => c.id === id);

    if (cardIndex !== -1) {
        // Splice returns an array of the removed elements
        const [removedCard] = cards.splice(cardIndex, 1); 
        
        console.log(`DELETE /cards/${id} removed card`);
        // Respond with 200 OK status
        res.status(200).json({ 
            message: `Card with ID ${id} removed`,
            card: removedCard 
        });
    } else {
        console.log(`DELETE /cards/${id} not found`);
        res.status(404).json({ message: `Card with ID ${id} not found` });
    }
});

// 7. Start the Server
app.listen(port, () => {
    console.log(`\n\n🃏 Card Collection REST API running at http://localhost:${port}`);
    console.log('Available Endpoints:');
    console.log('  GET    /cards');
    console.log('  GET    /cards/:id');
    console.log('  POST   /cards (requires JSON body: { "suit": "...", "value": "..." })');
    console.log('  DELETE /cards/:id\n');
});