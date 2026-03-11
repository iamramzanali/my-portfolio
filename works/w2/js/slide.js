$(function() {
	setInterval(function () {
		var index = $('.group_image').index($('.group_image.isCurrent')),
		next = index + 1;
		if (next === $('.group_image').length) {
			next = 0;
		}
		$('.group_image.isCurrent').removeClass('isCurrent');
		$('.group_image').eq(next).addClass('isCurrent');
	}, 3500);
	$('.group_image').eq(0).addClass('isCurrent');
});