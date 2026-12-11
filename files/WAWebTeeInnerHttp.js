__d(
  "WAWebTeeInnerHttp",
  ["err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e =
        "POST /inference HTTP/1.1\r\nHost: teellm.tee.com\r\nConnection: close\r\n",
      s =
        "POST /fetch_prekey_bundle HTTP/1.1\r\nHost: teellm.tee.com\r\nX-Stream-Mode: true\r\nConnection: close\r\n",
      u = "\r\n\r\n",
      c = "\r\n";
    function d(t) {
      return p(e, t);
    }
    function m(e) {
      return p(s, e);
    }
    function p(e, t) {
      var n = new TextEncoder(),
        r = n.encode(e + "Content-Length: " + t.length + u),
        o = new Uint8Array(r.length + t.length);
      return (o.set(r), o.set(t, r.length), o);
    }
    function _(e) {
      var t = f(e);
      return t == null || !t.complete
        ? null
        : { body: b(t.chunks), status: t.status };
    }
    function f(e) {
      var t,
        n = C(e, u, 0);
      if (n < 0) return null;
      var o = new TextDecoder().decode(e.subarray(0, n)),
        a = o.split(c),
        i = a[0],
        l = babelHelpers.arrayLikeToArray(a).slice(1),
        s = g(i),
        d = h(l),
        m = n + u.length;
      if (
        ((t = d.get("transfer-encoding")) == null
          ? void 0
          : t.toLowerCase()) === "chunked"
      )
        return babelHelpers.extends({}, y(e, m), { status: s });
      var p = d.get("content-length");
      if (p == null)
        throw r("err")(
          "inner HTTP response has neither Content-Length nor chunked encoding",
        );
      var _ = Number(p);
      if (!Number.isInteger(_) || _ < 0)
        throw r("err")("inner HTTP response has an invalid Content-Length");
      return e.length < m + _
        ? { chunks: [], complete: !1, status: s }
        : { chunks: [e.slice(m, m + _)], complete: !0, status: s };
    }
    function g(e) {
      var t = /^HTTP\/1\.[01] (\d{3})/.exec(e);
      if (t == null) throw r("err")("inner HTTP response has no status line");
      return Number(t[1]);
    }
    function h(e) {
      var t = new Map();
      for (var n of e) {
        var r = n.indexOf(":");
        r > 0 &&
          t.set(n.slice(0, r).trim().toLowerCase(), n.slice(r + 1).trim());
      }
      return t;
    }
    function y(e, t) {
      for (var n = [], o = t; o < e.length; ) {
        var a = C(e, c, o);
        if (a < 0) return { chunks: n, complete: !1 };
        var i = new TextDecoder().decode(e.subarray(o, a)),
          l = parseInt(i.split(";")[0], 16);
        if (Number.isNaN(l))
          throw r("err")("inner HTTP response has an invalid chunk size");
        var s = a + c.length;
        if (l === 0) return { chunks: n, complete: !0 };
        var u = s + l;
        if (e.length < u + c.length) return { chunks: n, complete: !1 };
        if (C(e, c, u) !== u)
          throw r("err")("inner HTTP response chunk does not end with CRLF");
        (n.push(e.subarray(s, u)), (o = u + c.length));
      }
      return { chunks: n, complete: !1 };
    }
    function C(e, t, n) {
      for (var r = e.length - t.length, o = n; o <= r; o++) {
        for (var a = !0, i = 0; i < t.length; i++)
          if (e[o + i] !== t.charCodeAt(i)) {
            a = !1;
            break;
          }
        if (a) return o;
      }
      return -1;
    }
    function b(e) {
      var t = e.reduce(function (e, t) {
          return e + t.length;
        }, 0),
        n = new Uint8Array(t),
        r = 0;
      for (var o of e) (n.set(o, r), (r += o.length));
      return n;
    }
    ((l.buildInferenceRequest = d),
      (l.buildFetchPrekeyBundleRequest = m),
      (l.parseInnerHttpResponse = _),
      (l.readInnerHttpStream = f));
  },
  98,
);
