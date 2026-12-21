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
      _ = "/rsrc.php/d/",
      f = 'link[rel="compression-dictionary"]';
    function g() {
      for (var e of h()) C(e);
    }
    function h() {
      var t, n;
      return [
        y(),
        {
          attemptStorageKey: "WAWebSharedDictionaryLinkAttempt:css",
          clearUrls:
            (t = (e || (e = r("Env")))
              .wa_web_rsrc_shared_dictionary_css_clear_urls) != null
              ? t
              : [],
          unusableClearUrls:
            (n = (e || (e = r("Env")))
              .wa_web_rsrc_shared_dictionary_css_unusable_clear_urls) != null
              ? n
              : [],
          linkType: "css",
          minNetworkFilesForVerdict: 2,
          pathSuffix: ".css",
          storageKey: "WAWebSharedDictionaryLink:css",
          url: (e || (e = r("Env"))).wa_web_rsrc_shared_dictionary_css_url,
        },
      ];
    }
    function y() {
      var t, n;
      return {
        attemptStorageKey: "WAWebSharedDictionaryLinkAttempt",
        clearUrls:
          (t = (e || (e = r("Env")))
            .wa_web_rsrc_shared_dictionary_clear_urls) != null
            ? t
            : [],
        unusableClearUrls:
          (n = (e || (e = r("Env")))
            .wa_web_rsrc_shared_dictionary_unusable_clear_urls) != null
            ? n
            : [],
        linkType: "js",
        minNetworkFilesForVerdict: 3,
        pathSuffix: ".js",
        storageKey: "WAWebSharedDictionaryLink",
        url: (e || (e = r("Env"))).wa_web_rsrc_shared_dictionary_url,
      };
    }
    function C(e) {
      var t = e.url;
      if (t != null) {
        var n = G(t);
        n !== "" && b(e, n);
        return;
      }
      var r = O(e);
      r.length > 0 &&
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(
          function () {
            !M(e) && w(e) && A(e, r);
          },
          { timeout: s },
        );
    }
    function b(e, t) {
      if (v()) {
        document.addEventListener(
          "visibilitychange",
          function () {
            return b(e, t);
          },
          { once: !0 },
        );
        return;
      }
      o("WAWebPonyfillsIdleCallback").requestIdleCallback(
        function () {
          if (v()) {
            b(e, t);
            return;
          }
          E(e, t);
        },
        { timeout: s },
      );
    }
    function v() {
      return (
        r("WAWebEnvironment").isWindows && document.visibilityState === "hidden"
      );
    }
    function S() {
      var e,
        t = y(),
        n = Q(t);
      if (n == null)
        return {
          downloadAgeHours: null,
          linkAttempts: null,
          state: "storage_unavailable",
        };
      var r = n.downloadedAt,
        o = n.unusableSince,
        a = R(t, n),
        i = o != null ? "unusable" : L(n, a);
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
    function R(e, t) {
      var n = t.downloadedUrl,
        r = X(e);
      return r.url != null && r.url === n ? {} : r;
    }
    function L(e, t) {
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
    function E(e, t) {
      if (!M(e)) {
        var n = K(e),
          r = Date.now(),
          o = n.unusableSince;
        if (o != null && r - o < d) {
          k(e, n.clearedAt, o);
          return;
        }
        if (
          n.downloadedUrl != null &&
          n.downloadedAt != null &&
          r - n.downloadedAt < m &&
          V(e, n.downloadedUrl)
        ) {
          (J(e, { held: !0, unusableSince: r }), W(e, "unused"), k(e, null, r));
          return;
        }
        if (n.downloadedUrl === t) {
          I(e, n);
          return;
        }
        (P(e, n, t, r),
          U(
            e,
            T(t, n),
            function () {
              return D(e, t);
            },
            function () {
              return N(e, t, r);
            },
          ),
          W(e, "link_added"));
      }
    }
    function k(e, t, n) {
      if (!(t != null && t >= n)) {
        var r = B(e.unusableClearUrls);
        r.length > 0 && A(e, r);
      }
    }
    function I(e, t) {
      t.holdsAllUrlsDictionary === !0 && $(e);
    }
    function T(e, t) {
      var n = t.allUrlsClearedAt,
        r = t.clearedAt,
        o = z(e) || n == null ? r : Math.max(r != null ? r : n, n);
      return o != null ? q(e, o) : e;
    }
    function D(e, t) {
      var n = K(e),
        r = x(e, n);
      (J(e, {
        downloadedUrl: t,
        downloadedAt: Date.now(),
        held: !0,
        holdsAllUrlsDictionary: r ? !0 : void 0,
        allUrlsClearedAt: n.allUrlsClearedAt,
      }),
        r && $(e));
    }
    function x(e, t) {
      if (O(e).length === 0) return !1;
      if (t.holdsAllUrlsDictionary === !0) return !0;
      var n = t.downloadedUrl;
      return n != null ? !z(n) : t.held === !0;
    }
    function $(e) {
      var t = Date.now();
      F(e, O(e), t, function () {
        return J(
          e,
          babelHelpers.extends({}, K(e), {
            holdsAllUrlsDictionary: void 0,
            allUrlsClearedAt: t,
          }),
        );
      });
    }
    function P(e, t, n, r) {
      var o = t.clearedAt,
        a = t.downloadedAt,
        i = X(e),
        l = i.addedAt,
        s = i.count,
        u = l != null && l > Math.max(a != null ? a : 0, o != null ? o : 0);
      Z(e, { url: n, addedAt: r, count: (u && s != null ? s : 0) + 1 });
    }
    function N(e, t, n) {
      W(e, "link_error");
      var r = X(e);
      r.url === t &&
        r.addedAt === n &&
        Z(e, babelHelpers.extends({}, r, { failedAt: Date.now() }));
    }
    function M(e) {
      var t =
        e.linkType === "css"
          ? f + '[data-wa-dictionary="css"]'
          : f + ':not([data-wa-dictionary="css"])';
      return document.querySelector(t) != null;
    }
    function w(e) {
      var t = K(e);
      return t.held === !0 || t.downloadedUrl != null || H(e, null, !1).dcb > 0;
    }
    function A(e, t) {
      var n = Date.now();
      F(e, t, n, function () {
        (J(e, { clearedAt: n, unusableSince: K(e).unusableSince }),
          W(e, "cleared"));
      });
    }
    function F(e, t, n, r) {
      var o = t.length;
      for (var a of t)
        U(e, q(a, n), function () {
          ((o -= 1), o === 0 && r());
        });
    }
    function O(e) {
      return B(e.clearUrls);
    }
    function B(e) {
      return e.filter(function (e) {
        return G(e) !== "";
      });
    }
    function W(e, t) {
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
    function q(e, t) {
      var n = new URL(e);
      return (n.searchParams.set(p, String(t)), n.toString());
    }
    function U(e, t, n, r) {
      var o,
        a = document.createElement("link");
      ((a.rel = "compression-dictionary"),
        (a.href = G(t)),
        (a.dataset.waDictionary = e.linkType),
        a.addEventListener("load", n, { once: !0 }),
        r != null && a.addEventListener("error", r, { once: !0 }),
        (o = document.head) == null || o.append(a));
    }
    function V(e, t) {
      var n = H(e, t, z(t)),
        r = n.dcb,
        o = n.total;
      return r === 0 && o >= e.minNetworkFilesForVerdict;
    }
    function H(e, t, n) {
      var r = { dcb: 0, total: 0 },
        o = self.performance;
      if (typeof (o == null ? void 0 : o.getEntriesByType) != "function")
        return r;
      for (var a of o.getEntriesByType("resource"))
        a.name === t ||
          !j(a.name, e.pathSuffix, n) ||
          Reflect.get(a, "transferSize") === 0 ||
          ((r.total += 1),
          Reflect.get(a, "contentEncoding") === "dcb" && (r.dcb += 1));
      return r;
    }
    function G(e) {
      return r("WAWebURLUtils").isHttps(e) === !0 ? e : "";
    }
    function z(e) {
      try {
        return new URL(e).pathname.includes(_);
      } catch (e) {
        return !1;
      }
    }
    function j(e, t, n) {
      try {
        var r = new URL(e),
          o = r.pathname;
        return (
          o.includes(n ? _ : "/rsrc.php/") &&
          o.endsWith(t) &&
          !o.includes("/wad/")
        );
      } catch (e) {
        return !1;
      }
    }
    function K(e) {
      var t;
      return (t = Q(e)) != null ? t : {};
    }
    function Q(e) {
      var t = Y(e.storageKey);
      if (t == null) return null;
      var n = Reflect.get(t, "downloadedUrl"),
        r = Reflect.get(t, "downloadedAt"),
        o = Reflect.get(t, "held"),
        a = Reflect.get(t, "clearedAt"),
        i = Reflect.get(t, "unusableSince"),
        l = Reflect.get(t, "holdsAllUrlsDictionary"),
        s = Reflect.get(t, "allUrlsClearedAt");
      return {
        downloadedUrl: typeof n == "string" ? n : void 0,
        downloadedAt: typeof r == "number" ? r : void 0,
        held: typeof o == "boolean" ? o : void 0,
        clearedAt: typeof a == "number" ? a : void 0,
        unusableSince: typeof i == "number" ? i : void 0,
        holdsAllUrlsDictionary: typeof l == "boolean" ? l : void 0,
        allUrlsClearedAt: typeof s == "number" ? s : void 0,
      };
    }
    function X(e) {
      var t,
        n = (t = Y(e.attemptStorageKey)) != null ? t : {},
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
    function Y(e) {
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
    function J(e, t) {
      ee(e.storageKey, t);
    }
    function Z(e, t) {
      ee(e.attemptStorageKey, t);
    }
    function ee(e, t) {
      try {
        r("WAWebLocalStorage") == null ||
          r("WAWebLocalStorage").setItem(e, JSON.stringify(t));
      } catch (e) {}
    }
    ((l.addSharedDictionaryLinkWhenIdle = g), (l.getSharedDictionaryState = S));
  },
  98,
);
