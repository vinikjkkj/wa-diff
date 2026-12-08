__d(
  "WAWebIndividualNewChatMessageCappingBridgeApi",
  ["WAWebCmd", "cr:34786"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = n("cr:34786")) != null ? e : null,
      u = {
        individualNewChatMessageCappingStateChange: function () {
          s != null
            ? s.runTosGatingBatch(function () {
                return o("WAWebCmd").Cmd.newChatMessageCappingStateChange();
              })
            : o("WAWebCmd").Cmd.newChatMessageCappingStateChange();
        },
      };
    l.IndividualNewChatMessageCappingBridgeApi = u;
  },
  98,
);
