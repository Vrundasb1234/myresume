$(function(){
  const current = location.pathname.split('/').pop() || 'index.html';
  $('.nav-links a').each(function(){ if($(this).attr('href')===current) $(this).addClass('active'); });
  $('.menu-btn').on('click',function(){ $('.nav-links').toggleClass('open'); });
  $('.nav-links a').on('click',function(){ $('.nav-links').removeClass('open'); });
  $('.theme-btn').on('click',function(){
    $('body').toggleClass('dark');
    const dark=$('body').hasClass('dark');
    $(this).text(dark?'☀ Light':'☾ Dark');
    localStorage.setItem('vrunda-theme',dark?'dark':'light');
  });
  if(localStorage.getItem('vrunda-theme')==='dark'){$('body').addClass('dark');$('.theme-btn').text('☀ Light');}
  const reveal=()=>{$('.reveal').each(function(){if($(this).offset().top<$(window).scrollTop()+$(window).height()-45)$(this).addClass('visible');});};
  reveal(); $(window).on('scroll',reveal);
  $('.bar span').each(function(){const n=$(this).data('level');$(this).css('width',n+'%');});
  $('#contactForm').on('submit',function(e){
    e.preventDefault();
    const name=$('#visitorName').val().trim(), email=$('#visitorEmail').val().trim(), msg=$('#visitorMessage').val().trim();
    if(!name||!email||!msg){$('#formNotice').text('Please complete all fields.').stop(true,true).fadeIn();return;}
    $('#formNotice').text('Thank you, '+name+'! Your message is ready. Connect this form to a backend to receive messages online.').stop(true,true).fadeIn();
    this.reset();
  });
  $('.year').text(new Date().getFullYear());
});
