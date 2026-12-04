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
          : (e = n("WAWebWorkDirectoryFetchMemberProfileJobQuery.graphql"));
    async function c(e) {
      await o("WAWebCanonicalUtils").waitForCanonicalPresent();
      try {
        var t = await o("WAWebRelayClient").fetchQuery(
            u,
            { lid: e.user },
            { environmentType: "whatsapp_web", fetchPolicy: "network-only" },
          ),
          n =
            t == null
              ? void 0
              : t.xwa_whatsapp_for_work_employee_directory_member;
        return n == null
          ? null
          : {
              companyName: d(n.company_name),
              designation: d(n.designation),
              team: d(n.team),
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
    function d(e) {
      var t = e == null ? void 0 : e.trim();
      return t == null || t === "" ? null : t;
    }
    l.fetchWorkDirectoryMemberProfile = c;
  },
  98,
);
