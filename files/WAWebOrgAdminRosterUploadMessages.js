__d(
  "WAWebOrgAdminRosterUploadMessages",
  ["fbt", "WALogger", "WAWebOrgAdminRosterCSVParser", "intlNumUtils"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = 1048576;
    function c(e, t) {
      return e === ""
        ? s._(/*BTDS*/ "", [
            s._param("column number", r("intlNumUtils").formatNumber(t + 1)),
          ])
        : e;
    }
    function d(e, t, n) {
      var r, o;
      return (
        n === void 0 && (n = !0),
        e === "first_name" && !n
          ? s._(/*BTDS*/ "")
          : e === "first_name"
            ? s._(/*BTDS*/ "")
            : e === "last_name"
              ? s._(/*BTDS*/ "")
              : e === "email"
                ? s._(/*BTDS*/ "")
                : e === "phone"
                  ? s._(/*BTDS*/ "")
                  : e === "member_tag"
                    ? (r = t == null ? void 0 : t.memberTagName) != null
                      ? r
                      : s._(/*BTDS*/ "")
                    : e === "secondary_member_tag"
                      ? (o = t == null ? void 0 : t.secondaryMemberTagName) !=
                        null
                        ? o
                        : s._(/*BTDS*/ "")
                      : e === "skip"
                        ? s._(/*BTDS*/ "")
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                e,
                            );
                          })()
      );
    }
    function m() {
      return {
        email: d("email").toString(),
        first_name: d("first_name").toString(),
        last_name: d("last_name").toString(),
        phone: d("phone").toString(),
      };
    }
    function p(e, t) {
      return e.code === "empty_roster"
        ? s._(/*BTDS*/ "")
        : e.code === "excel_file"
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
                      r("intlNumUtils").formatNumberWithThousandDelimiters(
                        t,
                        0,
                      ),
                    ),
                  ])
                : e.code === "invalid_headers"
                  ? s._(/*BTDS*/ "")
                  : e.code === "row_field_count_mismatch"
                    ? f(e.rowNumber)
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
    function _() {
      return s._(/*BTDS*/ "");
    }
    function f(e) {
      return e == null
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [
            s._param("row number", r("intlNumUtils").formatNumber(e)),
          ]);
    }
    function g(e, t, n, o) {
      return e === "STILL_SAVING"
        ? h()
        : e === "TOO_MANY_ROSTER_ENTRIES"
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
                      s._param(
                        "name of someone already in the organization",
                        n,
                      ),
                    ])
                  : e === "INVALID_MEMBER_TAG" ||
                      e === "INVALID_ROSTER_ENTRY" ||
                      e === "DUPLICATE_ROSTER_CONTACT" ||
                      e === "DUPLICATE_EMAIL"
                    ? C()
                    : y();
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    function y() {
      return (
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] unrecognized roster validation error",
              ])),
          )
          .sendLogs("org-admin-roster-unknown-validation-reason"),
        C()
      );
    }
    function C() {
      return s._(/*BTDS*/ "");
    }
    ((l.getOrgAdminRosterUploadColumnName = c),
      (l.getOrgAdminRosterUploadColumnLabel = d),
      (l.getOrgAdminRosterUploadFieldNames = m),
      (l.getCSVErrorMessage = p),
      (l.getCSVFileCountMessage = _),
      (l.getRosterReplaceValidationMessage = g),
      (l.getOrgAdminStillSavingMessage = h),
      (l.getServerRowValidationMessage = C));
  },
  226,
);
