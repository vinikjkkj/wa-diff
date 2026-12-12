__d(
  "WAWebGroupMembershipFormWriteErrors",
  ["fbt", "WAWebGroupMembershipFormTypes"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return e === "save" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c(e, t) {
      var n =
        e instanceof
        o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveError
          ? e.code
          : o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveErrorCode
              .FAILED;
      return n ===
        o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveErrorCode
          .NOT_AVAILABLE
        ? s._(/*BTDS*/ "")
        : n ===
            o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveErrorCode
              .TOO_LARGE
          ? u()
          : n ===
              o("WAWebGroupMembershipFormTypes")
                .GroupMembershipFormSaveErrorCode.FAILED
            ? t === "save"
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "")
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    n,
                );
              })();
    }
    function d(e) {
      return e instanceof
        o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveError
        ? e.code ===
          o("WAWebGroupMembershipFormTypes").GroupMembershipFormSaveErrorCode
            .NOT_AVAILABLE
          ? "not_supported"
          : e.code ===
              o("WAWebGroupMembershipFormTypes")
                .GroupMembershipFormSaveErrorCode.TOO_LARGE
            ? "too_large"
            : e.code ===
                o("WAWebGroupMembershipFormTypes")
                  .GroupMembershipFormSaveErrorCode.FAILED
              ? "unknown"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e.code,
                  );
                })()
        : "unknown";
    }
    ((l.getGroupMembershipFormOfflineMessage = e),
      (l.getGroupMembershipFormTooLargeMessage = u),
      (l.getGroupMembershipFormWriteErrorMessage = c),
      (l.getGroupMembershipFormWriteFailure = d));
  },
  226,
);
