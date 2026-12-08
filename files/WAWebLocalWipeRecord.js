__d(
  "WAWebLocalWipeRecord",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebLocalStorage",
    "WAWebNoop",
    "WAWebODS",
    "WAWebUserPrefsKeys",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 1e3;
    function p(e) {
      if ((y(JSON.stringify({ path: e, push: "unknown" })), !h()))
        return function () {
          return Promise.resolve();
        };
      var t = b();
      return (
        t.catch(r("WAWebNoop")),
        async function () {
          var n = "unknown",
            a = t
              .then(function (e) {
                return e.lookUpPushSubscription();
              })
              .then(function (e) {
                n = e;
              }, r("WAWebNoop"));
          (await o("WAPromiseTimeout")
            .promiseTimeout(a, m)
            .catch(r("WAWebNoop")),
            y(JSON.stringify({ path: e, push: n })),
            r("WAWebODS").flush());
        }
      );
    }
    function _(e) {
      return p(e)();
    }
    function f() {
      var e = C();
      e != null &&
        v(function (t) {
          return t.countRecordedLocalWipe(e);
        }, e);
    }
    function g(e) {
      var t = h();
      return v(
        function (n) {
          return n.countSurvivedLocalWipe(e, t);
        },
        JSON.stringify({ path: e, push: "unknown" }),
      );
    }
    function h() {
      try {
        return r("justknobx")._("9037") === !0;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[logout] local wipe push lookup knob not read",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    function y(e) {
      try {
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").setItem(
            o("WAWebUserPrefsKeys").KEYS.LOCAL_WIPE_PATH,
            e,
          );
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[logout] could not record the local wipe path",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function C() {
      try {
        var e =
          r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(
                o("WAWebUserPrefsKeys").KEYS.LOCAL_WIPE_PATH,
              );
        return (
          r("WAWebLocalStorage") == null ||
            r("WAWebLocalStorage").removeItem(
              o("WAWebUserPrefsKeys").KEYS.LOCAL_WIPE_PATH,
            ),
          e
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[logout] could not read the recorded local wipe path",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function b() {
      return r("JSResourceForInteraction")("WAWebLocalWipeCounters")
        .__setRef("WAWebLocalWipeRecord")
        .load();
    }
    function v(e, t) {
      return b().then(e, function (e) {
        (o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[logout] local wipe counters failed to load",
              ])),
          )
          .catching(r("getErrorSafe")(e)),
          S() || y(t));
      });
    }
    function S() {
      try {
        return (
          (r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(
                o("WAWebUserPrefsKeys").KEYS.LOCAL_WIPE_PATH,
              )) != null
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[logout] could not read the local wipe slot",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !0
        );
      }
    }
    ((l.startLocalWipeRecord = p),
      (l.recordLocalWipe = _),
      (l.countRecordedLocalWipe = f),
      (l.countLocalWipe = g));
  },
  98,
);
