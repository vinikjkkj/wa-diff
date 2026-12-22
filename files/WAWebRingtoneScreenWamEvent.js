__d(
  "WAWebRingtoneScreenWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumRingtoneEntryType",
    "WAWebWamEnumRingtoneResetReasonType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          RingtoneScreen: [
            7608,
            {
              dedupKey: [8, e.TYPES.INTEGER],
              premiumRingtonesDownloadedCount: [1, e.TYPES.INTEGER],
              ringtoneChangeApplied: [2, e.TYPES.BOOLEAN],
              ringtoneId: [3, e.TYPES.STRING],
              ringtoneReset: [7, e.TYPES.BOOLEAN],
              ringtoneResetReason: [
                9,
                o("WAWebWamEnumRingtoneResetReasonType")
                  .RINGTONE_RESET_REASON_TYPE,
              ],
              ringtoneSelectionCancelled: [4, e.TYPES.BOOLEAN],
              ringtoneSource: [
                5,
                o("WAWebWamEnumRingtoneEntryType").RINGTONE_ENTRY_TYPE,
              ],
              ringtoneSubscribeSelected: [6, e.TYPES.BOOLEAN],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { RingtoneScreen: [] },
      );
    l.RingtoneScreenWamEvent = s;
  },
  98,
);
