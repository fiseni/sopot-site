;(function () {
	
	'use strict';



	var isMobile = {
		Android: function() {
			return navigator.userAgent.match(/Android/i);
		},
			BlackBerry: function() {
			return navigator.userAgent.match(/BlackBerry/i);
		},
			iOS: function() {
			return navigator.userAgent.match(/iPhone|iPad|iPod/i);
		},
			Opera: function() {
			return navigator.userAgent.match(/Opera Mini/i);
		},
			Windows: function() {
			return navigator.userAgent.match(/IEMobile/i);
		},
			any: function() {
			return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
		}
	};

	var fullHeight = function() {

		$('.js-fullheight').css('height', $(window).height());
		$(window).resize(function(){
			$('.js-fullheight').css('height', $(window).height());
		});
	};
	
	// var fullHeight = function() {

		// if ( !isMobile.any() ) {
			// $('.js-fullheight').css('height', $(window).height());
			// $(window).resize(function(){
				// $('.js-fullheight').css('height', $(window).height());
			// });
		// }
	// };

	// Animations

	var contentWayPoint = function() {
		var i = 0;
		$('.animate-box').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('animated') ) {
				
				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function(){

					$('body .animate-box.item-animate').each(function(k){
						var el = $(this);
						setTimeout( function () {
							var effect = el.data('animate-effect');
							if ( effect === 'fadeIn') {
								el.addClass('fadeIn animated');
							} else if ( effect === 'fadeInLeft') {
								el.addClass('fadeInLeft animated');
							} else if ( effect === 'fadeInRight') {
								el.addClass('fadeInRight animated');
							} else {
								el.addClass('fadeInUp animated');
							}

							el.removeClass('item-animate');
						},  k * 200 );
					});
					
				}, 100);
				
			}

		} , { offset: '85%' } );
	};


	var burgerMenu = function() {

		$('.js-fh5co-nav-toggle').on('click', function(event){
			event.preventDefault();
			var $this = $(this);

			if ($('body').hasClass('offcanvas')) {
				$this.removeClass('active');
				$('body').removeClass('offcanvas');	
			} else {
				$this.addClass('active');
				$('body').addClass('offcanvas');	
			}
		});



	};

	// Click outside of offcanvass
	var mobileMenuOutsideClick = function() {

		$(document).click(function (e) {
	    var container = $("#fh5co-aside, .js-fh5co-nav-toggle");
	    if (!container.is(e.target) && container.has(e.target).length === 0) {

	    	if ( $('body').hasClass('offcanvas') ) {

    			$('body').removeClass('offcanvas');
    			$('.js-fh5co-nav-toggle').removeClass('active');
			
	    	}
	    	
	    }
		});

		$(window).scroll(function(){
			if ( $('body').hasClass('offcanvas') ) {

    			$('body').removeClass('offcanvas');
    			$('.js-fh5co-nav-toggle').removeClass('active');
			
	    	}
		});

	};

	var sliderMain = function() {
		
	  	$('#fh5co-hero .flexslider').flexslider({
			animation: "fade",
			slideshowSpeed: 5000,
			directionNav: true,
			start: function(){
				setTimeout(function(){
					$('.slider-text').removeClass('animated fadeInUp');
					$('.flex-active-slide').find('.slider-text').addClass('animated fadeInUp');
				}, 500);
			},
			before: function(){
				setTimeout(function(){
					$('.slider-text').removeClass('animated fadeInUp');
					$('.flex-active-slide').find('.slider-text').addClass('animated fadeInUp');
				}, 500);
			}

	  	});

	};

	// Contact form.
	// The site is fully static, so messages are delivered through Web3Forms
	// (https://web3forms.com) instead of a server-side script. The form itself,
	// including its access key, lives in the contact pages; this only sends it
	// without leaving the page and reports the outcome.
	var CONTACT_EMAIL = 'contact@sopot.com.mk';

	var contactForm = function() {
		var $contactForm = $("form[name='contact--form']");
		if ($contactForm.length === 0) {
			return;
		}

		var showThanks = function(form) {
			$(form).html("<div id='message'></div>");
			$('#message').html("<p>Thank you for contacting us. We will get back to you soon!</p>");
		};

		// reason: the explanation returned by Web3Forms, when there is one.
		var showError = function(reason) {
			var $alert = $("<div class='alert alert-danger'></div>");
			$alert.append(document.createTextNode("Sorry, your message could not be sent" + (reason ? " (" + reason + ")" : "") + ". Please try again, or email us at "));
			$alert.append($("<a></a>").attr('href', 'mailto:' + CONTACT_EMAIL).text(CONTACT_EMAIL));
			$alert.append(document.createTextNode("."));
			$('#form-status').empty().append($alert);
		};

		var showCaptchaReminder = function() {
			$('#form-status').html("<div class='alert alert-warning'>Please tick the captcha checkbox before sending.</div>");
		};

		$contactForm.validate({
			rules: {

				name: "required",
				message: "required",
				email: {
					required: true,
					email: true
				},
			},
			messages: {
				name: "Please enter your name",
				message: "Please enter your message",
				email: "Please enter a valid email address",
			},
			submitHandler: function(form) {
				var $form = $(form);
				var $submit = $form.find("input[type='submit']");
				var data = {};

				// Collect every field of the form, including the access key and the
				// token the captcha widget adds, as a plain object.
				$.each($form.serializeArray(), function(i, field) {
					data[field.name] = field.value;
				});

				// hCaptcha is enabled for this form in the Web3Forms dashboard, so a
				// submission without the captcha token is always rejected.
				if (!data['h-captcha-response']) {
					showCaptchaReminder();
					return false;
				}

				$('#form-status').empty();
				$submit.prop('disabled', true);

				var sendFailed = function(response) {
					var reason = response && ((response.body && response.body.message) || response.message || response.error);
					if (window.console) {
						console.error('Contact form was rejected:', response);
					}
					$submit.prop('disabled', false);
					showError(reason);
					// A captcha token can only be used once, so ask for a fresh one.
					if (window.hcaptcha) {
						window.hcaptcha.reset();
					}
				};

				$.ajax({
					type: "POST",
					url: $form.attr('action'),
					contentType: "application/json",
					dataType: "json",
					data: JSON.stringify(data)
				}).done(function(response) {
					if (response && response.success) {
						showThanks(form);
					} else {
						sendFailed(response);
					}
				}).fail(function(xhr) {
					sendFailed(xhr.responseJSON || { message: xhr.status ? 'error ' + xhr.status : '' });
				});

				return false; // block the normal submit, the form is sent with ajax
			}
		});
	};
	
	// Document on load.
	$(function(){
		fullHeight();
		contentWayPoint();
		burgerMenu();
		mobileMenuOutsideClick();
		sliderMain();
		contactForm();
	});


}());