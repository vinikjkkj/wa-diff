__d(
  "WAWebConnectedAccountsWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumCaAppInstall",
    "WAWebWamEnumCaEntryPoint",
    "WAWebWamEnumConnectedAccountsAuthMethod",
    "WAWebWamEnumConnectedAccountsScreenAction",
    "WAWebWamEnumConnectedAccountsScreenType",
    "WAWebWamEnumConnectedAccountsUnlinkReason",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          ConnectedAccounts: [
            5458,
            {
              caAction: [
                1,
                o("WAWebWamEnumConnectedAccountsScreenAction")
                  .CONNECTED_ACCOUNTS_SCREEN_ACTION,
              ],
              caAppInstall: [7, o("WAWebWamEnumCaAppInstall").CA_APP_INSTALL],
              caAuthMethod: [
                9,
                o("WAWebWamEnumConnectedAccountsAuthMethod")
                  .CONNECTED_ACCOUNTS_AUTH_METHOD,
              ],
              caCampaignId: [11, e.TYPES.STRING],
              caEntryPoint: [4, o("WAWebWamEnumCaEntryPoint").CA_ENTRY_POINT],
              caError: [2, e.TYPES.STRING],
              caExtra: [10, e.TYPES.STRING],
              caFlowId: [6, e.TYPES.STRING],
              caScreen: [
                3,
                o("WAWebWamEnumConnectedAccountsScreenType")
                  .CONNECTED_ACCOUNTS_SCREEN_TYPE,
              ],
              caUnlinkReason: [
                13,
                o("WAWebWamEnumConnectedAccountsUnlinkReason")
                  .CONNECTED_ACCOUNTS_UNLINK_REASON,
              ],
              dedupKey: [12, e.TYPES.INTEGER],
              sequenceId: [8, e.TYPES.INTEGER],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { ConnectedAccounts: [] },
      );
    l.ConnectedAccountsWamEvent = s;
  },
  98,
);
