//= require ../lib/_jquery

;(function () {
  'use strict';

  $(init);

  function tooltips($elements) {
    $elements.each(function() {
      const $link = $(this);
      const ref = $link.attr('href');

      $link.addClass('ref-link');

      const validRef = ref && ref.startsWith('#') && ref.length > 1;

      const target = validRef
        ? document.getElementById(ref.substring(1))
        : null;

      const tooltipText = target
        ? $(target).parent().next().text().trim()
        : '';

      if (tooltipText.length > 0) {
        $link.addClass('tooltip').attr('data-text', tooltipText);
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
