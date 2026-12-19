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
	// (https://web3forms.com) instead of a server-side script. The access key
	// only identifies which inbox receives the messages; it is meant to be
	// public, so it is safe to keep it here.
	var WEB3FORMS_ACCESS_KEY = '5437f2e5-9821-4978-b910-e23fc390a85f';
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

		var showError = function() {
			$('#form-status').html(
				"<div class='alert alert-danger'>Sorry, your message could not be sent. Please try again, or email us at " +
				"<a href='mailto:" + CONTACT_EMAIL + "'>" + CONTACT_EMAIL + "</a>.</div>"
			);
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

				// hCaptcha is enabled for this form in the Web3Forms dashboard, so every
				// submission must carry the token the captcha widget puts in the form.
				var captchaToken = $form.find("[name='h-captcha-response']").val();
				if (!captchaToken) {
					showCaptchaReminder();
					return false;
				}

				$('#form-status').empty();
				$submit.prop('disabled', true);

				$.ajax({
					type: "POST",
					url: "https://api.web3forms.com/submit",
					contentType: "application/json",
					dataType: "json",
					data: JSON.stringify({
						access_key: WEB3FORMS_ACCESS_KEY,
						subject: "Contact Form Sopot",
						name: $form.find("[name='name']").val(),
						email: $form.find("[name='email']").val(),
						phone: $form.find("[name='phone']").val(),
						message: $form.find("[name='message']").val(),
						"h-captcha-response": captchaToken
					})
				}).done(function(response) {
					if (response && response.success) {
						showThanks(form);
					} else {
						sendFailed();
					}
				}).fail(sendFailed);

				function sendFailed() {
					$submit.prop('disabled', false);
					showError();
					// A captcha token can only be used once, so ask for a fresh one.
					if (window.hcaptcha) {
						window.hcaptcha.reset();
					}
				}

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