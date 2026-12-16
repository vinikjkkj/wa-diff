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
      u =
        e !== void 0
          ? e
          : (e = n("WAWebWorkDirectoryFetchMemberProfileJobQuery.graphql")),
      c = { type: "not-found" },
      d = { type: "failed" },
      m = new Map();
    async function p(e) {
      var t = await _(e);
      return t.type === "found" ? t.profile : null;
    }
    function _(e) {
      var t = e.toString(),
        n = m.get(t);
      if (n != null) return n;
      var r = g(e).finally(function () {
        m.get(t) === r && m.delete(t);
      });
      return (m.set(t, r), r);
    }
    function f(e) {
      m.delete(e.toString());
    }
    async function g(e) {
      try {
        var t, n;
        await o("WAWebCanonicalUtils").waitForCanonicalPresent();
        var a = await o("WAWebRelayClient").fetchQuery(
            u,
            { lid: e.user },
            { environmentType: "whatsapp_web", fetchPolicy: "network-only" },
          ),
          i =
            a == null
              ? void 0
              : a.xwa_whatsapp_for_work_employee_directory_member;
        if (i == null) return c;
        var l = {
          companyName: o("WAWebWorkProfileServerValues").toShownValue(
            i.company_name,
          ),
          designation: o("WAWebWorkProfileServerValues").toShownValue(
            i.designation,
          ),
          team: o("WAWebWorkProfileServerValues").toShownValue(i.team),
          workHours: y((t = i.work_hours) == null ? void 0 : t.intervals),
          workHoursTimeZone: o("WAWebWorkProfileServerValues").toShownValue(
            (n = i.work_hours) == null ? void 0 : n.timezone,
          ),
          silenceOutsideWorkHours: h(i.silence_outside_work_hours),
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
          d
        );
      }
    }
    function h(e) {
      return e == null
        ? null
        : { messages: e.messages === !0, calls: e.calls === !0 };
    }
    function y(e) {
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
    ((l.fetchWorkDirectoryMemberProfile = p),
      (l.fetchWorkDirectoryMemberProfileResult = _),
      (l.forgetWorkDirectoryMemberProfileRequest = f));
  },
  98,
);
