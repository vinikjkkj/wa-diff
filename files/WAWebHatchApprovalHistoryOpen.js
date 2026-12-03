__d(
  "WAWebHatchApprovalHistoryOpen",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = !1;
    function l() {
      e = !0;
    }
    function s() {
      e = !1;
    }
    function u() {
      var t = e;
      return ((e = !1), t);
    }
    ((i.markHatchApprovalHistoryOpenFromChat = l),
      (i.clearHatchApprovalHistoryOpenFromChat = s),
      (i.takeHatchApprovalHistoryOpenFromChat = u));
  },
  66,
);
