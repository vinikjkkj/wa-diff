__d(
  "WAWebWorkAccountHistoryAction",
  ["WAWebAeaHistoryChatType", "WAWebWorkAccountContactAction"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      await o("WAWebWorkAccountContactAction").rememberWorkAccounts(
        e
          .filter(function (e) {
            var t = e.nonE2EeType;
            return (
              o("WAWebAeaHistoryChatType").AeaHistoryChatType.cast(t) ===
              o("WAWebAeaHistoryChatType").AeaHistoryChatType.WORK
            );
          })
          .map(function (e) {
            var t = e.user;
            return t;
          }),
      );
    }
    l.rememberWorkAccountsFromHistory = e;
  },
  98,
);
