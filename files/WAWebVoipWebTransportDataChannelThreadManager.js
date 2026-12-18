__d(
  "WAWebVoipWebTransportDataChannelThreadManager",
  [
    "WACustomError",
    "WALogger",
    "WAWebNoop",
    "WAWebODS",
    "WAWebVoipPthreadHardening",
    "WAWebVoipWebTransportDataChannelThread",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = null,
      p = null,
      _ = 0,
      f = null;
    function g() {
      return _;
    }
    function h(t) {
      if (m != null || p != null) return r("WAWebNoop");
      var n = Symbol(),
        a = _;
      return (
        (f = n),
        y({
          voipWasm: t,
          isCurrent: function () {
            return a === _;
          },
        }).catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WebTransport intent prewarm failed",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }),
        function () {
          f === n && R();
        }
      );
    }
    async function y(e) {
      var t = p;
      if (t == null) return C(e);
      e === "wt_connect" && (f = null);
      var n = t.isActive();
      if (n || e !== "wt_connect") return n;
      p = null;
      var r = ++_;
      return (
        (m = S(t).then(function () {
          return r === _ ? b(r, "wt_connect") : null;
        })),
        C(e)
      );
    }
    async function C(e, t) {
      (t === void 0 && (t = !0), e === "wt_connect" && (f = null));
      var n = _,
        r = m;
      r == null &&
        ((r =
          e === "wt_connect"
            ? Promise.resolve().then(function () {
                return b(n, e);
              })
            : b(n, e)),
        (m = r));
      var o = await r;
      return o != null && o !== "superseded"
        ? p === o && o.isActive()
        : (m === r && ((m = null), (f = null)),
          o === "superseded" && e === "wt_connect" && n === _ && t
            ? C(e, !1)
            : !1);
    }
    async function b(e, t) {
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [WebTransportThread] Creating dedicated WebTransport pthread",
          ])),
      );
      var n;
      try {
        n =
          t === "wt_connect"
            ? await r("WAWebVoipWebTransportDataChannelThread").create(t)
            : await r("WAWebVoipWebTransportDataChannelThread").create(
                "wt_prewarm",
                t.voipWasm,
              );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportThread] Failed to create pthread",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("webtransport-pthread-create-failed"),
          null
        );
      }
      var a = e === _ && n.isActive();
      return !a || (t !== "wt_connect" && !t.isCurrent())
        ? (o(
            "WAWebVoipPthreadHardening",
          ).isVoipWorkerLifecycleHardeningEnabled()
            ? S(n)
            : await S(n),
          a ? "superseded" : null)
        : ((p = n), n);
    }
    function v() {
      return p != null && p.isActive() ? p : null;
    }
    async function S(e) {
      e.registerStateHandler(r("WAWebNoop"));
      try {
        await e.shutdown();
      } catch (e) {
        if (e instanceof o("WACustomError").TimeoutError) {
          (r("WAWebODS").incr("web.call.webtransport.js_worker.join_timeout"),
            o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebTransportThread] pthread join timed out: ",
                  "",
                ])),
              String(e),
            ));
          return;
        }
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebTransportThread] Failed to shut down pthread",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("webtransport-pthread-shutdown-failed");
      }
    }
    async function R() {
      (_++, (f = null), (m = null));
      var e = p;
      ((p = null), e != null && (await S(e)));
    }
    ((l.getWebTransportWorkerGeneration = g),
      (l.reserveWebTransportForIntent = h),
      (l.initWebTransportDataChannelWorker = y),
      (l.getWebTransportDataChannelThread = v),
      (l.stopWebTransportDataChannelWorker = R));
  },
  98,
);
