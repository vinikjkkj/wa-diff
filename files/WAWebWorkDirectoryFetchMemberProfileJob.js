__d(
  "WAWebWorkDirectoryFetchMemberProfileJob",
  [
    "WALogger",
    "WAWebCanonicalUtils",
    "WAWebRelayClient",
    "WAWebWorkDirectoryFetchMemberProfileJobQuery.graphql",
    "WAWebWorkProfileServerValues",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c =
        e !== void 0
          ? e
          : (e = n("WAWebWorkDirectoryFetchMemberProfileJobQuery.graphql")),
      d = { type: "not-found" },
      m = { type: "failed" },
      p = new Map(),
      _ = new Set();
    async function f(e) {
      var t = await g(e);
      return t.type === "found" ? t.profile : null;
    }
    function g(e) {
      var t = e.toString(),
        n = p.get(t);
      if (n != null) return n;
      var r = C(e).then(function (n) {
        return (p.get(t) === r && (p.delete(t), b(e, n)), n);
      });
      return (p.set(t, r), r);
    }
    function h(e) {
      p.delete(e.toString());
    }
    function y(e) {
      return (
        _.add(e),
        function () {
          _.delete(e);
        }
      );
    }
    async function C(e) {
      try {
        var t, n;
        await o("WAWebCanonicalUtils").waitForCanonicalPresent();
        var a = await o("WAWebRelayClient").fetchQuery(
            c,
            { lid: e.user },
            { environmentType: "whatsapp_web", fetchPolicy: "network-only" },
          ),
          i =
            a == null
              ? void 0
              : a.xwa_whatsapp_for_work_employee_directory_member;
        if (i == null) return d;
        var l = {
          companyName: o("WAWebWorkProfileServerValues").toShownValue(
            i.company_name,
          ),
          designation: o("WAWebWorkProfileServerValues").toShownValue(
            i.designation,
          ),
          team: o("WAWebWorkProfileServerValues").toShownValue(i.team),
          workHours: S((t = i.work_hours) == null ? void 0 : t.intervals),
          workHoursTimeZone: o("WAWebWorkProfileServerValues").toShownValue(
            (n = i.work_hours) == null ? void 0 : n.timezone,
          ),
          silenceOutsideWorkHours: v(i.silence_outside_work_hours),
        };
        return { type: "found", profile: l };
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[work-directory] fetching the member profile failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("work-directory-member-profile-fetch-failed"),
          m
        );
      }
    }
    function b(e, t) {
      if (t.type !== "failed") {
        var n = t.type === "found" ? t.profile : null;
        _.forEach(function (t) {
          try {
            t(e, n);
          } catch (e) {
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[work-directory] a member profile listener failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("work-directory-member-profile-listener-failed");
          }
        });
      }
    }
    function v(e) {
      return e == null
        ? null
        : { messages: e.messages === !0, calls: e.calls === !0 };
    }
    function S(e) {
      var t = (e != null ? e : []).flatMap(function (e) {
        var t = e.day_of_week,
          n = e.end_minute,
          r = e.start_minute,
          a =
            t == null
              ? null
              : o("WAWebWorkProfileServerValues").SERVER_WEEKDAYS.get(t);
        return a == null || r == null || n == null
          ? []
          : [{ day: a, startMinute: r, endMinute: n }];
      });
      return t.length === 0 ? null : t;
    }
    ((l.fetchWorkDirectoryMemberProfile = f),
      (l.fetchWorkDirectoryMemberProfileResult = g),
      (l.forgetWorkDirectoryMemberProfileRequest = h),
      (l.subscribeToWorkDirectoryMemberProfiles = y));
  },
  98,
);
