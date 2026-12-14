/* Tidewell: the illustrative model behind every number on the page.
   ILLUSTRATIVE ONLY. A fictional spot ("Example Cove") on an invented spring day.
   Round, consistent numbers that show the product's logic, not measurements. */
(function () {
  'use strict';
  var P = 12.42;          // hours, semi-diurnal period
  var HW = 6.1667;        // first high water 06:10
  var MEAN = 2.6, AMP = 1.9;
  var TAU = Math.PI * 2;

  function tide(t) { return MEAN + AMP * Math.cos(TAU * (t - HW) / P); }
  // + when flooding (rising), - when ebbing
  function flow(t) { return -Math.sin(TAU * (t - HW) / P); }
  function rate(t) { return Math.round(1.3 * Math.abs(flow(t)) * 10) / 10; }
  function temp(t) {
    // shallows warm a little in the afternoon sun at low water
    var warm = 0.6 * Math.exp(-Math.pow((t - 14) / 2.6, 2));
    return Math.round((9.8 + warm) * 10) / 10;
  }
  function waves(t) {
    var s = Math.min(1, Math.max(0, (t - 10) / 7));
    s = s * s * (3 - 2 * s);
    return Math.round((0.3 + 0.35 * s) * 10) / 10;
  }
  function period(t) { return t < 12 ? 7 : 6; }

  var highs = [HW, HW + P];           // 06:10, 18:35
  var lows = [HW - P / 2, HW + P / 2, HW + 1.5 * P]; // ~00:00, 12:23, 24:35

  function nearestHW(t) { return Math.abs(t - highs[0]) <= Math.abs(t - highs[1]) ? highs[0] : highs[1]; }

  function clock(t) {
    t = ((t % 24) + 24) % 24;
    var m = Math.round(t * 60);
    var h = Math.floor(m / 60) % 24, mm = m % 60;
    return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm;
  }
  function dur(hours) {
    var m = Math.round(Math.abs(hours) * 60);
    var h = Math.floor(m / 60), mm = m % 60;
    if (h && mm) return h + ' h ' + mm + ' min';
    if (h) return h + ' h';
    return mm + ' min';
  }

  function state(t) {
    var r = 1.3 * Math.abs(flow(t));
    var hw = nearestHW(t);
    var lw = lows.reduce(function (a, b) { return Math.abs(t - a) < Math.abs(t - b) ? a : b; });
    var dHW = t - hw, dLW = t - lw;
    if (r < 0.25) {
      return Math.abs(dHW) < Math.abs(dLW) ? 'Slack, around high water' : 'Slack, around low water';
    }
    if (flow(t) > 0) {
      var nextHW = highs.filter(function (h) { return h > t; })[0];
      return 'Flooding, ' + dur(nextHW - t) + ' before high water';
    }
    var nextLW = lows.filter(function (l) { return l > t; })[0];
    return 'Ebbing, ' + dur(nextLW - t) + ' before low water';
  }

  // hazards: what was reported, and when
  var JELLY_AT = 7 + 10 / 60;  // 07:10
  var WQ_UNTIL = 14;           // pollution-risk notice in force until 14:00
  function jelly(t) { return t >= JELLY_AT ? '1 report: moon jellyfish near the buoy, 07:10' : 'No reports yet today'; }
  function wq(t) { return t < WQ_UNTIL ? 'Pollution-risk notice after overnight rain, until 14:00' : 'No alerts. Notice lifted at 14:00'; }

  window.TW = {
    P: P, HW: HW, highs: highs, lows: lows,
    tide: tide, flow: flow, rate: rate, temp: temp, waves: waves, period: period,
    state: state, clock: clock, dur: dur, nearestHW: nearestHW,
    JELLY_AT: JELLY_AT, WQ_UNTIL: WQ_UNTIL, jelly: jelly, wq: wq,
    SUNRISE: 6 + 20 / 60, SUNSET: 19 + 40 / 60,
    // shared state between the hero and later sections
    now: 7 + 40 / 60,
    listeners: [],
    set: function (t) { this.now = t; this.listeners.forEach(function (f) { f(t); }); },
    on: function (f) { this.listeners.push(f); }
  };
})();
