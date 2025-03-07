document.addEventListener("DOMContentLoaded", function() {
    new Glider(document.querySelector('.glider'), {
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: '.glider__indicator',
        arrows: {
          prev: '.glider-prev',
          next: '.glider-next'
        },
        responsive: [
            {
                breakpoint: 399,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2
                }
            },{
                breakpoint: 1061,
                settings: {
                    slidesToShow: 5,
                    slidesToScroll: 5
                }
              }
        ]  
      });
});
