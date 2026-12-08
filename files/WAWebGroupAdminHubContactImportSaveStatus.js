__d(
  "WAWebGroupAdminHubContactImportSaveStatus",
  ["fbt", "react"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = 2,
      d = { kind: "idle" };
    function m(e) {
      return (
        e.kind === "done" && !e.aborted && e.failedCount > 0 && e.retryCount < c
      );
    }
    function p(e) {
      return e.kind === "done" && !m(e);
    }
    function _(e, t) {
      return t.kind !== "done"
        ? {
            nextRetryCount: 0,
            priorFailedRows: [],
            priorSaved: 0,
            priorSkipped: 0,
            rowsToSave: e,
          }
        : {
            nextRetryCount: t.retryCount + 1,
            priorFailedRows: t.failedRows,
            priorSaved: t.savedCount,
            priorSkipped: t.skippedCount,
            rowsToSave: t.failedRows.length > 0 ? t.failedRows : e,
          };
    }
    function f(e, t, n, r, o) {
      return e && t === 0 && n === 0 && r.length === 0 ? o : r;
    }
    function g(e, t, n) {
      return e.kind !== "idle"
        ? s._(/*BTDS*/ "")
        : t
          ? n
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function h(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.kind === "saving"
        ? s._(/*BTDS*/ "")
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "done"
          ? s._(/*BTDS*/ "")
          : ((typeof e == "object" && e !== null) || typeof e == "function") &&
              e.kind === "idle"
            ? s._(/*BTDS*/ "")
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function y(e) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "saving"
        )
          return s._(/*BTDS*/ "");
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "done" &&
          "aborted" in t &&
          "failedCount" in t &&
          "savedCount" in t &&
          "skippedCount" in t
        ) {
          var n = t.aborted,
            r = t.failedCount,
            o = t.savedCount,
            a = t.skippedCount;
          return C(n, r, o, a, m(e));
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "idle"
        )
          return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(e);
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e, t, n, r, o) {
      var a = [],
        i = b(e, t, n);
      return (
        i != null && a.push(i),
        r > 0 && a.push(s._(/*BTDS*/ "", [s._plural(r, "number")])),
        o && a.push(s._(/*BTDS*/ "")),
        a.map(function (e, t) {
          return u.jsxs(u.Fragment, { children: [t > 0 ? " " : null, e] }, t);
        })
      );
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e, t, n) {
      return e
        ? v(t, n)
        : t === 0
          ? n > 0
            ? s._(/*BTDS*/ "", [s._plural(n, "number")])
            : null
          : n === 0
            ? s._(/*BTDS*/ "", [s._plural(t, "number")])
            : s._(/*BTDS*/ "", [
                s._plural(n, "savedCount"),
                s._plural(t, "failedCount"),
              ]);
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(e, t) {
      return t > 0 && e > 0
        ? s._(/*BTDS*/ "", [
            s._plural(t, "savedCount"),
            s._plural(e, "failedCount"),
          ])
        : t > 0
          ? s._(/*BTDS*/ "", [s._plural(t, "number")])
          : e > 0
            ? s._(/*BTDS*/ "", [s._plural(e, "number")])
            : s._(/*BTDS*/ "");
    }
    ((v.displayName = v.name + " [from " + i.id + "]"),
      (l.MAX_SAVE_RETRIES = c),
      (l.IDLE_SAVE_STATE = d),
      (l.canRetrySave = m),
      (l.isSaveTerminal = p),
      (l.getSaveAttempt = _),
      (l.resolveNextFailedRows = f),
      (l.getPreviewNotice = g),
      (l.getSaveButtonLabel = h),
      (l.getSaveStatus = y));
  },
  226,
);
