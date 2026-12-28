__d(
  "WAWebOrgManagedEventsRepository",
  [
    "WAConcurrentIterate",
    "WALogger",
    "WATimeUtils",
    "WAWebNetworkStatus",
    "WAWebOrgAdminAccessAfterRefusal",
    "WAWebOrgAdminGraphQL",
    "WAWebOrgAdminRefusal",
    "WAWebOrgManagedRows",
    "getErrorSafe",
    "shallowEqual",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = [],
      d = 4,
      m = 15 * 1e3,
      p = new Map(),
      _ = new Map(),
      f = 0,
      g = new Map(),
      h = new Map(),
      y = w();
    function C() {
      return y;
    }
    function b(e, t) {
      return (
        p.set(t, e),
        function () {
          (p.delete(t), e != null && !x(e) && g.delete(e));
        }
      );
    }
    function v(e, t) {
      t === void 0 && (t = !1);
      var n = _.get(e);
      if (n != null) return n;
      var r = k(e, t);
      return (
        _.set(e, r),
        r.finally(function () {
          _.get(e) === r && _.delete(e);
        }),
        r
      );
    }
    async function S(e, t) {
      var n = _.get(e);
      (n != null && (await n, !x(e))) ||
        (await v(e, t == null ? void 0 : t.keepsLoadedList));
    }
    async function R(t, n, r) {
      var a = n[0],
        i = babelHelpers.arrayLikeToArray(n).slice(1),
        l = null;
      try {
        l = await D(a);
      } catch (t) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[org-admin] guest counts unavailable for an event that starts soon: ",
              "",
            ])),
          o("WAWebOrgAdminGraphQL").getOrgAdminServerFailureReason(t),
        );
      }
      if (r()) {
        N(t, a, l);
        var s = l != null && l.noResponse > 0;
        !s && i.length > 0 && (await R(t, i, r));
      }
    }
    function L(e) {
      h.delete(e);
    }
    function E() {
      (g.clear(), h.clear());
    }
    async function k(e, t) {
      var n = $(e);
      P(
        e,
        babelHelpers.extends({}, n, {
          status:
            n.status === "ready" || n.events.length > 0
              ? "refreshing"
              : "loading",
        }),
      );
      var a;
      try {
        a = await o("WAWebOrgAdminGraphQL").loadOrgAdminEvents(e);
      } catch (a) {
        o("WAWebOrgAdminAccessAfterRefusal").checkOrgAdminAccessAfterRefusal(a);
        var i =
            t &&
            n.status === "ready" &&
            !o("WAWebOrgAdminRefusal").isOrgAdminRefusal(a),
          l = o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed events request failed: ",
                "",
              ])),
            o("WAWebOrgAdminGraphQL").getOrgAdminServerFailureReason(a),
          );
        (r("WAWebNetworkStatus").online &&
          l
            .catching(r("getErrorSafe")(a))
            .sendLogs("org-admin-managed-events-load-failed"),
          P(e, {
            events: $(e).events,
            outdated: !0,
            status: i ? "ready" : "error",
          }));
        return;
      }
      (I(e, a), P(e, { events: a, status: "ready" }), T(e, a));
    }
    function I(e, t) {
      var n = new Set(
          t.map(function (e) {
            var t = e.id;
            return t;
          }),
        ),
        r = $(e).events.filter(function (e) {
          var t = e.id;
          return !n.has(t);
        });
      if (r.length !== 0) {
        var o = new Map(y.rsvpCountsByOrgID.get(e));
        (r.forEach(function (e) {
          var t = e.id;
          (o.delete(t), h.delete(t));
        }),
          (y = babelHelpers.extends({}, y, {
            rsvpCountsByOrgID: new Map(y.rsvpCountsByOrgID).set(e, o),
          })));
      }
    }
    async function T(e, t) {
      if (x(e)) {
        var n = ++f;
        g.set(e, n);
        var r = function () {
            return g.get(e) === n;
          },
          a = 0,
          i = null;
        (await o("WAConcurrentIterate").concurrentIterate(
          t.length,
          async function (n) {
            if (r()) {
              var l = t[n].id,
                s = null;
              try {
                s = await D(l);
              } catch (e) {
                (a++,
                  i != null ||
                    (i = o(
                      "WAWebOrgAdminGraphQL",
                    ).getOrgAdminServerFailureReason(e)));
              }
              r() && N(e, l, s);
            }
          },
          d,
        ),
          r() &&
            a > 0 &&
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] guest counts unavailable for ",
                  " of ",
                  " events, first reason: ",
                  "",
                ])),
              a,
              t.length,
              i != null ? i : "",
            ));
      }
    }
    async function D(e) {
      var t = h.get(e);
      if (
        t != null &&
        Math.abs(o("WATimeUtils").unixTimeMs() - t.askedAtMs) < m
      )
        return t.answer;
      var n = {
        answer: o("WAWebOrgAdminGraphQL").loadOrgAdminEventRsvpCounts(e),
        askedAtMs: o("WATimeUtils").unixTimeMs(),
      };
      h.set(e, n);
      var r = null;
      try {
        r = await n.answer;
      } finally {
        r == null && h.get(e) === n && h.delete(e);
      }
      return r;
    }
    function x(e) {
      return Array.from(p.values()).includes(e);
    }
    function $(e) {
      var t;
      return (t = y.listStateByOrgID.get(e)) != null
        ? t
        : { events: c, status: "idle" };
    }
    function P(e, t) {
      var n = new Map(y.listStateByOrgID);
      (n.set(
        e,
        babelHelpers.extends({}, t, {
          events: o("WAWebOrgManagedRows").keepRowsIfEqual(
            $(e).events,
            t.events,
          ),
        }),
      ),
        (y = babelHelpers.extends({}, y, { listStateByOrgID: n })),
        M());
    }
    function N(e, t, n) {
      var o = y.rsvpCountsByOrgID.get(e);
      if (!r("shallowEqual")(o == null ? void 0 : o.get(t), n)) {
        var a = new Map(y.rsvpCountsByOrgID);
        (a.set(e, new Map(o).set(t, n)),
          (y = babelHelpers.extends({}, y, { rsvpCountsByOrgID: a })),
          M());
      }
    }
    function M() {
      p.forEach(function (e, t) {
        return t();
      });
    }
    function w() {
      return { listStateByOrgID: new Map(), rsvpCountsByOrgID: new Map() };
    }
    ((l.getOrgManagedEventsRepositorySnapshot = C),
      (l.subscribeToOrgManagedEventsRepository = b),
      (l.refreshOrgManagedEvents = v),
      (l.refreshOrgManagedEventsAfterPendingRead = S),
      (l.refreshOrgManagedEventRsvpCountsUntilNoResponse = R),
      (l.forgetOrgManagedEventRsvpCounts = L),
      (l.resetOrgManagedEventRsvpCounts = E));
  },
  98,
);
