__d(
  "WAWebPowerAdminHubPeopleSearch",
  [
    "WAWebApiContact",
    "WAWebL10NAccentFold",
    "WAWebLidMigrationUtils",
    "WAWebPhoneNumberSearch",
    "WAWebPhoneUtils",
    "WAWebPowerAdminHubHomePeopleFilter",
    "WAWebWamEnumOppositeVisibleIdentificationType",
    "useWAWebPowerAdminHubPeopleRoster",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = e.filter(function (e) {
          return o(
            "WAWebPowerAdminHubHomePeopleFilter",
          ).matchesHomePeopleFilter(e, "contacts");
        }),
        r = {
          contacts: n.length,
          everyone: e.length,
          non_contacts: e.length - n.length,
        },
        a =
          t === "everyone"
            ? e
            : t === "contacts"
              ? n
              : t === "non_contacts"
                ? e.filter(function (e) {
                    return o(
                      "WAWebPowerAdminHubHomePeopleFilter",
                    ).matchesHomePeopleFilter(e, "non_contacts");
                  })
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t,
                    );
                  })();
      return { counts: r, matchingPeople: a };
    }
    function s(e, t) {
      var n = o("WAWebL10NAccentFold").accentFold(t.trim());
      if (n === "") return e;
      var r = o("WAWebPhoneNumberSearch").numberSearch(n.replace(/[./]/g, " "));
      return e.filter(function (e) {
        var t,
          a = o("useWAWebPowerAdminHubPeopleRoster").getPersonDisplayName(
            e.wid,
          ),
          i = a.displayName,
          l = a.type;
        return l !==
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PHONE_NUMBER &&
          l !==
            o("WAWebWamEnumOppositeVisibleIdentificationType")
              .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.MASKED_PHONE_NUMBER &&
          o("WAWebL10NAccentFold").accentFold(i).includes(n)
          ? !0
          : r != null &&
              r !== "" &&
              ((t = u(e.wid)) == null
                ? void 0
                : t.replace(/\D/g, "").includes(r)) === !0;
      });
    }
    function u(e) {
      var t = e.isLid() ? o("WAWebLidMigrationUtils").toUserLid(e) : null,
        n = t == null ? e : o("WAWebApiContact").getPnIfLidIsLatestMapping(t);
      return n == null ? null : o("WAWebPhoneUtils").formatPhone(n.user);
    }
    var c = /[\n,;]+/,
      d = 7;
    function m(e, t) {
      var n = new Map();
      e.forEach(function (e) {
        var t,
          r = (t = u(e.wid)) == null ? void 0 : t.replace(/\D/g, "");
        r != null && r !== "" && n.set(r, e.key);
      });
      var r = new Set(),
        o = 0;
      return (
        t
          .split(c)
          .map(function (e) {
            return e.replace(/\D/g, "");
          })
          .filter(function (e) {
            return e.length >= d;
          })
          .forEach(function (e) {
            var t = n.get(e);
            t == null ? o++ : r.add(t);
          }),
        { keys: Array.from(r), unmatched: o }
      );
    }
    ((l.getStatusResults = e),
      (l.filterPeople = s),
      (l.getShownPhone = u),
      (l.matchPastedPeople = m));
  },
  98,
);
