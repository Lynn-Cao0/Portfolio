// Category filter for the project grid on the home page.
// The buttons are hidden in the HTML and shown here, so without JavaScript
// the page simply shows every project.
(function () {
  var bar = document.querySelector('.filters');
  var grid = document.querySelector('.card-grid');
  if (!bar || !grid) return;

  var buttons = bar.querySelectorAll('.filter');
  var cards = grid.querySelectorAll('.card');
  var status = document.getElementById('filter-status');

  function apply(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-tag') === filter;
      card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-filter') === filter));
    });
    if (status) {
      status.textContent = filter === 'all'
        ? 'Showing all ' + shown + ' projects'
        : 'Showing ' + shown + ' ' + (shown === 1 ? 'project' : 'projects') + ' in ' + filter;
    }
  }

  bar.hidden = false;
  bar.addEventListener('click', function (event) {
    var button = event.target.closest('.filter');
    if (button) apply(button.getAttribute('data-filter'));
  });
})();
