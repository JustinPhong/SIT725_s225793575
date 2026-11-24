var express = require("express")
var app = express()
var port = process.env.port || 3004
const mongoose = require('mongoose');
// Middleware
app.use(express.static(__dirname + '/public'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// 2. Define your schema and model
const BookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 3
    },
    genre: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        maxlength: 1000
    }
});

const cardList = [
    {
        title: 'Sweet Evil',
        genre: 'Sweet',
        image: 'images/sweet-evil.jpg',
        description: `This is the reality for sons and daughters of fallen angels.
Tenderhearted Southern girl Anna Whitt was born with the sixth sense to see and feel emotions of other people. She's aware of a struggle within herself, an inexplicable pull toward danger, but it isn't until she turns sixteen and meets the alluring Kaidan Rowe that she discovers her terrifying heritage and her willpower is put to the test. He's the boy your daddy warned you about. If only someone had warned Anna.`
    },
    {
        title: 'All My Friends Are Dead',
        genre: 'Humor',
        image: 'images/all-my-friends-are-dead.jpg',
        description: `This witty and captivating tale offers a delightful primer for laughing at the If you're a dinosaur, all your friends are dead. If you're a pirate, all your friends have scurvy. If you're a tree, all your friends are end tables. Showcasing the downside of being everything from a clown to a cassette tape to a zombie, each page of this illustrated humor book is laugh-out-loud funny. Simple yet effective comic-style imagery and short, hilarious quips come together to create an amusing adventure through a range of unique grievances and wide-eyed dilemmas, from the sock whose only friends have gone missing to the houseplant whose friends are being slowly killed by irresponsible plant owners (like you). Cute and dark all at once, this children's book for adults presents endlessly entertaining stories about life and existential predicaments.`
    },
    {
        title: 'The Christmas Book',
        genre: 'Childrens',
        image: 'images/the-christmas-book.jpg',
        description: `It was Christmas Eve in the little farmhouse. The air was full of good smells of spices and jam and hot cocoa. No one was expecting any presents, but there would be leaf bread, and cookies, and Grandmother’s embroidered tablecloth, and they would all do what they could to make the Yuletide bright.`
    }
];

const Book = mongoose.model('Book', BookSchema);
// 3. REST API route
app.get('/api/books', async (req, res) => {
    const books = await Book.find({});
    res.json({ statusCode: 200, data: books, message: 'Success' });
});

app.post('/api/books', async (req, res) => {
    try {
        // Allowlist: only keep fields we expect
        const { title, image, genre, description } = req.body;
        const book = new Book({
            title, image, genre,
            description
        });
        await book.save(); // schema validation runs here
        res.status(201).json({
            statusCode: 201,
            message: "Book created successfully",
            data: book
        });
    } catch (err) {
        res.status(400).json({
            statusCode: 400,
            message: err.message
        });
    }
});

const createCollection = async (collectionName) => {
    try {
        await client.connect();

        bookCollection = client
            .db("BookDB")
            .collection(collectionName);

        console.log("MongoDB Connected");
    } catch (err) {
        console.error("DB Error:", err);
        process.exit(1);
    }
};

async function startServer() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/bookDB');
        console.log('Connected to MongoDB');

        if (!(await Book.exists({}))) {
            await Book.insertMany(cardList);
            console.log('Sample books inserted');
        }

        app.listen(port, () => {
            console.log(`App listening on port ${port}`);
        });
    } catch (err) {
        console.error('Server startup failed:', err.message);
        process.exit(1);
    }
}

startServer();