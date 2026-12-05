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
      c = new Map([
        ["SUNDAY", 0],
        ["MONDAY", 1],
        ["TUESDAY", 2],
        ["WEDNESDAY", 3],
        ["THURSDAY", 4],
        ["FRIDAY", 5],
        ["SATURDAY", 6],
      ]),
      d = new Map();
    function m(e) {
      var t = e.toString(),
        n = d.get(t);
      if (n != null) return n;
      var r = p(e).finally(function () {
        d.delete(t);
      });
      return (d.set(t, r), r);
    }
    async function p(e) {
      await o("WAWebCanonicalUtils").waitForCanonicalPresent();
      try {
        var t,
          n = await o("WAWebRelayClient").fetchQuery(
            u,
            { lid: e.user },
            { environmentType: "whatsapp_web", fetchPolicy: "network-only" },
          ),
          a =
            n == null
              ? void 0
              : n.xwa_whatsapp_for_work_employee_directory_member;
        return a == null
          ? null
          : {
              companyName: _(a.company_name),
              designation: _(a.designation),
              team: _(a.team),
              workHours: f((t = a.work_hours) == null ? void 0 : t.intervals),
            };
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
          null
        );
      }
    }
    function _(e) {
      var t = e == null ? void 0 : e.trim();
      return t == null || t === "" ? null : t;
    }
    function f(e) {
      var t = (e != null ? e : []).flatMap(function (e) {
        var t = e.day_of_week,
          n = e.end_minute,
          r = e.start_minute,
          o = t == null ? null : c.get(t);
        return o == null || r == null || n == null
          ? []
          : [{ day: o, startMinute: r, endMinute: n }];
      });
      return t.length === 0 ? null : t;
    }
    l.fetchWorkDirectoryMemberProfile = m;
  },
  98,
);
