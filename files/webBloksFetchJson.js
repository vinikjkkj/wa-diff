__d(
  "webBloksFetchJson",
  ["WebBloksErrors"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "for (;;);",
      s = e.length,
      u = "content-type",
      c = "application/x-javascript; charset=utf-8";
    async function d(e, t, n) {
      var r = new URLSearchParams();
      for (var a in t) {
        var i = t[a];
        i != null && r.append(a, String(i));
      }
      var l;
      try {
        l = await window.fetch(e.toString(), {
          method: "post",
          body: r,
          credentials: "same-origin",
          headers: n != null ? n : void 0,
        });
      } catch (e) {
        throw new (o("WebBloksErrors").WebBloksNetworkError)(
          "Network error",
          e,
        );
      }
      var d = l.headers.get(u);
      if (l.status !== 200)
        throw l.status >= 500
          ? new (o("WebBloksErrors").WebBloksError)(
              "Status: " + l.status + " " + l.statusText,
            )
          : new (o("WebBloksErrors").WebBloksNetworkError)(
              "Status: " + l.status + " " + l.statusText,
            );
      if (d != null && d !== "" && d !== c) {
        var m = new (o("WebBloksErrors").WebBloksNetworkError)(
          "Unexpected content-type: " + d,
        );
        throw (l.redirected && (m.redirectedTo = l.url), m);
      }
      var p = await l.text(),
        _ = p.substr(s),
        f = JSON.parse(_);
      if (f != null && f.redirect) {
        var g = new (o("WebBloksErrors").WebBloksNetworkError)(
          "Unexpected redirect: " + f.redirect,
        );
        throw ((g.redirectedTo = String(f.redirect)), g);
      }
      return f;
    }
    l.default = d;
  },
  98,
);
