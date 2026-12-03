__d(
  "MAWGetReceiverFetchInfoApi",
  ["FBLogger", "MpsReceiverFetchCache", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = async function (t) {
      try {
        if (t.receiverFetchType === "xma") {
          var e = await o(
            "MpsReceiverFetchCache",
          ).getOrFetchXMAReceiverFetchInfo(t.receiverFetchId, t.qplInstanceKey);
          return (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.type === "data" &&
              "rawData" in e
            ) {
              var t = e.rawData;
              return { xmaDataclass: t.xmaDataclass };
            }
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.type === "error" &&
              "errorCode" in e
            ) {
              var n = e.errorCode;
              return { xmaErrorCode: n };
            }
            if (e != null)
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
          })(e);
        }
        var n = await o(
          "MpsReceiverFetchCache",
        ).getOrFetchStickerReceiverFetchInfo(t.receiverFetchId);
        if (n != null) return n;
      } catch (e) {
        r("FBLogger")("maw_receiver_fetch")
          .catching(r("getErrorSafe")(e))
          .mustfix(
            "MPS receiver fetch bridge failed for receiverFetchType: %s",
            t.receiverFetchType,
          );
      }
    };
    l.getReceiverFetchInfo = e;
  },
  98,
);
