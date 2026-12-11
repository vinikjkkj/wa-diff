__d(
  "WAWebNewsletterAdminProfileResolver",
  [
    "WALogger",
    "WAPromiseDelays",
    "WAResolvable",
    "WATimeUtils",
    "WAWebLruCacheMap",
    "WAWebMexFetchNewsletterAdminProfilesJob",
    "WAWebNewsletterAdminProfileReplacements",
    "WAWebNewsletterAdminProfileStore",
    "WAWebNewsletterGetAdminProfilesJob",
    "WAWebNoop",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 1e3,
      d = 60 * 1e3,
      m = 30 * 1e3,
      p = 3,
      _ = new (o("WAWebLruCacheMap").LruCacheMap)({ sizeLimit: c }),
      f = new (o("WAWebLruCacheMap").LruCacheMap)({ sizeLimit: c }),
      g = new Map(),
      h = new Set(),
      y = Promise.resolve();
    function C(e, t) {
      var n;
      return (n = o(
        "WAWebNewsletterAdminProfileReplacements",
      ).getNewsletterAdminProfileReplacement(e, t)) != null
        ? n
        : _.get(F(e, t));
    }
    async function b(e, t) {
      var n = Array.from(new Set(t)),
        r = n.filter(function (t) {
          return S(e, t);
        });
      (r.length > 0 &&
        (T(e, r),
        R(e, r).catch(function (t) {
          (N(t), D(e, r));
        })),
        await Promise.all(
          n.flatMap(function (t) {
            var n = g.get(F(e, t));
            return n == null ? [] : [n.promise];
          }),
        ));
    }
    function v(e) {
      h.add(e);
      var t = o(
        "WAWebNewsletterAdminProfileReplacements",
      ).subscribeToNewsletterAdminProfileReplacements(e);
      return function () {
        (t(), h.delete(e));
      };
    }
    function S(e, t) {
      var n,
        r = F(e, t);
      return (
        C(e, t) == null &&
        !g.has(r) &&
        ((n = f.get(r)) != null ? n : 0) <= o("WATimeUtils").unixTimeMs()
      );
    }
    async function R(e, t) {
      var n = await L(e, t);
      k(e, E(e, t, n));
    }
    async function L(t, n) {
      try {
        return await o(
          "WAWebNewsletterAdminProfileStore",
        ).getStoredNewsletterAdminProfiles(t, n);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter][admin-profiles] reading stored admin profiles failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("newsletter-admin-profiles-read-stored-failed", {
              sampling: 0.1,
            }),
          []
        );
      }
    }
    function E(e, t, n) {
      var r = new Set(
          n.flatMap(function (e) {
            var t = e.id;
            return t == null ? [] : [t];
          }),
        ),
        a = new Set(
          t.filter(function (t) {
            return (
              r.has(t) ||
              o(
                "WAWebNewsletterAdminProfileReplacements",
              ).getNewsletterAdminProfileReplacement(e, t) != null
            );
          }),
        );
      return (
        M(e, Array.from(a), n),
        D(e, Array.from(a)),
        t.filter(function (e) {
          return !a.has(e);
        })
      );
    }
    function k(e, t) {
      for (
        var n = 0;
        n < t.length;
        n += o(
          "WAWebMexFetchNewsletterAdminProfilesJob",
        ).MAX_ADMIN_PROFILE_IDS_PER_QUERY
      )
        I(
          e,
          t.slice(
            n,
            n +
              o("WAWebMexFetchNewsletterAdminProfilesJob")
                .MAX_ADMIN_PROFILE_IDS_PER_QUERY,
          ),
          0,
        );
    }
    function I(e, t, n) {
      T(e, t);
      var o = y.then(function () {
        return x(e, t);
      });
      ((y = o.catch(r("WAWebNoop"))),
        o.then(
          function () {
            return D(e, t);
          },
          function (r) {
            return $(e, t, n, r);
          },
        ));
    }
    function T(e, t) {
      t.forEach(function (t) {
        var n = F(e, t);
        g.has(n) || g.set(n, new (o("WAResolvable").Resolvable)());
      });
    }
    function D(e, t) {
      t.forEach(function (t) {
        var n,
          r = F(e, t);
        ((n = g.get(r)) == null || n.resolve(), g.delete(r));
      });
    }
    async function x(e, t) {
      var n = t.filter(function (t) {
        return (
          o(
            "WAWebNewsletterAdminProfileReplacements",
          ).getNewsletterAdminProfileReplacement(e, t) == null
        );
      });
      if (n.length > 0) {
        var r = await o(
          "WAWebNewsletterGetAdminProfilesJob",
        ).getNewsletterAdminProfiles(e, n);
        M(e, n, r);
      }
    }
    function $(e, t, n, r) {
      N(r);
      var a = t.filter(function (t) {
        return (
          o(
            "WAWebNewsletterAdminProfileReplacements",
          ).getNewsletterAdminProfileReplacement(e, t) == null
        );
      });
      if (a.length === 0 || n >= p) {
        (w(e, a, d), D(e, t));
        return;
      }
      var i = new Set(a);
      (D(
        e,
        t.filter(function (e) {
          return !i.has(e);
        }),
      ),
        P(e, a, n + 1));
    }
    async function P(e, t, n) {
      (await o("WAPromiseDelays").delayMs(m), I(e, t, n));
    }
    function N(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter][admin-profiles] admin profile lookup failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("newsletter-admin-profiles-lookup-failed", { sampling: 0.1 });
    }
    function M(e, t, n) {
      var r = new Map(
          n.flatMap(function (e) {
            return e.id == null ? [] : [[e.id, e]];
          }),
        ),
        a = [],
        i = [];
      (t.forEach(function (t) {
        if (
          o(
            "WAWebNewsletterAdminProfileReplacements",
          ).getNewsletterAdminProfileReplacement(e, t) == null
        ) {
          var n = F(e, t),
            l = r.get(t);
          if (l == null) {
            i.push(t);
            return;
          }
          (_.set(n, l), f.delete(n), a.push(l));
        }
      }),
        w(e, i, d),
        a.length > 0 && A(e, a));
    }
    function w(e, t, n) {
      var r = o("WATimeUtils").unixTimeMs() + n;
      t.forEach(function (t) {
        return f.set(F(e, t), r);
      });
    }
    function A(e, t) {
      h.forEach(function (n) {
        try {
          n(e, t);
        } catch (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter][admin-profiles] resolved admin profiles listener failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("newsletter-admin-profiles-listener-failed");
        }
      });
    }
    function F(e, t) {
      return e + ":" + t;
    }
    ((l.getCachedNewsletterAdminProfile = C),
      (l.requestNewsletterAdminProfiles = b),
      (l.subscribeToResolvedNewsletterAdminProfiles = v));
  },
  98,
);
