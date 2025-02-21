document.addEventListener("DOMContentLoaded", function() {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    new Glider(document.querySelector('.glider'), {
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: '.glider__indicator',
        arrows: {
            prev: '.glider-prev',
            next: '.glider-next'
        },
        draggable: isTouchDevice, 
        responsive: [
            {
                breakpoint: 399,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2
                }
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3
                }
            }
        ]
    });
});
