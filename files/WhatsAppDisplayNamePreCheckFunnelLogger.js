__d(
  "WhatsAppDisplayNamePreCheckFunnelLogger",
  ["BusinessOnboardingCriticalLogger", "BusinessOnboardingLoggingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map();
    function s(e, t, n) {
      o("BusinessOnboardingCriticalLogger").logBusinessOnboardingEvent(
        function () {
          return o("BusinessOnboardingLoggingUtils").buildLogData(
            { event: "FUNNEL_STEP", event_subtype: t, event_extra_data: n },
            { metaData: e.getMetadata(), loggerID: e.getLoggingID() },
          );
        },
      );
    }
    function u(t, n, r) {
      if (!(r == null || r === "UNAVAILABLE")) {
        var o = t.getLoggingID(),
          a = e.get(o);
        if (a == null) {
          var i = { shown: new Map(), lastStatus: null, isApproved: !1 };
          (e.set(o, i), (a = i));
        }
        var l = n.trim();
        if (!a.shown.has(l)) {
          var u = r === "LIKELY_APPROVED",
            c = a.lastStatus != null && a.lastStatus !== "LIKELY_APPROVED",
            d = u && !a.isApproved;
          (a.shown.set(l, r),
            (a.lastStatus = r),
            (a.isApproved = a.isApproved || u),
            s(t, "DISPLAY_NAME_PRE_CHECK_SHOWN", {
              pre_check_status: r,
              attempt: String(a.shown.size),
              is_retry: String(c),
              is_first_approval: String(d),
            }));
        }
      }
    }
    function c(t, n) {
      var r = e.get(t.getLoggingID());
      if (r != null) {
        var o = n == null ? null : r.shown.get(n.trim());
        s(t, "DISPLAY_NAME_PRE_CHECK_SUBMIT", {
          submitted_status: o == null ? "NONE" : o,
          attempts: String(r.shown.size),
          ever_approved: String(r.isApproved),
        });
      }
    }
    ((l.logDisplayNamePreCheckShown = u), (l.logDisplayNamePreCheckSubmit = c));
  },
  98,
);
