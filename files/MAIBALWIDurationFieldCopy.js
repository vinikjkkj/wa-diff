__d(
  "MAIBALWIDurationFieldCopy",
  ["fbt", "invariant", "CometLocalDate"],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e(e, t) {
      return t === "continuous"
        ? s._(/*BTDS*/ "", [s._plural(Number(e), "from")])
        : e === "continuous"
          ? s._(/*BTDS*/ "", [s._plural(Number(t), "to")])
          : s._(/*BTDS*/ "", [
              s._plural(Number(e), "from"),
              s._plural(Number(t), "to"),
            ]);
    }
    function c(e, t, n) {
      var o = r("CometLocalDate").fromISOString(n),
        a = o.format(
          o.getYear() === r("CometLocalDate").fromDate().getYear()
            ? "M j"
            : "M j, Y",
        );
      return t === e
        ? s._(/*BTDS*/ "", [s._param("date", a)])
        : s._(/*BTDS*/ "", [s._plural(t, "to"), s._param("date", a)]);
    }
    function d(e) {
      var t = e.endDate,
        n = e.requested,
        r = e.to;
      return r === "continuous"
        ? s._(/*BTDS*/ "")
        : t == null || n === "continuous"
          ? null
          : c(n, r, t);
    }
    function m(e, t, n) {
      var r =
          (t == null ? void 0 : t.status) === "ok" &&
          t.field === "duration_days"
            ? t
            : null,
        o = [];
      (r == null ? void 0 : r.turnsOffScaling) === !0 &&
        o.push(s._(/*BTDS*/ ""));
      var a = n == null ? void 0 : n.receipt,
        i = r == null ? void 0 : r.to,
        l =
          (n == null ? void 0 : n.action) === "apply" &&
          (a == null ? void 0 : a.status) !== "refused" &&
          (a == null ? void 0 : a.field) === "duration_days"
            ? String(a.from)
            : e.from;
      return {
        apply:
          e.to === "continuous"
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "", [
                s._plural(typeof i == "number" ? i : Number(e.to), "to"),
              ]),
        concerns: o,
        note: r == null ? null : d(r),
        resultNote:
          ((a == null ? void 0 : a.status) === "applied" ||
            (a == null ? void 0 : a.status) === "adjusted") &&
          a.note != null
            ? s._(/*BTDS*/ "")
            : null,
        undo:
          l === "continuous"
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "", [s._plural(Number(l), "from")]),
      };
    }
    function p(e, t) {
      return e === "STALE_VALUE"
        ? s._(/*BTDS*/ "")
        : e === "CONTINUOUS_UNAVAILABLE"
          ? s._(/*BTDS*/ "")
          : e === "FIELD_NOT_PATCHABLE"
            ? s._(/*BTDS*/ "")
            : e === "CONTROL_NOT_MOUNTED"
              ? s._(/*BTDS*/ "")
              : e === "CONTROL_DIRTY"
                ? s._(/*BTDS*/ "")
                : e === "STALE_FORM"
                  ? s._(/*BTDS*/ "")
                  : e === "LOCKED"
                    ? s._(/*BTDS*/ "")
                    : e === "SUBMITTING"
                      ? s._(/*BTDS*/ "")
                      : t === "preview"
                        ? s._(/*BTDS*/ "")
                        : s._(/*BTDS*/ "");
    }
    function _(e, t, n, r) {
      return r !== "continuous"
        ? e === "undo"
          ? s._(/*BTDS*/ "", [s._plural(r, "to")])
          : s._(/*BTDS*/ "", [s._plural(r, "to")])
        : t === "noop"
          ? s._(/*BTDS*/ "")
          : n === "continuous"
            ? e === "undo"
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "")
            : e === "undo"
              ? s._(/*BTDS*/ "", [s._plural(n, "requested")])
              : s._(/*BTDS*/ "", [s._plural(n, "requested")]);
    }
    function f(e) {
      var t = e.action,
        n = e.receipt;
      if (n.status === "refused")
        return t === "undo" && n.reason === "FORM_DIRTY"
          ? s._(/*BTDS*/ "")
          : t === "undo" && n.reason === "STALE_VALUE"
            ? s._(/*BTDS*/ "")
            : p(n.reason, "result");
      n.field === "duration_days" || u(0, 185240, n.field);
      var r = n.requested,
        o = n.to;
      return n.status === "committed_unsettled"
        ? s._(/*BTDS*/ "")
        : o === "continuous" || r === "continuous"
          ? _(t, n.status, r, o)
          : n.status === "noop"
            ? s._(/*BTDS*/ "", [s._plural(o, "to")])
            : n.status === "applied"
              ? t === "undo"
                ? s._(/*BTDS*/ "", [s._plural(o, "to")])
                : s._(/*BTDS*/ "", [s._plural(o, "to")])
              : t === "undo"
                ? s._(/*BTDS*/ "", [
                    s._plural(r, "requested"),
                    s._plural(o, "to"),
                  ])
                : e.isClamped === !0
                  ? s._(/*BTDS*/ "", [
                      s._plural(o, "to"),
                      s._plural(r, "requested"),
                    ])
                  : s._(/*BTDS*/ "", [
                      s._plural(r, "requested"),
                      s._plural(o, "to"),
                    ]);
    }
    function g(e) {
      return (
        e.field === "duration_days" || u(0, 185240, e.field),
        e.note == null ? null : s._(/*BTDS*/ "")
      );
    }
    var h = {
      describeProposal: e,
      describeRefusal: p,
      describeResult: f,
      describeUndoDisclosure: g,
    };
    ((l.describeLWIDurationProposal = e),
      (l.getLWIDurationCardCopy = m),
      (l.describeLWIDurationRefusal = p),
      (l.describeLWIDurationResult = f),
      (l.describeLWIDurationUndoDisclosure = g),
      (l.durationFieldCopy = h));
  },
  226,
);
