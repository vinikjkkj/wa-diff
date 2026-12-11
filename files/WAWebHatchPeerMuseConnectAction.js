__d(
  "WAWebHatchPeerMuseConnectAction",
  [
    "WALogger",
    "WAWebHatchFrontendGating",
    "WAWebHatchPeerConnectionsActions",
    "WAWebHatchVmConnection",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Map(),
      c = new Map(),
      d = new Set(),
      m = 0,
      p = null;
    function _(e) {
      var t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        n = v(t, e.key),
        r = u.get(n);
      if (r != null) return Promise.resolve(S(r.request));
      var a = c.get(n);
      if (a != null) return a;
      var i = R(e.personId, t, n).finally(function () {
        (c.delete(n), C());
      });
      return (c.set(n, i), C(), i);
    }
    async function f(t, n) {
      var a = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        i = await o("WAWebHatchPeerConnectionsActions")
          .cancelHatchPeerPersonRequest(t.personId, n)
          .catch(function (t) {
            return (
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-peer-connections: muse request cancel threw",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("hatch-peer-connections-muse-cancel-threw"),
              { kind: "failed" }
            );
          });
      return a !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration() ||
        !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? "stale"
        : i.kind === "ok"
          ? "cancelled"
          : "failed";
    }
    function g() {
      m += 1;
      var e = m,
        t = v(o("WAWebHatchVmConnection").getHatchVmAccountGeneration(), "");
      return function () {
        var n = u.size;
        for (var r of u) {
          var o = r[0],
            a = r[1];
          o.startsWith(t) && a.at < e && u.delete(o);
        }
        u.size !== n && C();
      };
    }
    function h() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        t = p;
      if (t != null && t.at === m && t.generation === e) return t.state;
      var n = b(e);
      return ((p = { at: m, generation: e, state: n }), n);
    }
    function y(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    function C() {
      m += 1;
      for (var e of Array.from(d)) e();
    }
    function b(e) {
      var t,
        n = v(e, ""),
        r = Array.from(c.keys()).find(function (e) {
          return e.startsWith(n);
        });
      return {
        outcomes: new Map(
          Array.from(u)
            .filter(function (e) {
              var t = e[0];
              return t.startsWith(n);
            })
            .map(function (e) {
              var t = e[0],
                r = e[1];
              return [t.slice(n.length), r.request];
            }),
        ),
        sendingKey:
          (t = r == null ? void 0 : r.slice(n.length)) != null ? t : null,
      };
    }
    function v(e, t) {
      return e + "|" + t;
    }
    function S(e) {
      return { kind: e.isSent ? "sent" : "not_sent" };
    }
    async function R(e, t, n) {
      var a = o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled(),
        i = await o("WAWebHatchPeerConnectionsActions")
          .requestHatchPeerPersonConnection(e)
          .catch(function (e) {
            return (
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-peer-connections: muse connect request threw",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("hatch-peer-connections-muse-connect-request-threw"),
              { kind: "failed" }
            );
          });
      if (t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { kind: "stale" };
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { failureClass: a ? "cancelled" : "other", kind: "stale" };
      if (i.kind !== "ok")
        return i.kind === "gone"
          ? { kind: "expired" }
          : { failureClass: i.failureClass, kind: "failed" };
      var l = i.value;
      return l == null
        ? { failureClass: "malformed", kind: "unreadable" }
        : ((m += 1), u.set(n, { at: m, request: l }), S(l));
    }
    ((l.connectHatchPeerMuse = _),
      (l.cancelHatchPeerMuseRequest = f),
      (l.startHatchPeerSuggestionsRead = g),
      (l.getHatchPeerMuseConnectState = h),
      (l.subscribeToHatchPeerMuseConnects = y));
  },
  98,
);
