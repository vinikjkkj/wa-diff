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
        var n = N(t);
        n !== "" &&
          o("WAWebPonyfillsIdleCallback").requestIdleCallback(
            function () {
              return S(e, n);
            },
            { timeout: s },
          );
        return;
      }
      var r = e.clearUrls.filter(function (e) {
        return N(e) !== "";
      });
      r.length > 0 &&
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(
          function () {
            !E(e) && k(e) && I(e, r);
          },
          { timeout: s },
        );
    }
    function C() {
      var e,
        t = h(),
        n = A(t);
      if (n == null)
        return {
          downloadAgeHours: null,
          linkAttempts: null,
          state: "storage_unavailable",
        };
      var r = n.downloadedAt,
        o = n.unusableSince,
        a = b(t, n),
        i = o != null ? "unusable" : v(n, a);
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
    function b(e, t) {
      var n = t.downloadedUrl,
        r = F(e);
      return r.url != null && r.url === n ? {} : r;
    }
    function v(e, t) {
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
    function S(e, t) {
      if (!E(e)) {
        var n = w(e),
          r = Date.now();
        if (!(n.unusableSince != null && r - n.unusableSince < d)) {
          if (
            n.downloadedUrl != null &&
            n.downloadedAt != null &&
            r - n.downloadedAt < m &&
            $(e, n.downloadedUrl)
          ) {
            (B(e, { held: !0, unusableSince: r }), T(e, "unused"));
            return;
          }
          if (n.downloadedUrl !== t) {
            var o = n.clearedAt != null ? D(t, n.clearedAt) : t;
            (R(e, n, t, r),
              x(
                e,
                o,
                function () {
                  return B(e, {
                    downloadedUrl: t,
                    downloadedAt: Date.now(),
                    held: !0,
                  });
                },
                function () {
                  return L(e, t, r);
                },
              ),
              T(e, "link_added"));
          }
        }
      }
    }
    function R(e, t, n, r) {
      var o = t.clearedAt,
        a = t.downloadedAt,
        i = F(e),
        l = i.addedAt,
        s = i.count,
        u = l != null && l > Math.max(a != null ? a : 0, o != null ? o : 0);
      W(e, { url: n, addedAt: r, count: (u && s != null ? s : 0) + 1 });
    }
    function L(e, t, n) {
      T(e, "link_error");
      var r = F(e);
      r.url === t &&
        r.addedAt === n &&
        W(e, babelHelpers.extends({}, r, { failedAt: Date.now() }));
    }
    function E(e) {
      var t =
        e.linkType === "css"
          ? _ + '[data-wa-dictionary="css"]'
          : _ + ':not([data-wa-dictionary="css"])';
      return document.querySelector(t) != null;
    }
    function k(e) {
      var t = w(e);
      return t.held === !0 || t.downloadedUrl != null || P(e, null).dcb > 0;
    }
    function I(e, t) {
      var n = Date.now(),
        r = t.length;
      for (var o of t)
        x(e, D(o, n), function () {
          ((r -= 1),
            r === 0 &&
              (B(e, { clearedAt: n, unusableSince: w(e).unusableSince }),
              T(e, "cleared")));
        });
    }
    function T(e, t) {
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
    function D(e, t) {
      var n = new URL(e);
      return (n.searchParams.set(p, String(t)), n.toString());
    }
    function x(e, t, n, r) {
      var o,
        a = document.createElement("link");
      ((a.rel = "compression-dictionary"),
        (a.href = N(t)),
        (a.dataset.waDictionary = e.linkType),
        a.addEventListener("load", n, { once: !0 }),
        r != null && a.addEventListener("error", r, { once: !0 }),
        (o = document.head) == null || o.append(a));
    }
    function $(e, t) {
      var n = P(e, t),
        r = n.dcb,
        o = n.total;
      return r === 0 && o >= e.minNetworkFilesForVerdict;
    }
    function P(e, t) {
      var n = { dcb: 0, total: 0 },
        r = self.performance;
      if (typeof (r == null ? void 0 : r.getEntriesByType) != "function")
        return n;
      for (var o of r.getEntriesByType("resource"))
        o.name === t ||
          !M(o.name, e.pathSuffix) ||
          Reflect.get(o, "transferSize") === 0 ||
          ((n.total += 1),
          Reflect.get(o, "contentEncoding") === "dcb" && (n.dcb += 1));
      return n;
    }
    function N(e) {
      return r("WAWebURLUtils").isHttps(e) === !0 ? e : "";
    }
    function M(e, t) {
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
    function w(e) {
      var t;
      return (t = A(e)) != null ? t : {};
    }
    function A(e) {
      var t = O(e.storageKey);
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
    function F(e) {
      var t,
        n = (t = O(e.attemptStorageKey)) != null ? t : {},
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
    function O(e) {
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
    function B(e, t) {
      q(e.storageKey, t);
    }
    function W(e, t) {
      q(e.attemptStorageKey, t);
    }
    function q(e, t) {
      try {
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").setItem(e, JSON.stringify(t));
      } catch (e) {}
    }
    ((l.addSharedDictionaryLinkWhenIdle = f), (l.getSharedDictionaryState = C));
  },
  98,
);
