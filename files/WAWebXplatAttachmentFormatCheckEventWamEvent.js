__d(
  "WAWebXplatAttachmentFormatCheckEventWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumFormatCheckClassifierRouteType",
    "WAWebWamEnumFormatCheckDataSourceType",
    "WAWebWamEnumFormatCheckExecutionStatusType",
    "WAWebWamEnumFormatCheckRuleIdType",
    "WAWebWamEnumFormatCheckSeverityType",
    "WAWebWamEnumFormatCheckSignalTypeType",
    "WAWebWamEnumFormatCheckSurfaceType",
    "WAWebWamEnumWamediaMp4opsAudioStreamType",
    "WAWebWamEnumWamediaMp4opsVideoStreamType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          XplatAttachmentFormatCheckEvent: [
            4472,
            {
              formatCheckAudioStreamType: [
                18,
                o("WAWebWamEnumWamediaMp4opsAudioStreamType")
                  .WAMEDIA_MP4OPS_AUDIO_STREAM_TYPE,
              ],
              formatCheckClassifierRoute: [
                20,
                o("WAWebWamEnumFormatCheckClassifierRouteType")
                  .FORMAT_CHECK_CLASSIFIER_ROUTE_TYPE,
              ],
              formatCheckClassifyFlags: [21, e.TYPES.INTEGER],
              formatCheckContentLength: [1, e.TYPES.INTEGER],
              formatCheckDataSource: [
                12,
                o("WAWebWamEnumFormatCheckDataSourceType")
                  .FORMAT_CHECK_DATA_SOURCE_TYPE,
              ],
              formatCheckExecutionStatus: [
                22,
                o("WAWebWamEnumFormatCheckExecutionStatusType")
                  .FORMAT_CHECK_EXECUTION_STATUS_TYPE,
              ],
              formatCheckExpectedMmsType: [13, e.TYPES.INTEGER],
              formatCheckExtensionDetected: [2, e.TYPES.STRING],
              formatCheckExtensionHint: [3, e.TYPES.STRING],
              formatCheckFileSize: [4, e.TYPES.INTEGER],
              formatCheckLoggingVersion: [23, e.TYPES.INTEGER],
              formatCheckMimetypeDetected: [5, e.TYPES.STRING],
              formatCheckMimetypeHint: [6, e.TYPES.STRING],
              formatCheckReason: [9, e.TYPES.INTEGER],
              formatCheckReturnCode: [7, e.TYPES.INTEGER],
              formatCheckRuleId: [
                14,
                o("WAWebWamEnumFormatCheckRuleIdType")
                  .FORMAT_CHECK_RULE_ID_TYPE,
              ],
              formatCheckScore: [10, e.TYPES.INTEGER],
              formatCheckSeverity: [
                15,
                o("WAWebWamEnumFormatCheckSeverityType")
                  .FORMAT_CHECK_SEVERITY_TYPE,
              ],
              formatCheckSignalType: [
                17,
                o("WAWebWamEnumFormatCheckSignalTypeType")
                  .FORMAT_CHECK_SIGNAL_TYPE_TYPE,
              ],
              formatCheckSurface: [
                24,
                o("WAWebWamEnumFormatCheckSurfaceType")
                  .FORMAT_CHECK_SURFACE_TYPE,
              ],
              formatCheckTimeElapsedNs: [8, e.TYPES.INTEGER],
              formatCheckVersionString: [11, e.TYPES.STRING],
              formatCheckVideoStreamType: [
                19,
                o("WAWebWamEnumWamediaMp4opsVideoStreamType")
                  .WAMEDIA_MP4OPS_VIDEO_STREAM_TYPE,
              ],
            },
            [1, 1e3, 1e4],
            "private",
            113760892,
          ],
        },
        { XplatAttachmentFormatCheckEvent: [] },
      );
    l.XplatAttachmentFormatCheckEventWamEvent = s;
  },
  98,
);
