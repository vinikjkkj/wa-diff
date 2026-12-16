__d(
  "WAWebTextStatusAction",
  [
    "fbt",
    "WATimeUtils",
    "WAWebActionToast.react",
    "WAWebApiTextStatusSuggestions",
    "WAWebBackendErrors",
    "WAWebContactCollection",
    "WAWebContactTextStatusBridge",
    "WAWebEphemeralAboutDurationsUtils",
    "WAWebTextStatusUtils",
    "WAWebToastManager",
    "WAWebUpdateTextStatusForContact",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = 6e4,
      d = new Map();
    function m(e) {
      var t = d.get(e);
      return t == null ? !1 : Date.now() - t < c ? !0 : (d.delete(e), !1);
    }
    function p(e) {
      var t = e.contactModel,
        n = e.id,
        r = e.lastUpdateTime,
        a = t == null ? void 0 : t.promises.getTextStatus;
      if (a != null) return { fetchPromise: a, isOwnFetch: !1 };
      var i = o("WAWebContactTextStatusBridge").getTextStatus(n, r);
      return (
        t != null &&
          ((t.promises.getTextStatus = i),
          i.finally(function () {
            t.promises.getTextStatus === i && delete t.promises.getTextStatus;
          })),
        { fetchPromise: i, isOwnFetch: !0 }
      );
    }
    async function _(e, t) {
      if (!e.isPSA()) {
        var n = e.toString();
        if (!m(n)) {
          var r = o("WAWebContactCollection").ContactCollection.get(e),
            a = p({ contactModel: r, id: e, lastUpdateTime: t }),
            i = a.fetchPromise,
            l = a.isOwnFetch,
            s = await i;
          if (l) {
            if (s.error) {
              (d.set(n, Date.now()),
                s.error instanceof
                  o("WAWebBackendErrors").ServerStatusCodeError &&
                  s.error.statusCode === 401 &&
                  o(
                    "WAWebUpdateTextStatusForContact",
                  ).updateTextStatusForContact({
                    contactId: e,
                    textString: null,
                    emoji: null,
                    ephemeralDuration: null,
                    newUpdateTime: o("WAWebTextStatusUtils")
                      .TEXT_STATUS_NOT_AUTHORIZED,
                    source: "fetch",
                  }));
              return;
            }
            (d.delete(n),
              o("WAWebUpdateTextStatusForContact").updateTextStatusForContact({
                contactId: e,
                textString: s.text,
                emoji: s.emoji,
                ephemeralDuration: s.ephemeralDurationSeconds,
                newUpdateTime: s.lastUpdateTime,
                source: "fetch",
              }));
          }
        }
      }
    }
    async function f(e) {
      var t = g(e);
      if (t != null) {
        var n = await t.pendingAction;
        if (!(await t.accepted)) throw n != null ? n : t.failedAction;
        return n;
      }
    }
    function g(e) {
      var t = e.duration,
        n = e.emoji,
        r = e.isUndoAction,
        a = r === void 0 ? !1 : r,
        i = e.text,
        l = e.toastId,
        c = l === void 0 ? o("WAWebActionToast.react").genId() : l,
        d = o("WAWebContactCollection").ContactCollection.getMeContact();
      if (!d) return null;
      var m = !i && !n,
        p = o("WAWebContactTextStatusBridge").setTextStatus(i, n, t),
        _ = s._(/*BTDS*/ ""),
        f = s._(/*BTDS*/ ""),
        h = new (o("WAWebActionToast.react").ActionType)(_),
        y = C(d),
        b = p
          .then(function (e) {
            if (e.result === "SUCCESS") {
              o("WAWebUpdateTextStatusForContact").updateTextStatusForContact({
                contactId: d.id,
                textString: i,
                emoji: n,
                ephemeralDuration: t,
                newUpdateTime: m ? 0 : o("WATimeUtils").unixTime(),
                source: "set-self",
              });
              var r = a
                ? void 0
                : {
                    actionText: s._(/*BTDS*/ ""),
                    actionHandler: async function () {
                      var e;
                      return (e = g(
                        babelHelpers.extends({}, y, {
                          isUndoAction: !0,
                          toastId: c,
                        }),
                      )) == null
                        ? void 0
                        : e.pendingAction;
                    },
                  };
              return new (o("WAWebActionToast.react").ActionType)(_, r);
            } else if (e.result === "FAILURE")
              return new (o("WAWebActionToast.react").ActionType)(f);
          })
          .catch(function (e) {
            throw new (o("WAWebActionToast.react").ActionType)(f, {
              actionText: s._(/*BTDS*/ ""),
              actionHandler: async function () {
                var e;
                return (e = g({
                  duration: t,
                  emoji: n,
                  isUndoAction: a,
                  text: i,
                  toastId: c,
                })) == null
                  ? void 0
                  : e.pendingAction;
              },
            });
          });
      return (
        o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebActionToast.react").ActionToast, {
            id: c,
            initialAction: h,
            pendingAction: b,
          }),
        ),
        {
          accepted: p.then(
            function (e) {
              return e.result === "SUCCESS";
            },
            function () {
              return !1;
            },
          ),
          failedAction: new (o("WAWebActionToast.react").ActionType)(f),
          pendingAction: b,
        }
      );
    }
    async function h() {
      return o("WAWebApiTextStatusSuggestions").getTextStatusSuggestions();
    }
    async function y(e) {
      var t = e.slice(0, o("WAWebTextStatusUtils").SUGGESTIONS_MAX_COUNT);
      return o("WAWebApiTextStatusSuggestions").setTextStatusSuggestions(t);
    }
    function C(e) {
      var t;
      return o("WAWebTextStatusUtils").hasTextStatusSet({
        textStatusEmoji: e.textStatusEmoji,
        textStatusEphemeralDuration: e.textStatusEphemeralDuration,
        textStatusExpiryTs: e.textStatusExpiryTs,
        textStatusLastUpdateTime: e.textStatusLastUpdateTime,
        textStatusString: e.textStatusString,
      })
        ? {
            duration:
              (t = e.textStatusEphemeralDuration) != null
                ? t
                : o("WAWebEphemeralAboutDurationsUtils")
                    .defaultTextStatusEphemeralDuration,
            emoji: e.textStatusEmoji,
            text: e.textStatusString,
          }
        : {
            duration: o("WAWebEphemeralAboutDurationsUtils")
              .defaultTextStatusEphemeralDuration,
            emoji: null,
            text: null,
          };
    }
    ((l.getTextStatus = _),
      (l.setMyTextStatus = f),
      (l.getSuggestions = h),
      (l.setSuggestions = y));
  },
  226,
);
