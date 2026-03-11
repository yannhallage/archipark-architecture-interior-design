/* -----------------------------------------------------------------------------



File:           JS Core
Version:        1.0
Last change:    00/00/00 
-------------------------------------------------------------------------------- */
(function() {

	"use strict";

	var Itsource = {
		init: function() {
			this.Basic.init();  
		},

		Basic: {
			init: function() {

				this.preloader();
				this.Animation();
				this.BackgroundImage();
				this.MobileStickyMenu();
				this.Arc6SkillProgress();
				this.Arc6ServiceSlider(); 
				this.Arc6CounterUp();
				this.Arc6TestSlider(); 
				this.Arc6Tilt();
				this.Arc6BrandSlider();
				this.Arc6VideoPopup();

			},
			preloader: function (){
				jQuery(window).on('load', function(){
					jQuery('#preloader').fadeOut('slow',function(){jQuery(this).remove();});
				});
			},
			BackgroundImage: function (){
				$('[data-background]').each(function() {
					$(this).css('background-image', 'url('+ $(this).attr('data-background') + ')');
				});
			},
			Animation: function (){
				if($('.wow').length){
					var wow = new WOW(
					{
						boxClass:     'wow',
						animateClass: 'animated',
						offset:       0,
						mobile:       true,
						live:         true
					}
					);
					wow.init();
				}
			},
			Arc6SkillProgress: function (){
				if ($(".progress-bar").length) {
					var $progress_bar = $('.progress-bar');
					$progress_bar.appear();
					$(document.body).on('appear', '.progress-bar', function() {
						var current_item = $(this);
						if (!current_item.hasClass('appeared')) {
							var percent = current_item.data('percent');
							current_item.css('width', percent + '%').addClass('appeared').parent().append('<span>' + percent + '%' + '</span>');
						}
						
					});
				};
			},
			Arc6ServiceSlider: function (){
				$(".arc6-service-slider").owlCarousel({
					loop: true,
					margin: 10,
					dotsEach: true,
					responsive:{
						0:{
							items:1
						},
						600:{
							items:2
						},
						1000:{
							items:3
						}
					}
				});
			},
			Arc6CounterUp: function (){
				$('.arc6-counterup').counterUp({
					time: 1000,
				});
			}, 
			Arc6TestSlider: function (){
				$(".arc6-test-slider").owlCarousel({
					loop: true,
					margin: 10,
					items: 1,
					dotsEach: true,
				});
			}, 
			Arc6Tilt: function(){
				$('.arc6-triangle-object').tilt();
			}, 

			Arc6BrandSlider: function (){
				$(".arc6-brand-list").owlCarousel({
					loop: true,
					items: 5, 
					margin: 100,
					autoplay: true,
					autoplaySpeed: 1500,
					responsive: {
						0: {
							items: 3,
						},
						768: {
							items: 4,
						},
						992: {
							items: 5
						}
					}
				});
			},

			MobileStickyMenu: function (){
				jQuery(window).on('scroll', function() {
					if (jQuery(window).scrollTop() > 250) {
						jQuery('.main-header-area').addClass('sticky-on')
					} else {
						jQuery('.main-header-area').removeClass('sticky-on')
					}
				})
				$('.str-open_mobile_menu').on("click", function() {
					$('.str-mobile_menu_wrap').toggleClass("mobile_menu_on");
				});
				$('.str-open_mobile_menu').on('click', function () {
					$('body').toggleClass('mobile_menu_overlay_on');
				});
				if($('.str-mobile_menu li.dropdown ul').length){
					$('.str-mobile_menu li.dropdown').append('<div class="dropdown-btn"><span class="fa fa-angle-down"></span></div>');
					$('.str-mobile_menu li.dropdown .dropdown-btn').on('click', function() {
						$(this).prev('ul').slideToggle(500);
					});
				}
			},

			Arc6VideoPopup: function (){
				$(".arc6-play-btn").magnificPopup({
					type: "iframe", 
					iframe: {
						patterns: {
						  youtube: {
							index: 'youtube.com/',
							id: 'v=', 
							src: 'https://www.youtube.com/embed/%id%?autoplay=1'
						  },

						  vimeo: {
							index: 'vimeo.com/',
							id: '/',
							src: '//player.vimeo.com/video/%id%?autoplay=1'
						  },

						  gmaps: {
							index: '//maps.google.',
							src: '%id%&output=embed'
						  }
					  
						},
						srcAction: 'iframe_src',
					  }
				})
			}
		}
	}
	jQuery(document).ready(function (){
		Itsource.init();
	});

})();