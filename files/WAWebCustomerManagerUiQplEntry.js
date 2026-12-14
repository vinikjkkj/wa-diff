__d(
  "WAWebCustomerManagerUiQplEntry",
  [
    "JSResourceForInteraction",
    "Promise",
    "WALogger",
    "WAWebCustomerManagerQplGating",
    "WAWebQplFlowWrapper",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = r("JSResourceForInteraction")("WAWebCustomerManagerUiQpl").__setRef(
        "WAWebCustomerManagerUiQplEntry",
      ),
      m = 20,
      p = 0,
      _ = [],
      f = -1 / 0,
      g = !1;
    function h() {
      return p;
    }
    function y() {
      return f;
    }
    function C(e) {
      p += 1;
      var t = L();
      t != null &&
        (E(),
        R({
          entryPoint: e,
          epoch: p,
          kind: "begin",
          timestamp: t,
          wasBackgrounded: document.hidden,
        }));
    }
    function b(e) {
      var t = L();
      t != null && R({ epoch: e, kind: "cancel", timestamp: t });
    }
    function v() {
      var e = L();
      e != null && R({ kind: "fail_bundle", timestamp: e });
    }
    function S() {
      return _.splice(0);
    }
    function R(t) {
      (_.length >= m &&
        (_.shift(),
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[customer-manager] UI QPL event dropped",
              ])),
          )
          .sendLogs("customer-manager-ui-qpl-event-dropped")),
        _.push({ event: t, hiddenAt: f }),
        (c || (c = n("Promise")))
          .resolve()
          .then(function () {
            return d.load();
          })
          .then(function (e) {
            e.applyCustomerManagerUiQplEntryEvents();
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[customer-manager] UI QPL module not loaded yet",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }));
    }
    function L() {
      if (!o("WAWebCustomerManagerQplGating").customerManagerQplEnabled())
        return null;
      try {
        return o("WAWebQplFlowWrapper").QPL.currentTimestamp();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[customer-manager] UI QPL clock unavailable",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function E() {
      g ||
        ((g = !0),
        document.addEventListener("visibilitychange", function () {
          if (document.hidden) {
            var e;
            f = (e = L()) != null ? e : f;
          }
        }));
    }
    ((l.customerManagerUiQplEntryEpoch = h),
      (l.customerManagerUiQplLastHiddenAt = y),
      (l.beginCustomerManagerOpenReady = C),
      (l.cancelCustomerManagerUiQpl = b),
      (l.failCustomerManagerOpenBundle = v),
      (l.takeCustomerManagerUiQplEntryEvents = S));
  },
  98,
);
