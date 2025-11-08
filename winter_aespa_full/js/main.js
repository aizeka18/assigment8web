
// main.js - interactivity for the Winter fan site

// small helper to set up handlers after DOM ready
$(function(){

  // Gallery filter
  $('.filter-btn').on('click', function(){
    var filter = $(this).data('filter');
    if(filter === 'all'){
      $('.gallery-item').show(200);
    } else {
      $('.gallery-item').hide(150).filter('[data-category="'+filter+'"]').show(250);
    }
    // jQuery effect for active button
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
  });

  // View image in modal
  $('.view-image').on('click', function(){
    var src = $(this).data('src');
    var title = $(this).data('title');
    $('#imgModalSrc').attr('src', src);
    $('#imgModalTitle').text(title);
    $('#imgModal').modal('show');
  });

  // Simple form validation and feedback (bootstrap constraint validation)
  var form = document.getElementById('fanForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if(!form.checkValidity()){
        form.classList.add('was-validated');
        $('#formAlert').removeClass().addClass('alert alert-danger').text('Please fix the errors and try again.').fadeIn(200).delay(2500).fadeOut(400);
        return;
      }
      // Simulate successful submission with jQuery animation
      var name = $('#fullName').val();
      $('#formAlert').removeClass().addClass('alert alert-success').text('Спасибо, '+name+'! Your message was sent.').fadeIn(200).delay(2500).fadeOut(400);
      form.reset();
      form.classList.remove('was-validated');
    });
  }

  // Small nav hover effect
  $('.nav-link').on('mouseenter', function(){ $(this).fadeTo(120,0.7); }).on('mouseleave', function(){ $(this).fadeTo(120,1); });

});
