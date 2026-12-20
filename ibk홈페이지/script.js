$(function () {
   $('nav>ul>li').mouseover(function () {
      $(this).find('.sub').stop().slideDown()
   })
   $('nav>ul>li').mouseout(function () {
      $('.sub').stop().slideUp()
   })

$('.ln>ul>li').hover(function () {
      $(this).find('.sub').stop().slideDown()
   
},
   function () {
      $(this).find('.sub').stop().slideUp()
        }
)

   let i =0;
   function slide() {
      if (i<2) {
         i++;
      } else {
         i=0
      }
      $('.slide ul').animate({left:i*-100+'%'},1000)
       $('.slide li').removeClass('active').eq(i).addClass('active');
       //슬라이드가 바뀔 때마다 글자 애니메이션이 초기화되고 다시 실행
   }
   setInterval(slide,5000)

})
   // [추가] 유튜브 영상을 깔끔한 새 팝업창으로 띄우는 함수
function openVideo(url) {
   window.open(url, 'youtubePopup', 'width=800,height=450,scrollbars=no,resizable=yes');
}