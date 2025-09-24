var $swiperSelector = $('.swiper-container');

$swiperSelector.each(function(index) {
    var $this = $(this);
    $this.addClass('swiper-slider-' + index);

    var dragSize = $this.data('drag-size') ? $this.data('drag-size') : 25;
    var freeMode = $this.data('free-mode') ? $this.data('free-mode') : false;
    var loop = $this.data('loop') ? $this.data('loop') : false;
    var slidesDesktop = $this.data('slides-desktop') ? $this.data('slides-desktop') : 5;
    var slidesMobile = $this.data('slides-mobile') ? $this.data('slides-mobile') : 1;
    var spaceBetween = $this.data('space-between') ? $this.data('space-between'): 0;

    var swiper = new Swiper('.swiper-slider-' + index, {
        direction: 'horizontal',
        loop: loop,
        freeMode: freeMode,
        spaceBetween: spaceBetween,
        breakpoints: {
            1920: {
                slidesPerView: slidesDesktop
            },
            1400: { // от 1400px и выше
                slidesPerView: 4.5
            },
            1200: { // от 1200 до 1399px
                slidesPerView: 4
            },
            992: {
                slidesPerView: 3
            },
            768: {
                slidesPerView: 2.5
            },
            576: {
                slidesPerView: 1.5
            },
            320: {
                slidesPerView: slidesMobile
            }
        },
        scrollbar: {
            el: '.swiper-scrollbar',
            draggable: true,
            dragSize: dragSize
        }
    });
});

var $swiperSelector2 = $('.swiper-container2');

$swiperSelector2.each(function(index) {
    var $this = $(this);
    $this.addClass('swiper-slider2-' + index);

    var dragSize = $this.data('drag-size') ? $this.data('drag-size') : 25;
    var freeMode = $this.data('free-mode') ? $this.data('free-mode') : false;
    var loop = $this.data('loop') ? $this.data('loop') : false;
    var slidesDesktop = $this.data('slides-desktop') ? $this.data('slides-desktop') : 4;
    var slidesMobile = $this.data('slides-mobile') ? $this.data('slides-mobile') : 1;
    var spaceBetween = $this.data('space-between') ? $this.data('space-between'): 0;

    var swiper = new Swiper('.swiper-slider2-' + index, {
        direction: 'horizontal',
        loop: loop,
        freeMode: freeMode,
        spaceBetween: spaceBetween,
        breakpoints: {
            1920: {
                slidesPerView: 3.5
            },
            1400: { // от 1400px и выше
                slidesPerView: 3.5
            },
            1200: { // от 1200 до 1399px
                slidesPerView: 3.5
            },
            992: {
                slidesPerView: 2.5
            },
            768: {
                slidesPerView: 2
            },
            576: {
                slidesPerView: 1
            },
            320: {
                slidesPerView: slidesMobile
            }
        },
        scrollbar: {
            el: '.swiper-scrollbar2',
            draggable: true,
            dragSize: dragSize
        }
    });
});

$(function(){
    var swiper3 = null;

    $('.swiper-container3').each(function(index) {
        var $this = $(this);
        $this.addClass('swiper-slider3-' + index);

        var dragSize = $this.data('drag-size') ? $this.data('drag-size') : 25;
        var freeMode = $this.data('free-mode') ? $this.data('free-mode') : false;
        var loop = $this.data('loop') ? $this.data('loop') : false;
        var spaceBetween = $this.data('space-between') ? $this.data('space-between') : 0;

        var scrollbarEl = $this.find('.swiper-scrollbar3')[0]
            || $this.closest('.slider3').find('.swiper-scrollbar3')[0]
            || document.querySelector('.swiper-scrollbar3');

        swiper3 = new Swiper('.swiper-slider3-' + index, {
            direction: 'horizontal',
            loop: loop,
            freeMode: freeMode,
            spaceBetween: spaceBetween,
            breakpoints: {
                1920: { slidesPerView: 4 },
                1400: { slidesPerView: 3.5 },
                1200: { slidesPerView: 2.5 },
                992:  { slidesPerView: 2 },
                768:  { slidesPerView: 2 },
                576:  { slidesPerView: 1.2 },
                320:  { slidesPerView: 1 }
            },
            scrollbar: {
                el: scrollbarEl,
                draggable: true,
                dragSize: dragSize
            },
            on: {
                init: function() { console.log('swiper3 initialized', this); }
            }
        });
    });

    function updateSwiper3() {
        setTimeout(function(){
            if (swiper3 && typeof swiper3.update === 'function') {
                swiper3.update();
            }
        }, 40); // 20-80 ms обычно достаточно
    }

    [1,2,3,4].forEach(function(i){
        var more = document.getElementById('more-details' + i);
        var card = document.getElementById('card' + i);
        var open = document.getElementById('open-card' + i);
        var cross = document.getElementById('cross' + i);

        if (!more || !card || !open || !cross) {
            console.warn('Missing element(s) for card', i, { more, card, open, cross });
            return;
        }

        more.addEventListener('click', function(){
            card.style.display = 'none';
            open.style.display = 'block';     // лучше block, не inline
            updateSwiper3();
        });

        cross.addEventListener('click', function(){
            card.style.display = 'block';
            open.style.display = 'none';
            updateSwiper3();
        });
    });
});
