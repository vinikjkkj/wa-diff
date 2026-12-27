__d(
  "WAWebOrgAdminRosterUploadText",
  [
    "fbt",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminMemberTagOptions",
    "WAWebOrgAdminRosterCSVParser",
    "WAWebPhoneUtils",
    "intlNumUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e, t) {
      return d([
        t
          ? s._(/*BTDS*/ "", [
              s._param(
                "row number",
                r("intlNumUtils").formatNumber(e.rowNumber),
              ),
            ])
          : null,
        e.emailText,
        t || !e.isPhoneSkipped ? v(e.phoneText) : null,
        e.memberTag,
        e.secondaryMemberTag,
      ]);
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d(e) {
      return e.filter(Boolean).map(function (e, t) {
        return u.jsxs(
          u.Fragment,
          {
            children: [
              t > 0 ? " \xB7 " : null,
              typeof e == "string" ? u.jsx("bdi", { children: e }) : e,
            ],
          },
          t,
        );
      });
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e) {
      return [
        e.added > 0
          ? s._(/*BTDS*/ "", [s._param("number of new people", e.added, [0])])
          : null,
        e.removed > 0
          ? s._(/*BTDS*/ "", [
              s._param("number of people removed", e.removed, [0]),
            ])
          : null,
        e.updated > 0
          ? s._(/*BTDS*/ "", [
              s._param("number of people updated", e.updated, [0]),
            ])
          : null,
        e.notImported > 0
          ? s._(/*BTDS*/ "", [s._plural(e.notImported, "number")])
          : null,
        e.skippedPhones > 0
          ? s._(/*BTDS*/ "", [s._plural(e.skippedPhones, "number")])
          : null,
      ]
        .filter(Boolean)
        .map(function (e) {
          return e.toString();
        })
        .join(" \u2022 ");
    }
    function p(e, t) {
      return e.removed + e.updated > 0 || (t && e.notImported > 0)
        ? m(e)
        : t
          ? null
          : s._(/*BTDS*/ "").toString();
    }
    function _(e, t) {
      return e === 0
        ? null
        : t > 0
          ? s._(/*BTDS*/ "", [s._plural(t, "number")]).toString()
          : s._(/*BTDS*/ "").toString();
    }
    function f(e) {
      return e === "name"
        ? s._(/*BTDS*/ "")
        : e === "email"
          ? s._(/*BTDS*/ "")
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function g(e, t) {
      return e.blocker === "roster_unavailable"
        ? s._(/*BTDS*/ "")
        : e.blocker === "roster_truncated"
          ? s._(/*BTDS*/ "", [
              s._param(
                "maximum people",
                r("intlNumUtils").formatNumberWithThousandDelimiters(
                  o("WAWebOrgAdminRosterCSVParser")
                    .MAX_ORG_ADMIN_ROSTER_DISPLAY_ROWS,
                  0,
                ),
              ),
            ])
          : e.blocker === "too_many_people"
            ? s._(/*BTDS*/ "", [
                s._param(
                  "maximum people",
                  r("intlNumUtils").formatNumberWithThousandDelimiters(
                    e.maxRosterEntries,
                    0,
                  ),
                ),
                s._param(
                  "number of people",
                  r("intlNumUtils").formatNumberWithThousandDelimiters(
                    e.rosterCount,
                    0,
                  ),
                ),
              ])
            : e.blocker === "too_many_member_tags" && t != null
              ? s._(/*BTDS*/ "", [
                  s._param("field name", u.jsx("bdi", { children: t })),
                  s._param(
                    "maximum options",
                    r("intlNumUtils").formatNumber(
                      o("WAWebOrgAdminMemberTagOptions").MAX_MEMBER_TAG_OPTIONS,
                    ),
                  ),
                  s._param(
                    "number of new options",
                    r("intlNumUtils").formatNumberWithThousandDelimiters(
                      e.newMemberTags.length,
                      0,
                    ),
                  ),
                ])
              : e.blocker === "too_many_member_tags"
                ? s._(/*BTDS*/ "", [
                    s._param(
                      "maximum options",
                      r("intlNumUtils").formatNumber(
                        o("WAWebOrgAdminMemberTagOptions")
                          .MAX_MEMBER_TAG_OPTIONS,
                      ),
                    ),
                    s._param(
                      "number of new options",
                      r("intlNumUtils").formatNumberWithThousandDelimiters(
                        e.newMemberTags.length,
                        0,
                      ),
                    ),
                  ])
                : e.blocker === null || e.blocker === void 0
                  ? null
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e.blocker,
                      );
                    })();
    }
    function h(e, t, n) {
      return (
        n === void 0 && (n = !1),
        e.added + e.updated + e.removed === 0 && n
          ? s._(/*BTDS*/ "").toString()
          : [
              e.added > 0
                ? s._(/*BTDS*/ "", [s._plural(e.added, "number")])
                : null,
              e.updated > 0
                ? s._(/*BTDS*/ "", [s._plural(e.updated, "number")])
                : null,
              e.removed > 0
                ? s._(/*BTDS*/ "", [
                    s._param("number of people removed", e.removed, [0]),
                  ])
                : null,
              t > 0 ? s._(/*BTDS*/ "", [s._plural(t, "number")]) : null,
            ]
              .filter(Boolean)
              .map(function (e) {
                return e.toString();
              })
              .join(" \xB7 ")
      );
    }
    function y(e) {
      var t = e.done,
        n = e.total,
        o = e.type;
      return o === "invites"
        ? C(t, n)
        : s._(/*BTDS*/ "", [
            s._plural(n, "number"),
            s._param(
              "saved count",
              r("intlNumUtils").formatNumberWithThousandDelimiters(t, 0),
            ),
            s._param(
              "change count",
              r("intlNumUtils").formatNumberWithThousandDelimiters(n, 0),
            ),
          ]);
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e, t) {
      return s._(/*BTDS*/ "", [
        s._plural(t, "number"),
        s._param(
          "sent count",
          r("intlNumUtils").formatNumberWithThousandDelimiters(e, 0),
        ),
        s._param(
          "invite count",
          r("intlNumUtils").formatNumberWithThousandDelimiters(t, 0),
        ),
      ]);
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      var t = o(
        "WAWebOrgAdminGroupCandidate",
      ).normalizeOrgAdminRosterPhoneNumber(e);
      return t == null ? e : o("WAWebPhoneUtils").formatPhone(t);
    }
    function v(e) {
      var t = o(
        "WAWebOrgAdminGroupCandidate",
      ).normalizeOrgAdminRosterPhoneNumberInput(e);
      return t == null ? e : o("WAWebPhoneUtils").formatPhone(t);
    }
    ((l.getOrgAdminRosterUploadRowDetail = c),
      (l.joinOrgAdminRosterUploadValues = d),
      (l.getOrgAdminRosterUploadSummary = m),
      (l.getOrgAdminRosterUploadReviewFootnote = p),
      (l.getOrgAdminRosterUploadInviteFootnote = _),
      (l.getOrgAdminRosterUploadMissingFieldMessage = f),
      (l.getOrgAdminRosterUploadBlockerMessage = g),
      (l.getOrgAdminRosterUploadSuccessMessage = h),
      (l.getOrgAdminRosterUploadProgressLabel = y),
      (l.formatOrgAdminRosterUploadPhone = b));
  },
  226,
);
