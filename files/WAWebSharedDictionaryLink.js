__d(
  "WAWebSharedDictionaryLink",
  [
    "Env",
    "WAWebLocalStorage",
    "WAWebODS",
    "WAWebPonyfillsIdleCallback",
    "WAWebURLUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1e4,
      u = "WAWebSharedDictionaryLink",
      c = 3,
      d = 1440 * 60 * 1e3,
      m = 7 * d,
      p = 12 * d,
      _ = "_nc_cb";
    function f() {
      var t,
        n = (e || (e = r("Env"))).wa_web_rsrc_shared_dictionary_url;
      if (n != null) {
        var a = R(n);
        a !== "" &&
          o("WAWebPonyfillsIdleCallback").requestIdleCallback(
            function () {
              return g(a);
            },
            { timeout: s },
          );
        return;
      }
      var i = (
        (t = (e || (e = r("Env"))).wa_web_rsrc_shared_dictionary_clear_urls) !=
        null
          ? t
          : []
      ).filter(function (e) {
        return R(e) !== "";
      });
      i.length > 0 &&
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(
          function () {
            document.querySelector('link[rel="compression-dictionary"]') ==
              null &&
              h(E()) &&
              y(i);
          },
          { timeout: s },
        );
    }
    function g(e) {
      if (
        document.querySelector('link[rel="compression-dictionary"]') == null
      ) {
        var t = E(),
          n = Date.now();
        if (!(t.unusableSince != null && n - t.unusableSince < m)) {
          if (
            t.downloadedUrl != null &&
            t.downloadedAt != null &&
            n - t.downloadedAt < p &&
            v(t.downloadedUrl)
          ) {
            (k({ held: !0, unusableSince: n }),
              r("WAWebODS").incr("web.shared_dictionary.unused"));
            return;
          }
          if (t.downloadedUrl !== e) {
            var o = t.clearedAt != null ? C(e, t.clearedAt) : e;
            (b(o, function () {
              return k({
                downloadedUrl: e,
                downloadedAt: Date.now(),
                held: !0,
              });
            }),
              r("WAWebODS").incr("web.shared_dictionary.link_added"));
          }
        }
      }
    }
    function h(e) {
      return e.held === !0 || e.downloadedUrl != null || S(null).dcb > 0;
    }
    function y(e) {
      var t = Date.now(),
        n = e.length;
      for (var o of e)
        b(C(o, t), function () {
          ((n -= 1),
            n === 0 &&
              (k({ clearedAt: t, unusableSince: E().unusableSince }),
              r("WAWebODS").incr("web.shared_dictionary.cleared")));
        });
    }
    function C(e, t) {
      var n = new URL(e);
      return (n.searchParams.set(_, String(t)), n.toString());
    }
    function b(e, t) {
      var n,
        r = document.createElement("link");
      ((r.rel = "compression-dictionary"),
        (r.href = R(e)),
        r.addEventListener("load", t, { once: !0 }),
        (n = document.head) == null || n.append(r));
    }
    function v(e) {
      var t = S(e),
        n = t.dcb,
        r = t.total;
      return n === 0 && r >= c;
    }
    function S(e) {
      var t = { dcb: 0, total: 0 },
        n = self.performance;
      if (typeof (n == null ? void 0 : n.getEntriesByType) != "function")
        return t;
      for (var r of n.getEntriesByType("resource"))
        r.name === e ||
          !L(r.name) ||
          Reflect.get(r, "transferSize") === 0 ||
          ((t.total += 1),
          Reflect.get(r, "contentEncoding") === "dcb" && (t.dcb += 1));
      return t;
    }
    function R(e) {
      return r("WAWebURLUtils").isHttps(e) === !0 ? e : "";
    }
    function L(e) {
      try {
        var t = new URL(e),
          n = t.pathname;
        return (
          n.includes("/rsrc.php/") && n.endsWith(".js") && !n.includes("/wad/")
        );
      } catch (e) {
        return !1;
      }
    }
    function E() {
      try {
        var e =
            r("WAWebLocalStorage") == null
              ? void 0
              : r("WAWebLocalStorage").getItem(u),
          t = e != null ? JSON.parse(e) : null;
        if (t == null || typeof t != "object") return {};
        var n = Reflect.get(t, "downloadedUrl"),
          o = Reflect.get(t, "downloadedAt"),
          a = Reflect.get(t, "held"),
          i = Reflect.get(t, "clearedAt"),
          l = Reflect.get(t, "unusableSince");
        return {
          downloadedUrl: typeof n == "string" ? n : void 0,
          downloadedAt: typeof o == "number" ? o : void 0,
          held: typeof a == "boolean" ? a : void 0,
          clearedAt: typeof i == "number" ? i : void 0,
          unusableSince: typeof l == "number" ? l : void 0,
        };
      } catch (e) {
        return {};
      }
    }
    function k(e) {
      try {
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").setItem(u, JSON.stringify(e));
      } catch (e) {}
    }
    l.addSharedDictionaryLinkWhenIdle = f;
  },
  98,
);
