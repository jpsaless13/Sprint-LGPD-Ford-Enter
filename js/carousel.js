
//carousel

//Array storage class
let carouselArr = [];


//class Carousel
class Carousel {

    constructor(image, title, link) {
        this._image = image;
        this._title = title;
        this._link = link;
    }



    static Start(arr) {

        if (arr) {

            carouselArr = arr;
            Carousel.moveItems(0);

            if (arr.length > 0) {
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function () { Carousel.Next(); }, 5000);
            }

        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static Next() {
        Carousel._sequence++;
        if (Carousel._sequence >= carouselArr.length) {
            Carousel._sequence = 0;
        }
        Carousel.moveItems(Carousel._sequence);
    }

    static moveItems(currentIndex) {
        const currentItem = carouselArr[currentIndex];
        const imageHtml = document.createElement("img");
        const titleHtml = document.createElement('h3');
        const link = document.createElement('a');
        const containerCarousel = document.getElementById('carousel');
        const containerTitle = document.getElementById('carousel-title');



        const backImg = document.getElementById('current-carousel');

        if (backImg) {
            backImg.remove();
        }

        containerTitle.innerHTML = '';

        

        imageHtml.src = currentItem._image;
        link.href = currentItem._link;
        titleHtml.textContent = currentItem._title;
        link.id = 'current-carousel'

        link.appendChild(imageHtml);


        containerCarousel.appendChild(link);
        containerTitle.appendChild(titleHtml);

        console.log(currentItem._image);

    }

    static prevButton (){
        Carousel._sequence--;
        if( Carousel._sequence < 0){
             Carousel._sequence = carouselArr.length -1;
        }
        Carousel.moveItems( Carousel._sequence);
    }


     static nextButton (){
        Carousel._sequence++;
        if( Carousel._sequence >= carouselArr.length){
             Carousel._sequence = 0;
        }
        Carousel.moveItems( Carousel._sequence);
    }

};


