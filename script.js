$(function () {
   $('nav>ul>li').hover(function () {
      $('.sub').stop().slideDown()
   },
   function () {
      $('.sub').stop().slideUp()

 }
)

let i =0;
function slide() {
   if (i<2) {
      i++;
   } else {
      i=0
   }
   $('.slide ul').animate({top:i*-100+'%'},1000)
   $('.slide li').removeClass('fadeIn').eq(i).addClass('fadeIn')
}
setInterval(slide,5000)

let t =0;
$('.tabmenu>li').click(function () {
   $('.tabmenu>li').removeClass('on');
   $(this).addClass('on');
   t = $(this).index();
   $('.tab').fadeOut();
   $('.tab').eq(t).fadeIn();

   $('.tabmenu>li').click(function () {
      $(this).addClass('on').siblings().removeClass('on')
      return false;
   })
})

$('.fml').click(function () {
   $('.popup').show();
   return false;
})
$('.btn1').click(function () {
   $('.popup').hide();
   return false;
})

$('.pp').click(function () {
   $('.pop').show();
   return false;
});
$('.btn').click(function () {
   $('.pop').hide();
   return false;
});


})