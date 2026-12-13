__d(
  "WAWebVoipCheckOngoingCalls",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebCallCollection",
    "WAWebMsgGetters",
    "WAWebVoipGatingUtils",
    "WAWebVoipInitEventEmitter",
    "WAWebVoipOngoingCallCollection",
    "WAWebVoipStackInterface",
    "WAWebVoipTransferredGroupCallJoin",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Map();
    async function u() {
      if (
        o("WAWebVoipInitEventEmitter").VoipInitEventEmitter.getIsVoipInited()
      ) {
        var e = await o("WAWebVoipStackInterface").getVoipStackInterface();
        if (e != null) {
          await o(
            "WAWebVoipOngoingCallCollection",
          ).WAWebVoipOngoingCallCollection.waitUntilLoaded();
          var t = o(
            "WAWebVoipOngoingCallCollection",
          ).WAWebVoipOngoingCallCollection.getModelsArray();
          if (t.length !== 0) {
            var n = [],
              r = [];
            for (var a of t) {
              var i,
                l = (i = a.id) == null ? void 0 : i.id,
                s = a.callCreator;
              l != null && s != null && (n.push(l), r.push(s.toString()));
            }
            n.length > 0 && (await e.checkOngoingCalls(n, r));
          }
        }
      }
    }
    async function c(t) {
      var n,
        a,
        i = (n = r("WAWebCallCollection").activeCall) == null ? void 0 : n.id;
      if (
        !(
          !o(
            "WAWebVoipInitEventEmitter",
          ).VoipInitEventEmitter.getIsVoipInited() ||
          i === t ||
          i === o("WAWebVoipTransferredGroupCallJoin").getGroupCallIdToJoin(t)
        )
      ) {
        var l =
            (a = o(
              "WAWebVoipOngoingCallCollection",
            ).WAWebVoipOngoingCallCollection.getByCallId(t)) == null
              ? void 0
              : a.callCreator,
          u = o("WATimeUtils").unixTimeMs(),
          c = s.get(t);
        if (
          !(
            l == null ||
            (c != null && u - c < o("WATimeUtils").MINUTE_MILLISECONDS) ||
            !o("WAWebVoipGatingUtils").isEndedCallJoinGuardEnabled()
          )
        ) {
          d(t, u);
          try {
            var m = await o("WAWebVoipStackInterface").getVoipStackInterface();
            await (m == null
              ? void 0
              : m.checkOngoingCalls([t], [l.toString()]));
          } catch (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: checking one ongoing call failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t));
          }
        }
      }
    }
    function d(e, t) {
      for (var n of s) {
        var r = n[0],
          a = n[1];
        t - a >= o("WATimeUtils").MINUTE_MILLISECONDS && s.delete(r);
      }
      s.set(e, t);
    }
    function m(e) {
      return e != null && o("WAWebMsgGetters").getIsCallLink(e) !== !0
        ? o("WAWebMsgGetters").getCallId(e)
        : null;
    }
    ((l.checkOngoingCalls = u),
      (l.checkOngoingCall = c),
      (l.getGroupCallIdToCheck = m));
  },
  98,
);
