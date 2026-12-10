__d(
  "MAIBADeferredValidationFollowupRegistry",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map();
    function l(e, t) {
      return e + "_" + t;
    }
    function s(t) {
      return e.get(t);
    }
    function u(t, n) {
      e.set(t, n);
    }
    function c() {
      e.clear();
    }
    ((i.getMAIBADeferredValidationFollowupKey = l),
      (i.getMAIBADeferredValidationFollowupState = s),
      (i.markMAIBADeferredValidationFollowup = u),
      (i.clearMAIBADeferredValidationFollowups = c));
  },
  66,
);
