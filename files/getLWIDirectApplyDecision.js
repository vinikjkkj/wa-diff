__d(
  "getLWIDirectApplyDecision",
  ["LWIFormSyncState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(["FAILED", "NOT_SUBMITTED"]);
    function s(e, t, n, r) {
      var a = e == null ? void 0 : e.amounts;
      if (e == null) return "NO_ECHO";
      if (
        a == null ||
        t - e.sentAt > o("LWIFormSyncState").LWI_TYPED_AMOUNTS_TTL_MS
      )
        return "ECHO_EXPIRED";
      if (a.amountsMinor.length === 0) return "NO_ECHO";
      if (a.isQuestion) return "QUESTION";
      if (a.isNegated) return "NEGATED";
      if (a.amountsMinor.length > 1) return "SEVERAL_AMOUNTS";
      if (a.amountsMinor[0] !== n) return "AMOUNT_MISMATCH";
      if (
        r !== e.currency ||
        a.currencies.some(function (t) {
          return t !== e.currency;
        })
      )
        return "CURRENCY_MISMATCH";
      if (a.isOtherUnit) return "OTHER_UNIT";
      if (a.hasSetCue) {
        if (a.hasWordsAfterAmount) return "WORDS_AFTER_AMOUNT";
      } else return "NO_SET_CUE";
      return null;
    }
    function u(t) {
      if (t.isFinal)
        if (t.isNewest) {
          if (t.isHandled) return "HANDLED";
        } else return "NOT_LATEST";
      else return "NOT_FINAL";
      var n = s(t.typed, t.now, t.toMinor, t.currency);
      if (n != null) return n;
      if (t.liveForm !== t.form) return "STALE_FORM";
      if (t.liveMinor !== t.fromMinor) return "STALE_VALUE";
      var r = t.toMinor / t.fromMinor;
      if (r >= 0.5 && r <= 2) {
        if (t.isControlBusy) return "CONTROL_BUSY";
        if (t.previewMinor !== t.toMinor) return "ADJUSTED";
        if (t.isBusy) return "BUSY";
        if (t.isDocumentVisible) {
          if (t.submitStatus != null && !e.has(t.submitStatus))
            return "SUBMITTING";
        } else return "NOT_VISIBLE";
      } else return "LARGE_CHANGE";
      return null;
    }
    function c(e) {
      var t = u(e);
      return t == null ? { kind: "direct" } : { kind: "card", reason: t };
    }
    l.getLWIDirectApplyDecision = c;
  },
  98,
);
