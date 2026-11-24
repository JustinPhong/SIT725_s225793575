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

const submitForm = () => {
    let formData = {};
    formData.first_name = $('#first_name').val();
    formData.last_name = $('#last_name').val();
    formData.password = $('#password').val();
    formData.email = $('#email').val();

    console.log("Form Data Submitted: ", formData);
}

const getPets = () => {
    $.get('/api/books',(response) => {
        if(response.statusCode==200){
            console.log(response)
            addCards(response.data);
        }
        else {
            console.log(response)
        }
    })
}

const addCards = (items) => {
    const cardSection = $('#card-section');

    items.forEach((item) => {
        const card = $(`
            <div class="col s12 m6 l4">
                <article class="card">
                    <div class="card-image center-align"></div>
                    <div class="card-content">
                        <h3 class="card-title"></h3>
                        <p></p>
                    </div>
                    <div class="card-action">
                        <button type="button" class="activator btn-flat waves-effect">Read synopsis</button>
                    </div>
                    <div class="card-reveal">
                        <button type="button" class="card-title btn-flat">Close</button>
                        <p></p>
                    </div>
                </article>
            </div>
        `);

        card.find('.card-image').append($('<img>', { src: item.image, alt: 'Cover of ' + item.title }));
        card.find('h3').text(item.title);
        card.find('.card-content p').text(item.genre);
        card.find('.card-reveal p').text(item.description);
        cardSection.append(card);
    });
};

$(document).ready(function(){
    $('.materialboxed').materialbox();
    $('#formSubmit').click(()=>{
        submitForm();
    })
    getPets();
    $('.modal').modal();
  });
