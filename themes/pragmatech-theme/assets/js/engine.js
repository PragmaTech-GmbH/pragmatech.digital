/*
 * Fast Feedback Engine visuals on the course landing page.
 *
 * 1. Hero flow ([data-engine-flow]): changes from a developer and from an AI agent enter the engine.
 *    Passing changes leave on the right and get deployed, failing changes are thrown out below.
 *    The tokens are hidden while they are inside the engine block, so nothing shows its insides.
 * 2. Inspect section ([data-engine-inspect]): hotspots and tabs switch between the six engine parts.
 *    Without JavaScript all six parts stay visible as plain text.
 */
document.addEventListener('DOMContentLoaded', function () {
  initFlow();
  initInspect();
});

function initFlow() {
  var flow = document.querySelector('[data-engine-flow]');
  if (!flow) return;
  var svgNamespace = 'http://www.w3.org/2000/svg';
  var passPaths = {
    developer: 'M180 96C260 96 260 150 330 150L630 150C700 150 700 118 760 118',
    agent: 'M180 204C260 204 260 150 330 150L630 150C700 150 700 118 760 118'
  };
  var failPaths = {
    developer: 'M180 96C260 96 260 150 330 150L470 150C505 150 505 200 505 232L505 286',
    agent: 'M180 204C260 204 260 150 330 150L470 150C505 150 505 200 505 232L505 286'
  };
  var sequence = [
    ['developer', true], ['agent', true], ['developer', false], ['agent', true],
    ['agent', false], ['developer', true], ['agent', true], ['developer', false]
  ];
  var durationSeconds = 5.6;
  var gapSeconds = 0.7;
  var tokenGroup = flow.querySelector('[data-engine-tokens]');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!tokenGroup || reducedMotion) return;

  sequence.forEach(function (entry, index) {
    var source = entry[0];
    var passes = entry[1];
    var pathData = (passes ? passPaths : failPaths)[source];
    var color = passes ? '#34d399' : '#f87171';
    var begin = (index * gapSeconds).toFixed(2) + 's';

    // Find where the path is inside the engine block, to hide the token there.
    var probe = document.createElementNS(svgNamespace, 'path');
    probe.setAttribute('d', pathData);
    var totalLength = probe.getTotalLength();
    var enter = null;
    var exit = null;
    for (var length = 0; length <= totalLength; length += 2) {
      var point = probe.getPointAtLength(length);
      var inside = point.x > 332 && point.x < 628 && point.y > 52 && point.y < 248;
      if (inside && enter === null) enter = length / totalLength;
      if (inside) exit = length / totalLength;
    }
    var hideFrom = Math.max(0.05, enter - 0.01);
    var showAgain = Math.min(0.97, exit + 0.01);
    var middle = (enter + exit) / 2;

    var token = document.createElementNS(svgNamespace, 'g');
    token.setAttribute('fill', '#cbd5e1');
    token.setAttribute('opacity', '0');
    token.innerHTML =
      (source === 'developer'
        ? '<circle r="7"/>'
        : '<rect x="-7" y="-7" width="14" height="14" rx="3" transform="rotate(45)"/>') +
      '<animateMotion dur="' + durationSeconds + 's" begin="' + begin + '" repeatCount="indefinite" path="' + pathData + '" keyPoints="0;1" keyTimes="0;1" calcMode="linear"/>' +
      '<animate attributeName="fill" dur="' + durationSeconds + 's" begin="' + begin + '" repeatCount="indefinite" values="#cbd5e1;#cbd5e1;' + color + ';' + color + '" keyTimes="0;' + middle.toFixed(3) + ';' + (middle + 0.001).toFixed(3) + ';1"/>' +
      '<animate attributeName="opacity" dur="' + durationSeconds + 's" begin="' + begin + '" repeatCount="indefinite" values="0;1;1;0;0;1;1;0" keyTimes="0;.03;' + (hideFrom - 0.001).toFixed(3) + ';' + hideFrom.toFixed(3) + ';' + showAgain.toFixed(3) + ';' + (showAgain + 0.001).toFixed(3) + ';.96;1"/>';
    tokenGroup.appendChild(token);
  });
}

function initInspect() {
  var root = document.querySelector('[data-engine-inspect]');
  if (!root) return;
  var parts = root.querySelectorAll('[data-engine-part]');
  var tabs = root.querySelectorAll('[data-engine-tab]');
  var hotspots = root.querySelectorAll('[data-engine-hotspot]');
  var highlights = root.querySelectorAll('[data-engine-highlight]');
  root.setAttribute('data-engine-ready', '');

  function show(partId) {
    parts.forEach(function (part) {
      part.classList.toggle('hidden', part.getAttribute('data-engine-part') !== partId);
    });
    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-engine-tab') === partId;
      tab.setAttribute('aria-pressed', active ? 'true' : 'false');
      tab.classList.toggle('is-active', active);
    });
    hotspots.forEach(function (hotspot) {
      hotspot.classList.toggle('is-active', hotspot.getAttribute('data-engine-hotspot') === partId);
    });
    highlights.forEach(function (group) {
      group.classList.toggle('is-active', group.getAttribute('data-engine-highlight') === partId);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { show(tab.getAttribute('data-engine-tab')); });
  });
  hotspots.forEach(function (hotspot) {
    hotspot.addEventListener('click', function () { show(hotspot.getAttribute('data-engine-hotspot')); });
    hotspot.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        show(hotspot.getAttribute('data-engine-hotspot'));
      }
    });
  });
  show('1');
}
