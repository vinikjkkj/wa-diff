__d(
  "WAWebGroupMuseConnectorLinks",
  [
    "WALogger",
    "WAWebGroupMuseConnectorsClient",
    "WAWebHatchJsonReaders",
    "WAWebHatchVmTransport",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e4,
      u = /^[A-Za-z0-9_-]+$/,
      c = /^https:\/\/muse\.ai\/group-connect\/[0-9a-f]{32}$/,
      d = /^https:\/\/muse\.ai\/group-disconnect\/[0-9a-f]{64}$/,
      m = ["error", "errors", "ok", "result"],
      p = {
        connect: {
          method: "GET",
          path: o("WAWebHatchVmTransport").JarvisPaths
            .GROUP_MEMBER_CONNECTOR_CONNECT_INFO,
          readUrl: y,
        },
        disconnect: {
          method: "POST",
          path: o("WAWebHatchVmTransport").JarvisPaths
            .GROUP_MEMBER_CONNECTOR_DISCONNECT_LINK,
          readUrl: C,
        },
      };
    function _(e, t) {
      return g(e, "connect", t);
    }
    function f(e, t) {
      return g(e, "disconnect", t);
    }
    async function g(e, t, n) {
      var r = p[t],
        o = u.test(n) ? r.path(n) : null;
      if (o == null) return v(t, "failed", !1, "connector_id");
      var a = await e.request(r.method, o, {
        responseShape: "flat-or-envelope",
        timeoutMs: s,
      });
      if (a.kind === "session_failed")
        return v(t, "failed", !1, "session_" + a.failure);
      var i = a.call;
      if (i.kind !== "Ok") return b(t, i);
      var l = h(i.value) ? r.readUrl(i.value) : null;
      return l == null
        ? v(t, "failed", !1, "link_check")
        : { kind: "link", url: l };
    }
    function h(e) {
      return (
        o("WAWebHatchJsonReaders").isObject(e) &&
        m.every(function (t) {
          return o("WAWebHatchJsonReaders").readField(e, t) === void 0;
        })
      );
    }
    function y(e) {
      var t = o("WAWebHatchJsonReaders").readObject(e, "action"),
        n = o("WAWebHatchJsonReaders").readString(t, "url");
      return o("WAWebHatchJsonReaders").readString(t, "type") === "oauth" &&
        n != null &&
        c.test(n)
        ? n
        : null;
    }
    function C(e) {
      var t = o("WAWebHatchJsonReaders").readString(e, "disconnect_url");
      return t != null && d.test(t) ? t : null;
    }
    function b(e, t) {
      var n = o("WAWebGroupMuseConnectorsClient").describeGroupMuseCall(t);
      if (t.kind !== "Rejected") return v(e, "failed", !1, n);
      var r = t.errorCode,
        a = t.statusCode;
      return a === 409
        ? v(e, "not_offered", r === "connector_not_connected", n)
        : a === 429
          ? v(e, "rate_limited", !1, n)
          : a === 403
            ? r === "group_member_connectors_disabled"
              ? v(e, "disabled", !1, n)
              : v(e, "failed", !1, n)
            : a === 404
              ? v(e, "failed", !0, n)
              : v(e, "failed", !1, n);
    }
    function v(t, n, r, a) {
      return (
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "group-muse-connectors: ",
                " link failed failure=",
                " reason=",
                "",
              ])),
            t,
            n,
            a,
          )
          .sendLogs("group-muse-connectors-link-failed"),
        { failure: n, kind: "failed", rereadList: r }
      );
    }
    ((l.requestGroupMuseConnectLink = _),
      (l.requestGroupMuseDisconnectLink = f));
  },
  98,
);
