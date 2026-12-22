__d(
  "WAWebHatchInteractionQPLChatVisibility",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set();
    function l(t) {
      e.add(t.toString());
    }
    function s(t) {
      e.delete(t.toString());
    }
    function u(t) {
      return e.has(t.toString());
    }
    ((i.showHatchInteractionChat = l),
      (i.hideHatchInteractionChat = s),
      (i.isHatchInteractionChatVisible = u));
  },
  66,
);
