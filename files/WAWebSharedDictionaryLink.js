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
      d = 3600 * 1e3,
      m = 24 * d,
      p = 7 * m,
      _ = 5 * m,
      f = "_nc_cb";
    function g() {
      var t,
        n = (e || (e = r("Env"))).wa_web_rsrc_shared_dictionary_url;
      if (n != null) {
        var a = E(n);
        a !== "" &&
          o("WAWebPonyfillsIdleCallback").requestIdleCallback(
            function () {
              return y(a);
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
        return E(e) !== "";
      });
      i.length > 0 &&
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(
          function () {
            document.querySelector('link[rel="compression-dictionary"]') ==
              null &&
              C(I()) &&
              b(i);
          },
          { timeout: s },
        );
    }
    function h() {
      var e = I(),
        t = e.clearedAt,
        n = e.downloadedAt,
        r = e.downloadedUrl,
        o = e.unusableSince;
      return o != null
        ? { downloadAgeHours: null, state: "unusable" }
        : r != null && n != null
          ? {
              downloadAgeHours: Math.max(0, Math.floor((Date.now() - n) / d)),
              state: "downloaded",
            }
          : t != null
            ? { downloadAgeHours: null, state: "cleared" }
            : { downloadAgeHours: null, state: "none" };
    }
    function y(e) {
      if (
        document.querySelector('link[rel="compression-dictionary"]') == null
      ) {
        var t = I(),
          n = Date.now();
        if (!(t.unusableSince != null && n - t.unusableSince < p)) {
          if (
            t.downloadedUrl != null &&
            t.downloadedAt != null &&
            n - t.downloadedAt < _ &&
            R(t.downloadedUrl)
          ) {
            (T({ held: !0, unusableSince: n }),
              r("WAWebODS").incr("web.shared_dictionary.unused"));
            return;
          }
          if (t.downloadedUrl !== e) {
            var o = t.clearedAt != null ? v(e, t.clearedAt) : e;
            (S(o, function () {
              return T({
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
    function C(e) {
      return e.held === !0 || e.downloadedUrl != null || L(null).dcb > 0;
    }
    function b(e) {
      var t = Date.now(),
        n = e.length;
      for (var o of e)
        S(v(o, t), function () {
          ((n -= 1),
            n === 0 &&
              (T({ clearedAt: t, unusableSince: I().unusableSince }),
              r("WAWebODS").incr("web.shared_dictionary.cleared")));
        });
    }
    function v(e, t) {
      var n = new URL(e);
      return (n.searchParams.set(f, String(t)), n.toString());
    }
    function S(e, t) {
      var n,
        r = document.createElement("link");
      ((r.rel = "compression-dictionary"),
        (r.href = E(e)),
        r.addEventListener("load", t, { once: !0 }),
        (n = document.head) == null || n.append(r));
    }
    function R(e) {
      var t = L(e),
        n = t.dcb,
        r = t.total;
      return n === 0 && r >= c;
    }
    function L(e) {
      var t = { dcb: 0, total: 0 },
        n = self.performance;
      if (typeof (n == null ? void 0 : n.getEntriesByType) != "function")
        return t;
      for (var r of n.getEntriesByType("resource"))
        r.name === e ||
          !k(r.name) ||
          Reflect.get(r, "transferSize") === 0 ||
          ((t.total += 1),
          Reflect.get(r, "contentEncoding") === "dcb" && (t.dcb += 1));
      return t;
    }
    function E(e) {
      return r("WAWebURLUtils").isHttps(e) === !0 ? e : "";
    }
    function k(e) {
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
    function I() {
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
    function T(e) {
      try {
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").setItem(u, JSON.stringify(e));
      } catch (e) {}
    }
    ((l.addSharedDictionaryLinkWhenIdle = g), (l.getSharedDictionaryState = h));
  },
  98,
);
