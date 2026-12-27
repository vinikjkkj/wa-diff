__d(
  "signalsLoadObjectComponent",
  [
    "fbt",
    "CurrentUser",
    "SignalsEmployeeOnlyErrorPopover.react",
    "SignalsErrorCard.react",
    "SignalsLoadingSpinner.react",
    "SignalsLoggingBoundary.react",
    "isIntern",
    "loadObjectComponent",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t = e.error;
      return r("isIntern")() || r("CurrentUser").isEmployee()
        ? u.jsx(r("SignalsEmployeeOnlyErrorPopover.react"), {
            text: JSON.stringify(t),
          })
        : null;
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d(e, t) {
      var n = null,
        o = !1;
      function a(t) {
        return t.scope(e);
      }
      function l(e) {
        n == null && ((o = !1), (n = a(e).getLoadTimer()), n.start());
      }
      function d() {
        n != null && (n.end().reset(), (n = null));
      }
      function m(e, t) {
        o || ((o = !0), a(e).logError(t, "load"));
      }
      function p(e, n) {
        var o = t.Error;
        if (o != null)
          return u.jsxs(u.Fragment, {
            children: [
              u.jsx(o, babelHelpers.extends({}, n, { error: e })),
              u.jsx(c, { error: e }),
            ],
          });
        var a = s._(/*BTDS*/ "");
        return u.jsxs(u.Fragment, {
          children: [
            u.jsx(r("SignalsErrorCard.react"), {
              content: a,
              header: s._(/*BTDS*/ ""),
            }),
            u.jsx(c, { error: e }),
          ],
        });
      }
      p.displayName = p.name + " [from " + i.id + "]";
      var _ = {
        creating: function (t, n, r) {
          return (l(r.logger), null);
        },
        empty: function (t) {
          return (d(), null);
        },
        error: function (t, n) {
          return (d(), m(n.logger, t), p(t, n));
        },
        loaded: function (n, r) {
          d();
          var e = t.Loaded;
          return u.jsx(e, babelHelpers.extends({}, r, { value: n }));
        },
        loadedWithError: function (t, n, r) {
          return (d(), m(r.logger, n), p(n, r));
        },
        loading: function (n, o, a) {
          l(a.logger);
          var e = t.Loading;
          return e
            ? u.jsx(e, babelHelpers.extends({}, a, { error: o, value: n }))
            : u.jsx(r("SignalsLoadingSpinner.react"), {});
        },
      };
      return r("SignalsLoggingBoundary.react").loggerConsumingComponent(
        r("loadObjectComponent")(_),
        function (e) {
          return e;
        },
        { disableSessionCreation: !0, skipAutoLoggingSurface: !0 },
      );
    }
    l.default = d;
  },
  226,
);
