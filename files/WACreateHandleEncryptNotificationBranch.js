__d(
  "WACreateHandleEncryptNotificationBranch",
  [
    "Promise",
    "WALogger",
    "WAResultOrError",
    "WASmaxDecisionTreeUtils",
    "WASmaxPreKeysNotificationContactIDChangedRPC",
    "WASmaxPreKeysNotificationLowCountRPC",
    "WATimeUtils",
    "WAUnknownStanzaError",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(t) {
      var r,
        a = (r = t.prekey) != null ? r : {},
        i = a.handlePrekeyContactIDChangedNotification,
        l = a.handlePrekeyLowCountNotification;
      return function (r) {
        var t = o("WASmaxDecisionTreeUtils").firstChild(r);
        if (t.success === !1)
          return (
            o("WALogger").ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "parseEncryptNotification notification without children",
                ])),
            ),
            (s || (s = n("Promise"))).resolve(
              o("WAUnknownStanzaError").unknownStanzaError,
            )
          );
        var a = t.value.tag;
        switch (a) {
          case "count":
            if (l != null) {
              var u = o(
                  "WASmaxPreKeysNotificationLowCountRPC",
                ).receiveNotificationLowCountRPC(r),
                c = u.makeNotificationLowCountResponseAck,
                d = u.parsedRequest,
                m = d.id,
                p = d.offline,
                _ = d.t,
                f = o("WATimeUtils").castToUnixTime(_);
              return l({
                makeAck: c,
                id: m,
                offline: p,
                serverTs: f,
                encryptType: a,
              }).then(o("WAResultOrError").makeResult);
            }
            break;
          case "identity":
            if (i != null) {
              var g = o(
                  "WASmaxPreKeysNotificationContactIDChangedRPC",
                ).receiveNotificationContactIDChangedRPC(r),
                h = g.makeNotificationContactIDChangedResponseAck,
                y = g.parsedRequest,
                C = y.id,
                b = y.offline,
                v = y.t,
                S = o("WATimeUtils").castToUnixTime(v);
              return i({
                makeAck: h,
                id: C,
                offline: b,
                serverTs: S,
                encryptType: a,
              }).then(o("WAResultOrError").makeResult);
            }
            break;
        }
        return (s || (s = n("Promise"))).resolve(
          o("WAUnknownStanzaError").unknownStanzaError,
        );
      };
    }
    l.createHandleEncryptNotification = u;
  },
  98,
);
