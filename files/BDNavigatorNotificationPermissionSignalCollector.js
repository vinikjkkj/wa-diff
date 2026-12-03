__d(
  "BDNavigatorNotificationPermissionSignalCollector",
  [
    "BDSignalCollectorBase",
    "ErrorSignalValueType",
    "SignalErrorValueTypeDef",
    "StringSignalValueType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
        function t() {
          return e.call(this, u.signalType) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.executeAsyncSignalCollection = async function () {
            var e;
            try {
              if (navigator.permissions) {
                var t = await navigator.permissions.query({
                  name: "notifications",
                });
                e = new (r("StringSignalValueType"))(
                  Date.now(),
                  this.getContext(),
                  t.state,
                );
              } else
                e = new (r("ErrorSignalValueType"))(
                  Date.now(),
                  this.getContext(),
                  new (o("SignalErrorValueTypeDef").SignalErrorValueTypeDef)(
                    3,
                    "navigator.permissions not supported",
                  ),
                );
            } catch (t) {
              e = new (r("ErrorSignalValueType"))(
                Date.now(),
                this.getContext(),
                new (o("SignalErrorValueTypeDef").SignalErrorValueTypeDef)(
                  3,
                  "notifications cannot be queried from navigator.permissions",
                ),
              );
            }
            return { valueOrError: e };
          }),
          t
        );
      })(r("BDSignalCollectorBase")),
      s = null,
      u = {
        signalType: 30008,
        get: function () {
          return (s == null && (s = new e()), s);
        },
      },
      c = u;
    l.default = c;
  },
  98,
);
