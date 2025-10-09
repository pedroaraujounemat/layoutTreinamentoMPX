$(document).ready(function () {
  $(".acesso-rapido-slider").slick({
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 3, // 4 slides em telas grandes
    slidesToScroll: 1, // Sempre rolar 1 por vez
    prevArrow:
      '<button type="button" class="slick-prev"><i class="bi bi-chevron-left"></i></button>',
    nextArrow:
      '<button type="button" class="slick-next"><i class="bi bi-chevron-right"></i></button>',
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1, 
          slidesToScroll: 1,
        },
      },
    ],
  });
});
