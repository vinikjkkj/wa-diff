__d(
  "WAWebWorkDirectoryFetchMemberProfileJob",
  [
    "WALogger",
    "WAWebCanonicalUtils",
    "WAWebRelayClient",
    "WAWebWorkDirectoryFetchMemberProfileJobQuery.graphql",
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
      m = new Map([
        ["SUNDAY", 0],
        ["MONDAY", 1],
        ["TUESDAY", 2],
        ["WEDNESDAY", 3],
        ["THURSDAY", 4],
        ["FRIDAY", 5],
        ["SATURDAY", 6],
      ]),
      p = new Map();
    async function _(e) {
      var t = await f(e);
      return t.type === "found" ? t.profile : null;
    }
    function f(e) {
      var t = e.toString(),
        n = p.get(t);
      if (n != null) return n;
      var r = h(e).finally(function () {
        p.get(t) === r && p.delete(t);
      });
      return (p.set(t, r), r);
    }
    function g(e) {
      p.delete(e.toString());
    }
    async function h(e) {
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
          companyName: y(i.company_name),
          designation: y(i.designation),
          team: y(i.team),
          workHours: b((t = i.work_hours) == null ? void 0 : t.intervals),
          workHoursTimeZone: y(
            (n = i.work_hours) == null ? void 0 : n.timezone,
          ),
          silenceOutsideWorkHours: C(i.silence_outside_work_hours),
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
    function y(e) {
      var t = e == null ? void 0 : e.trim();
      return t == null || t === "" ? null : t;
    }
    function C(e) {
      return e == null
        ? null
        : { messages: e.messages === !0, calls: e.calls === !0 };
    }
    function b(e) {
      var t = (e != null ? e : []).flatMap(function (e) {
        var t = e.day_of_week,
          n = e.end_minute,
          r = e.start_minute,
          o = t == null ? null : m.get(t);
        return o == null || r == null || n == null
          ? []
          : [{ day: o, startMinute: r, endMinute: n }];
      });
      return t.length === 0 ? null : t;
    }
    ((l.fetchWorkDirectoryMemberProfile = _),
      (l.fetchWorkDirectoryMemberProfileResult = f),
      (l.forgetWorkDirectoryMemberProfileRequest = g));
  },
  98,
);
