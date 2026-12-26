__d(
  "WAWebOrgAdminRosterUploadMessages",
  [
    "fbt",
    "WALogger",
    "WAWebOrgAdminPeopleColumns",
    "WAWebOrgAdminRosterCSVParser",
    "intlNumUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = 1048576;
    function c(e, t) {
      return e === "first_name"
        ? s._(/*BTDS*/ "")
        : e === "last_name"
          ? s._(/*BTDS*/ "")
          : e === "email"
            ? s._(/*BTDS*/ "")
            : e === "phone"
              ? s._(/*BTDS*/ "")
              : e === "member_tag"
                ? o("WAWebOrgAdminPeopleColumns").getOrgAdminPeopleColumnLabel(
                    "member_tag",
                    t,
                  )
                : e === "secondary_member_tag"
                  ? o(
                      "WAWebOrgAdminPeopleColumns",
                    ).getOrgAdminPeopleColumnLabel("secondary_member_tag", t)
                  : e === "skip"
                    ? s._(/*BTDS*/ "")
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e,
                        );
                      })();
    }
    function d() {
      return {
        email: c("email").toString(),
        first_name: c("first_name").toString(),
        last_name: c("last_name").toString(),
        phone: c("phone").toString(),
      };
    }
    function m(e, t) {
      return e.code === "empty_roster"
        ? s._(/*BTDS*/ "")
        : e.code === "file_too_large"
          ? s._(/*BTDS*/ "", [
              s._param(
                "maximum CSV size in megabytes",
                r("intlNumUtils").formatNumber(
                  o("WAWebOrgAdminRosterCSVParser")
                    .MAX_ORG_ADMIN_ROSTER_FILE_BYTES / u,
                ),
              ),
            ])
          : e.code === "too_many_lines"
            ? s._(/*BTDS*/ "")
            : e.code === "too_many_rows"
              ? s._(/*BTDS*/ "", [
                  s._param(
                    "maximum roster entries",
                    r("intlNumUtils").formatNumberWithThousandDelimiters(t, 0),
                  ),
                ])
              : e.code === "invalid_headers"
                ? s._(/*BTDS*/ "")
                : e.code === "row_field_count_mismatch"
                  ? _(e.rowNumber)
                  : e.code === "invalid_file"
                    ? s._(/*BTDS*/ "")
                    : e.code === "unsupported_encoding"
                      ? s._(/*BTDS*/ "")
                      : (function () {
                          throw Error(
                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                              e.code,
                          );
                        })();
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _(e) {
      return e == null
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [
            s._param("row number", r("intlNumUtils").formatNumber(e)),
          ]);
    }
    function f(e, t, n, o) {
      return e === "TOO_MANY_ROSTER_ENTRIES"
        ? s._(/*BTDS*/ "", [
            s._param(
              "maximum people",
              r("intlNumUtils").formatNumberWithThousandDelimiters(o, 0),
            ),
          ])
        : e === "INVALID_MEMBER_TAG" && t != null
          ? s._(/*BTDS*/ "", [
              s._param("row number", r("intlNumUtils").formatNumber(t)),
            ])
          : e === "INVALID_MEMBER_TAG" && n != null
            ? s._(/*BTDS*/ "", [
                s._param("name of someone already in the organization", n),
              ])
            : (e === "INVALID_ROSTER_ENTRY" ||
                  e === "DUPLICATE_ROSTER_CONTACT" ||
                  e === "DUPLICATE_EMAIL") &&
                t != null
              ? s._(/*BTDS*/ "", [
                  s._param("row number", r("intlNumUtils").formatNumber(t)),
                ])
              : (e === "INVALID_ROSTER_ENTRY" ||
                    e === "DUPLICATE_ROSTER_CONTACT" ||
                    e === "DUPLICATE_EMAIL") &&
                  n != null
                ? s._(/*BTDS*/ "", [
                    s._param("name of someone already in the organization", n),
                  ])
                : e === "INVALID_MEMBER_TAG" ||
                    e === "INVALID_ROSTER_ENTRY" ||
                    e === "DUPLICATE_ROSTER_CONTACT" ||
                    e === "DUPLICATE_EMAIL"
                  ? h()
                  : g();
    }
    function g() {
      return (
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] unrecognized roster validation error",
              ])),
          )
          .sendLogs("org-admin-roster-unknown-validation-reason"),
        h()
      );
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    ((l.getOrgAdminRosterUploadColumnLabel = c),
      (l.getOrgAdminRosterUploadFieldNames = d),
      (l.getCSVErrorMessage = m),
      (l.getCSVFileCountMessage = p),
      (l.getRosterReplaceValidationMessage = f));
  },
  226,
);
