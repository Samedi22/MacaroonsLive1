new WOW({
    animateClass: 'animate__animated',
}).init();

document.getElementById('burger').onclick = function () {
    document.getElementById('menu').classList.add('open');
};

document.querySelectorAll('#menu *').forEach((item) => {
    item.onclick = () => {
        document.getElementById('menu').classList.remove('open');
    };
});

let phoneInput = $('#phone');
Inputmask({mask: "99-999-9999"}).mask(phoneInput[0]);

$('#create-order').click(function () {
    let orderWant = $('#order-want');
    let nameInput = $('#name');
    let hasError = false;

    $('.error-input').hide();

    orderWant.css('border-color', '');
    nameInput.css('border-color', '');
    phoneInput.css('border-color', '');

    if (!orderWant.val().trim()) {
        orderWant.next().show();
        hasError = true;
        orderWant.css('border-color', 'red');
    }

    if (!nameInput.val().trim()) {
        nameInput.next().show();
        hasError = true;
        nameInput.css('border-color', 'red');
    }

    if (!phoneInput.val().trim()) {
        phoneInput.next().show();
        hasError = true;
        phoneInput.css('border-color', 'red');
    }

    let loader = $('.loader');
    let orderForm = $('.order-form-wrapper');

    if (!hasError) {
        loader.css('display', 'flex');

        $.ajax({
            method: "POST",
            url: "https://testologia.ru/checkout",
            data: {
                product: orderWant.val(),
                name: nameInput.val(),
                phone: phoneInput.val()
            }
        })
            .done(function (msg) {
                if (Number(msg.success) === 1) {
                    orderForm.addClass('order-complete');

                } else if (Number(msg.success) === 0) {
                    alert("Возникла ошибка при оформлении заказа, позвоните нам и сделайте заказ");
                }
            })
            .fail(function () {
                alert("Ошибка при отправке заказа!");
            })
            .always(function () {
                loader.hide();
            });
    }
});

$('.products-slider').slick({
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    dots: false,

    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }
    ]
});

$('.products-prev').click(function () {
    $('.products-slider').slick('slickPrev');
});

$('.products-next').click(function () {
    $('.products-slider').slick('slickNext');
});

$('.product-image').magnificPopup({
    type:'image',
});