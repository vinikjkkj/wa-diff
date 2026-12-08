__d(
  "WAWebChatLockChangeSort",
  ["WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 5,
      c = new WeakSet(),
      d = new WeakMap();
    function m(e) {
      c.add(e);
    }
    function p(e) {
      c.delete(e);
    }
    function _(e, t) {
      var n = d.get(e);
      if (n != null) {
        n.add(t);
        return;
      }
      var r = new Set([t]);
      (d.set(e, r),
        e.on("change:isLocked", function (t) {
          f(e, t, r);
        }));
    }
    function f(e, t, n) {
      if (!c.has(e)) {
        t.isLocked === !0 &&
          g(function () {
            e.trigger("sort", e, {});
          });
        return;
      }
      var r = !1;
      (n.forEach(function (t) {
        t(e) && (r = !0);
      }),
        r &&
          g(function () {
            e.sort();
          }));
    }
    function g(t) {
      for (var n = 1; n <= u; n++)
        try {
          t();
          return;
        } catch (t) {
          n === 1
            ? o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[chat-lock-change-sort] lock change list refresh failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("chat-lock-change-sort-refresh-failed")
            : o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[chat-lock-change-sort] lock change list refresh failed again, attempt ",
                      "",
                    ])),
                  n,
                )
                .catching(r("getErrorSafe")(t));
        }
    }
    ((l.noteSortListenerAttached = m),
      (l.noteSortListenerDetached = p),
      (l.sortOnLockChange = _));
  },
  98,
);
