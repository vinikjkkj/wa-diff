__d(
  "WAWebChatLockChangeSort",
  ["WALogger", "WAWebCmd", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 5,
      c = new WeakSet(),
      d = new WeakMap(),
      m = new Set(),
      p = !1;
    function _(e) {
      c.add(e);
    }
    function f(e) {
      c.delete(e);
    }
    function g(e, t) {
      var n = d.get(e);
      if (n != null) {
        n.add(t);
        return;
      }
      var r = new Set([t]);
      (d.set(e, r),
        e.on("change:isLocked", function (t) {
          C(e, t, r);
        }),
        h(e));
    }
    function h(e) {
      (m.add(
        typeof WeakRef == "function"
          ? { ref: new WeakRef(e) }
          : { collection: e },
      ),
        p || ((p = !0), o("WAWebCmd").Cmd.on("chatlock:lock", y)));
    }
    function y() {
      Array.from(m).forEach(function (e) {
        var t = e.ref != null ? e.ref.deref() : e.collection;
        if (t == null) {
          m.delete(e);
          return;
        }
        b(t);
      });
    }
    function C(e, t, n) {
      if (!c.has(e)) {
        t.isLocked === !0 &&
          v(function () {
            e.trigger("sort", e, {});
          });
        return;
      }
      var r = !1;
      (n.forEach(function (t) {
        t(e) && (r = !0);
      }),
        r &&
          v(function () {
            e.sort();
          }));
    }
    function b(e) {
      if (
        e.some(function (e) {
          return e.isLocked === !0;
        })
      ) {
        if (!c.has(e)) {
          v(function () {
            e.trigger("sort", e, {});
          });
          return;
        }
        v(function () {
          e.sort();
        });
      }
    }
    function v(t) {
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
    ((l.noteSortListenerAttached = _),
      (l.noteSortListenerDetached = f),
      (l.sortOnLockChange = g));
  },
  98,
);
