__d(
  "WAWebEmployeePendingDraftSnapshot",
  ["WAWebChatCollection", "WAWebEmployeePendingActionStore"],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s() {
      var t = new Set();
      e = t;
      var n = function (n) {
          var e, r;
          ((e = (r = n.draftMessage) == null ? void 0 : r.text) != null
            ? e
            : "") !== "" && t.add(n.id.toString());
        },
        r = function () {
          o("WAWebChatCollection").ChatCollection.forEach(n);
        };
      (r(),
        o("WAWebChatCollection").ChatCollection.on("add", n),
        o("WAWebChatCollection").ChatCollection.on("reset", r));
      var a = function () {
          (window.clearTimeout(i),
            o("WAWebChatCollection").ChatCollection.off("add", n),
            o("WAWebChatCollection").ChatCollection.off("reset", r));
        },
        i = window.setTimeout(
          a,
          o("WAWebEmployeePendingActionStore").PENDING_ACTION_TTL_MS,
        );
      return a;
    }
    function u(t) {
      var n;
      return ((n = e) == null ? void 0 : n.has(t.toString())) === !0;
    }
    ((l.startDraftSnapshot = s), (l.hadDraftBeforeLink = u));
  },
  98,
);
