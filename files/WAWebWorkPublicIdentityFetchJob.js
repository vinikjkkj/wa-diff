__d(
  "WAWebWorkPublicIdentityFetchJob",
  [
    "WALogger",
    "WAWebCanonicalGating",
    "WAWebCanonicalUtils",
    "WAWebRelayClient",
    "WAWebWorkProfileServerValues",
    "WAWebWorkPublicIdentityFetchJobContactsQuery.graphql",
    "WAWebWorkPublicIdentityFetchJobOrgsQuery.graphql",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d =
        e !== void 0
          ? e
          : (e = n("WAWebWorkPublicIdentityFetchJobContactsQuery.graphql")),
      m =
        s !== void 0
          ? s
          : (s = n("WAWebWorkPublicIdentityFetchJobOrgsQuery.graphql")),
      p = 1440;
    async function _(e, t) {
      if (!g()) return null;
      try {
        var n;
        await o("WAWebCanonicalUtils").waitForCanonicalPresent();
        var a = await o("WAWebRelayClient").fetchQuery(
            d,
            {
              includeCards: t,
              lids: e.map(function (e) {
                return e.toString();
              }),
            },
            { environmentType: "whatsapp_web", fetchPolicy: "network-only" },
          ),
          i =
            (n =
              a == null
                ? void 0
                : a.xwa_whatsapp_for_work_public_work_contact_info) != null
              ? n
              : [],
          l = new Map(
            e.map(function (e) {
              return [e.toString(), e];
            }),
          );
        return i.flatMap(function (e) {
          var t = h(e, l);
          return t == null ? [] : [t];
        });
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[work-public-identity] fetching the public contact info failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("work-public-identity-contacts-fetch-failed"),
          null
        );
      }
    }
    async function f(e) {
      if (!g()) return null;
      try {
        var t;
        await o("WAWebCanonicalUtils").waitForCanonicalPresent();
        var n = await o("WAWebRelayClient").fetchQuery(
            m,
            { ids: [].concat(e) },
            { environmentType: "whatsapp_web", fetchPolicy: "network-only" },
          ),
          a =
            (t =
              n == null ? void 0 : n.xwa_whatsapp_for_work_public_org_info) !=
            null
              ? t
              : [];
        return a.flatMap(function (e) {
          var t = y(e);
          return t == null ? [] : [t];
        });
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[work-public-identity] fetching the public org info failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("work-public-identity-orgs-fetch-failed"),
          null
        );
      }
    }
    function g() {
      return (
        o("WAWebCanonicalUtils").isCanonicalPresent() ||
        o("WAWebCanonicalGating").isCanonicalEnabled()
      );
    }
    function h(e, t) {
      var n,
        r = e.lid == null ? null : t.get(e.lid);
      if (r == null) return null;
      var a = e.public_org_info == null ? null : y(e.public_org_info),
        i =
          (n = a == null ? void 0 : a.id) != null
            ? n
            : o("WAWebWorkProfileServerValues").toShownValue(e.work_org_id);
      return e.status === "WORK" && i != null
        ? {
            status: "work",
            lid: r,
            orgId: i,
            schedule: e.is_work_hours_public === !0 ? C(e.work_hours) : null,
            card: a,
          }
        : e.status === "NOT_WORK"
          ? { status: "not-work", lid: r }
          : e.status === "WORK" || e.status === "UNAVAILABLE"
            ? { status: "unavailable", lid: r }
            : null;
    }
    function y(e) {
      var t = o("WAWebWorkProfileServerValues").toShownValue(e.id),
        n = o("WAWebWorkProfileServerValues").toShownValue(e.name);
      return t == null || n == null
        ? null
        : {
            id: t,
            name: n,
            logoHandle: o("WAWebWorkProfileServerValues").toShownValue(
              e.logo_handle,
            ),
            logoUrl: o("WAWebWorkProfileServerValues").toShownValue(e.logo_url),
          };
    }
    function C(e) {
      if (e == null || e.trim() === "") return null;
      var t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        return null;
      }
      if (
        t == null ||
        typeof t != "object" ||
        typeof t.timezone != "string" ||
        !Array.isArray(t.intervals)
      )
        return null;
      var n = [];
      for (var r of t.intervals) {
        var o = b(r);
        if (o == null) return null;
        n.push(o);
      }
      return n.length === 0 ? null : { timeZone: t.timezone, intervals: n };
    }
    function b(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.day_of_week,
        n = e.end_minute,
        r = e.start_minute,
        a =
          typeof t == "string"
            ? o("WAWebWorkProfileServerValues").SERVER_WEEKDAYS.get(
                t.toUpperCase(),
              )
            : null;
      return a == null ||
        typeof r != "number" ||
        typeof n != "number" ||
        r < 0 ||
        r >= n ||
        n > p
        ? null
        : { day: a, startMinute: r, endMinute: n };
    }
    ((l.fetchWorkPublicContacts = _),
      (l.fetchWorkPublicOrgCards = f),
      (l.parseWorkPublicSchedule = C));
  },
  98,
);
