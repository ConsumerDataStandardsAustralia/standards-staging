//= require ../lib/_jquery

;(function () {
  'use strict';

  $(init);

  function tooltips($elements) {
    $elements.each(function() {
      var $link = $(this);
      var ref = $link.attr('href');

      $link.addClass('ref-link');

      var target = ref ? document.getElementById(ref.substring(1)) : null;
      var tooltip_text = target ? $(target).parent().next().text() : '';

      if (tooltip_text.trim().length > 0) {
        $link.addClass('tooltip').attr('data-text', tooltip_text);
      } else {
        $link.removeClass('tooltip').removeAttr('data-text');
      }
    });
  }

  function init() {

    tooltips($('a[href^="#nref-"]'));
    tooltips($('a[href^="#iref-"]'));

  }
})();
