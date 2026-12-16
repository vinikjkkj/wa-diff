__d(
  "WAWebBusinessHoldouts",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBusinessHoldoutsBudget",
    "WAWebBusinessHoldoutsClientVersion",
    "WAWebBusinessHoldoutsStore",
    "WAWebLidMigrationUtils",
    "WAWebMexFetchBusinessHoldouts",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new Set(),
      c = 0,
      d = new Set(),
      m = 0;
    function p(e, t) {
      var n;
      return o(
        "WAWebBusinessHoldoutsClientVersion",
      ).isBusinessHoldoutsEnabled() &&
        (n = o("WAWebBusinessHoldoutsStore").getStoredBusinessHoldoutArm(
          e,
          h(t),
        )) != null
        ? n
        : "UNKNOWN";
    }
    function _(e, t) {
      if (o("WAWebBusinessHoldoutsClientVersion").isBusinessHoldoutsEnabled())
        for (
          var n = Array.from(new Set(t.map(h))).filter(function (t) {
              return (
                p(e, t) === "UNKNOWN" &&
                !u.has(t) &&
                !o("WAWebBusinessHoldoutsBudget").isBusinessHoldoutBackedOff(
                  e,
                  t,
                )
              );
            }),
            r = o("WAWebBusinessHoldoutsBudget").takeBusinessHoldoutsBudget(
              n,
              "prefetch",
            ),
            a = 0;
          a < r.length;
          a += o("WAWebMexFetchBusinessHoldouts").MAX_BUSINESS_HOLDOUTS_TARGETS
        )
          y(
            e,
            r.slice(
              a,
              a +
                o("WAWebMexFetchBusinessHoldouts")
                  .MAX_BUSINESS_HOLDOUTS_TARGETS,
            ),
          );
    }
    function f(e, t) {
      if (o("WAWebBusinessHoldoutsClientVersion").isBusinessHoldoutsEnabled()) {
        var n = Math.floor(Date.now() / o("WATimeUtils").DAY_MILLISECONDS);
        n !== m && (d.clear(), (m = n));
        var r = Array.isArray(t) ? t : [t],
          a = Array.from(new Set(r.map(h))).filter(function (t) {
            return !b(n, e, t).some(function (e) {
              return d.has(e);
            });
          }),
          i = o("WAWebBusinessHoldoutsBudget").takeBusinessHoldoutsBudget(
            a,
            "expose",
          );
        i.forEach(function (t) {
          return b(n, e, t).forEach(function (e) {
            return d.add(e);
          });
        });
        for (
          var l = 0;
          l < i.length;
          l += o("WAWebMexFetchBusinessHoldouts").MAX_BUSINESS_HOLDOUTS_TARGETS
        )
          C(
            n,
            e,
            i.slice(
              l,
              l +
                o("WAWebMexFetchBusinessHoldouts")
                  .MAX_BUSINESS_HOLDOUTS_TARGETS,
            ),
          );
      }
    }
    function g() {
      d.clear();
    }
    function h(e) {
      var t;
      return (t = o("WAWebLidMigrationUtils").toUserLid(e)) != null ? t : e;
    }
    async function y(t, n) {
      n.forEach(function (e) {
        return u.add(e);
      });
      var a = ++c,
        i = o(
          "WAWebBusinessHoldoutsClientVersion",
        ).getBusinessHoldoutsClearCount();
      try {
        var l = await o("WAWebMexFetchBusinessHoldouts").fetchBusinessHoldouts(
          n,
          [],
        );
        l.forEach(function (e, t) {
          e != null &&
            i ===
              o(
                "WAWebBusinessHoldoutsClientVersion",
              ).getBusinessHoldoutsClearCount() &&
            o("WAWebBusinessHoldoutsStore").storeBusinessHoldoutAssignments(
              t,
              e,
              a,
            );
        });
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[biz-holdouts] prefetch of ",
                " businesses failed",
              ])),
            n.length,
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("biz-holdouts-prefetch-failed");
      } finally {
        n.forEach(function (e) {
          u.delete(e);
          var n = p(t, e) !== "UNKNOWN";
          i ===
            o(
              "WAWebBusinessHoldoutsClientVersion",
            ).getBusinessHoldoutsClearCount() &&
            o("WAWebBusinessHoldoutsBudget").recordBusinessHoldoutFetch(
              t,
              e,
              n,
            );
        });
      }
    }
    async function C(e, t, n) {
      var a = ++c,
        i = o(
          "WAWebBusinessHoldoutsClientVersion",
        ).getBusinessHoldoutsClearCount();
      try {
        var l = await o("WAWebMexFetchBusinessHoldouts").fetchBusinessHoldouts(
          n,
          [t],
        );
        l.forEach(function (n, r) {
          (n != null &&
            i ===
              o(
                "WAWebBusinessHoldoutsClientVersion",
              ).getBusinessHoldoutsClearCount() &&
            o("WAWebBusinessHoldoutsStore").storeBusinessHoldoutAssignments(
              r,
              n,
              a,
            ),
            (n != null &&
              n.some(function (e) {
                var n = e.name;
                return n === t;
              })) ||
              v(e, t, r));
        });
      } catch (a) {
        (o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[biz-holdouts] exposure of ",
                " businesses failed",
              ])),
            n.length,
          )
          .catching(r("getErrorSafe")(a))
          .sendLogs("biz-holdouts-expose-failed"),
          n.forEach(function (n) {
            return v(e, t, n);
          }));
      }
    }
    function b(e, t, n) {
      var r,
        a = new Set([
          n,
          (r = o("WAWebLidMigrationUtils").toPn(n)) != null ? r : n,
        ]);
      return Array.from(a, function (n) {
        return e + ":" + t + ":" + n.toString();
      });
    }
    function v(e, t, n) {
      b(e, t, n).forEach(function (e) {
        return d.delete(e);
      });
    }
    ((l.arm = p),
      (l.prefetch = _),
      (l.expose = f),
      (l.clearBusinessHoldoutExposuresForTesting = g));
  },
  98,
);
