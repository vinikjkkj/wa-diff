__d(
  "WAWebSharedDictionaryLink",
  [
    "Env",
    "WAWebEnvironment",
    "WAWebLocalStorage",
    "WAWebODS",
    "WAWebPonyfillsIdleCallback",
    "WAWebURLUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1e4,
      u = 3600 * 1e3,
      c = 24 * u,
      d = 7 * c,
      m = 5 * c,
      p = "_nc_cb",
      _ = 'link[rel="compression-dictionary"]';
    function f() {
      for (var e of g()) y(e);
    }
    function g() {
      var t;
      return [
        h(),
        {
          attemptStorageKey: "WAWebSharedDictionaryLinkAttempt:css",
          clearUrls:
            (t = (e || (e = r("Env")))
              .wa_web_rsrc_shared_dictionary_css_clear_urls) != null
              ? t
              : [],
          linkType: "css",
          minNetworkFilesForVerdict: 2,
          pathSuffix: ".css",
          storageKey: "WAWebSharedDictionaryLink:css",
          url: (e || (e = r("Env"))).wa_web_rsrc_shared_dictionary_css_url,
        },
      ];
    }
    function h() {
      var t;
      return {
        attemptStorageKey: "WAWebSharedDictionaryLinkAttempt",
        clearUrls:
          (t = (e || (e = r("Env")))
            .wa_web_rsrc_shared_dictionary_clear_urls) != null
            ? t
            : [],
        linkType: "js",
        minNetworkFilesForVerdict: 3,
        pathSuffix: ".js",
        storageKey: "WAWebSharedDictionaryLink",
        url: (e || (e = r("Env"))).wa_web_rsrc_shared_dictionary_url,
      };
    }
    function y(e) {
      var t = e.url;
      if (t != null) {
        var n = w(t);
        n !== "" && C(e, n);
        return;
      }
      var r = e.clearUrls.filter(function (e) {
        return w(e) !== "";
      });
      r.length > 0 &&
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(
          function () {
            !I(e) && T(e) && D(e, r);
          },
          { timeout: s },
        );
    }
    function C(e, t) {
      if (b()) {
        document.addEventListener(
          "visibilitychange",
          function () {
            return C(e, t);
          },
          { once: !0 },
        );
        return;
      }
      o("WAWebPonyfillsIdleCallback").requestIdleCallback(
        function () {
          if (b()) {
            C(e, t);
            return;
          }
          L(e, t);
        },
        { timeout: s },
      );
    }
    function b() {
      return (
        r("WAWebEnvironment").isWindows && document.visibilityState === "hidden"
      );
    }
    function v() {
      var e,
        t = h(),
        n = O(t);
      if (n == null)
        return {
          downloadAgeHours: null,
          linkAttempts: null,
          state: "storage_unavailable",
        };
      var r = n.downloadedAt,
        o = n.unusableSince,
        a = S(t, n),
        i = o != null ? "unusable" : R(n, a);
      return {
        downloadAgeHours:
          i === "downloaded" && r != null
            ? Math.max(0, Math.floor((Date.now() - r) / u))
            : null,
        linkAttempts:
          (i === "linked" || i === "link_failed") && (e = a.count) != null
            ? e
            : null,
        state: i,
      };
    }
    function S(e, t) {
      var n = t.downloadedUrl,
        r = B(e);
      return r.url != null && r.url === n ? {} : r;
    }
    function R(e, t) {
      var n = e.clearedAt,
        r = e.downloadedAt,
        o = e.downloadedUrl,
        a = t.addedAt,
        i = t.failedAt,
        l = [
          ["downloaded", o != null ? r : null],
          ["cleared", n],
          ["link_failed", i],
          ["linked", a],
        ],
        s = "none",
        u = -1 / 0;
      for (var c of l) {
        var d = c[0],
          m = c[1];
        m != null && m > u && ((s = d), (u = m));
      }
      return s;
    }
    function L(e, t) {
      if (!I(e)) {
        var n = F(e),
          r = Date.now();
        if (!(n.unusableSince != null && r - n.unusableSince < d)) {
          if (
            n.downloadedUrl != null &&
            n.downloadedAt != null &&
            r - n.downloadedAt < m &&
            N(e, n.downloadedUrl)
          ) {
            (q(e, { held: !0, unusableSince: r }), x(e, "unused"));
            return;
          }
          if (n.downloadedUrl !== t) {
            var o = n.clearedAt != null ? $(t, n.clearedAt) : t;
            (E(e, n, t, r),
              P(
                e,
                o,
                function () {
                  return q(e, {
                    downloadedUrl: t,
                    downloadedAt: Date.now(),
                    held: !0,
                  });
                },
                function () {
                  return k(e, t, r);
                },
              ),
              x(e, "link_added"));
          }
        }
      }
    }
    function E(e, t, n, r) {
      var o = t.clearedAt,
        a = t.downloadedAt,
        i = B(e),
        l = i.addedAt,
        s = i.count,
        u = l != null && l > Math.max(a != null ? a : 0, o != null ? o : 0);
      U(e, { url: n, addedAt: r, count: (u && s != null ? s : 0) + 1 });
    }
    function k(e, t, n) {
      x(e, "link_error");
      var r = B(e);
      r.url === t &&
        r.addedAt === n &&
        U(e, babelHelpers.extends({}, r, { failedAt: Date.now() }));
    }
    function I(e) {
      var t =
        e.linkType === "css"
          ? _ + '[data-wa-dictionary="css"]'
          : _ + ':not([data-wa-dictionary="css"])';
      return document.querySelector(t) != null;
    }
    function T(e) {
      var t = F(e);
      return t.held === !0 || t.downloadedUrl != null || M(e, null).dcb > 0;
    }
    function D(e, t) {
      var n = Date.now(),
        r = t.length;
      for (var o of t)
        P(e, $(o, n), function () {
          ((r -= 1),
            r === 0 &&
              (q(e, { clearedAt: n, unusableSince: F(e).unusableSince }),
              x(e, "cleared")));
        });
    }
    function x(e, t) {
      if (e.linkType === "css") {
        e: {
          if (t === "cleared") {
            r("WAWebODS").incr("web.shared_dictionary_css.cleared");
            break e;
          }
          if (t === "link_added") {
            r("WAWebODS").incr("web.shared_dictionary_css.link_added");
            break e;
          }
          if (t === "link_error") {
            r("WAWebODS").incr("web.shared_dictionary_css.link_error");
            break e;
          }
          if (t === "unused") {
            r("WAWebODS").incr("web.shared_dictionary_css.unused");
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              t,
          );
        }
        return;
      }
      e: {
        if (t === "cleared") {
          r("WAWebODS").incr("web.shared_dictionary.cleared");
          break e;
        }
        if (t === "link_added") {
          r("WAWebODS").incr("web.shared_dictionary.link_added");
          break e;
        }
        if (t === "link_error") {
          r("WAWebODS").incr("web.shared_dictionary.link_error");
          break e;
        }
        if (t === "unused") {
          r("WAWebODS").incr("web.shared_dictionary.unused");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    function $(e, t) {
      var n = new URL(e);
      return (n.searchParams.set(p, String(t)), n.toString());
    }
    function P(e, t, n, r) {
      var o,
        a = document.createElement("link");
      ((a.rel = "compression-dictionary"),
        (a.href = w(t)),
        (a.dataset.waDictionary = e.linkType),
        a.addEventListener("load", n, { once: !0 }),
        r != null && a.addEventListener("error", r, { once: !0 }),
        (o = document.head) == null || o.append(a));
    }
    function N(e, t) {
      var n = M(e, t),
        r = n.dcb,
        o = n.total;
      return r === 0 && o >= e.minNetworkFilesForVerdict;
    }
    function M(e, t) {
      var n = { dcb: 0, total: 0 },
        r = self.performance;
      if (typeof (r == null ? void 0 : r.getEntriesByType) != "function")
        return n;
      for (var o of r.getEntriesByType("resource"))
        o.name === t ||
          !A(o.name, e.pathSuffix) ||
          Reflect.get(o, "transferSize") === 0 ||
          ((n.total += 1),
          Reflect.get(o, "contentEncoding") === "dcb" && (n.dcb += 1));
      return n;
    }
    function w(e) {
      return r("WAWebURLUtils").isHttps(e) === !0 ? e : "";
    }
    function A(e, t) {
      try {
        var n = new URL(e),
          r = n.pathname;
        return (
          r.includes("/rsrc.php/") && r.endsWith(t) && !r.includes("/wad/")
        );
      } catch (e) {
        return !1;
      }
    }
    function F(e) {
      var t;
      return (t = O(e)) != null ? t : {};
    }
    function O(e) {
      var t = W(e.storageKey);
      if (t == null) return null;
      var n = Reflect.get(t, "downloadedUrl"),
        r = Reflect.get(t, "downloadedAt"),
        o = Reflect.get(t, "held"),
        a = Reflect.get(t, "clearedAt"),
        i = Reflect.get(t, "unusableSince");
      return {
        downloadedUrl: typeof n == "string" ? n : void 0,
        downloadedAt: typeof r == "number" ? r : void 0,
        held: typeof o == "boolean" ? o : void 0,
        clearedAt: typeof a == "number" ? a : void 0,
        unusableSince: typeof i == "number" ? i : void 0,
      };
    }
    function B(e) {
      var t,
        n = (t = W(e.attemptStorageKey)) != null ? t : {},
        r = Reflect.get(n, "url"),
        o = Reflect.get(n, "addedAt"),
        a = Reflect.get(n, "failedAt"),
        i = Reflect.get(n, "count");
      return {
        url: typeof r == "string" ? r : void 0,
        addedAt: typeof o == "number" ? o : void 0,
        failedAt: typeof a == "number" ? a : void 0,
        count: typeof i == "number" ? i : void 0,
      };
    }
    function W(e) {
      var t;
      try {
        if (r("WAWebLocalStorage") == null) return null;
        t = r("WAWebLocalStorage").getItem(e);
      } catch (e) {
        return null;
      }
      try {
        var n = t != null ? JSON.parse(t) : null;
        return n != null && typeof n == "object" ? n : {};
      } catch (e) {
        return {};
      }
    }
    function q(e, t) {
      V(e.storageKey, t);
    }
    function U(e, t) {
      V(e.attemptStorageKey, t);
    }
    function V(e, t) {
      try {
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").setItem(e, JSON.stringify(t));
      } catch (e) {}
    }
    ((l.addSharedDictionaryLinkWhenIdle = f), (l.getSharedDictionaryState = v));
  },
  98,
);
