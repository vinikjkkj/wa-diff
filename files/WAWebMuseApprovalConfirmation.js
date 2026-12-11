__d(
  "WAWebMuseApprovalConfirmation",
  [
    "fbt",
    "WALogger",
    "WAWebBotTosIds",
    "WAWebMuseApprovalNotice",
    "WAWebMuseGroupAgentPresence",
    "WAWebNoop",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react"));
    async function d(e, t, n) {
      if (!(await e())) return !1;
      if (!m(t())) return !0;
      if (n.aborted) return !1;
      var r = await f(p(n), n);
      return n.aborted
        ? !1
        : r === "shown"
          ? d(e, t, n)
          : r === "cannot_show" && m(t())
            ? (o("WAWebToastManager").ToastManager.open(
                c.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
              ),
              !1)
            : !0;
    }
    function m(e) {
      return e.some(function (e) {
        return o("WAWebMuseGroupAgentPresence").isMuseGroupAgent(e.id);
      });
    }
    async function p(t, n) {
      n === void 0 && (n = r("WAWebNoop"));
      var a = _(t, n),
        i = r("WAWebNoop"),
        l = new Promise(function (e) {
          i = e;
        }),
        s = !1;
      try {
        if (o("WAWebBotTosIds").getMuseGroupNonInitiatorNoticeId() == null)
          return (
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[MuseApprovalConfirmation] no member notice ID; the requests stay pending",
                ])),
            ),
            "cannot_show"
          );
        s = await o("WAWebMuseApprovalNotice").canApproveMuseAgentRequest({
          isCancelled: function () {
            return t.aborted;
          },
          onNuxClosed: function () {
            return i("shown");
          },
          onNuxNotOwed: function () {
            return i("not_owed");
          },
          onNuxOpenFailed: function () {
            return i("cannot_show");
          },
        });
      } finally {
        a();
      }
      return s ? "not_owed" : l;
    }
    function _(e, t) {
      var n = !1,
        r = function () {
          n || ((n = !0), e.removeEventListener("abort", r), t());
        };
      return (
        e.aborted ? r() : e.addEventListener("abort", r, { once: !0 }),
        r
      );
    }
    function f(e, t) {
      var n = r("WAWebNoop"),
        o = new Promise(function (e) {
          n = _(t, function () {
            return e("aborted");
          });
        });
      return Promise.race([e, o]).finally(function () {
        return n();
      });
    }
    ((l.confirmApprovalWithMuseNotice = d),
      (l.hasMuseAgentRequest = m),
      (l.showMuseNoticeBeforeApproval = p));
  },
  226,
);
