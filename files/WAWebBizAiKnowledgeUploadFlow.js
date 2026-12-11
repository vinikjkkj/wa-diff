__d(
  "WAWebBizAiKnowledgeUploadFlow",
  [
    "WAWebBizAiFlowLogging",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "DUPLICATE_FILE",
      s = (function () {
        function t(e, t, n) {
          var r = this,
            a = t.entryPoint,
            i = t.surface,
            l =
              i === void 0
                ? o("WAWebWamEnumSurfaceType").SURFACE_TYPE
                    .GEN_AI_AI_HUB_KNOWLEDGE_RESOURCE
                : i;
          ((this.$1 = o("WAWebBizAiFlowLogging").makeBizAiFlowId()),
            (this.$4 = 0),
            (this.$5 = 0),
            (this.$6 = 0),
            (this.$7 = []),
            (this.$8 = !1),
            (this.$9 = !1),
            (this.$10 = !1),
            (this.$3 = e),
            (this.$2 = { entryPoint: a, surface: l }),
            o("WAWebBizAiFlowLogging").logBizAiFlowStarted(
              "file_upload",
              this.$1,
              this.$2,
            ),
            (n == null ? void 0 : n.aborted) === !0
              ? ((this.$8 = !0),
                (this.$10 = !0),
                o("WAWebBizAiFlowLogging").logBizAiFlowDropoff(
                  "file_upload",
                  this.$1,
                  "back",
                  this.$2,
                ))
              : n == null ||
                n.addEventListener(
                  "abort",
                  function () {
                    return r.abandon();
                  },
                  { once: !0 },
                ));
        }
        var n = t.prototype;
        return (
          (n.trackFile = function () {
            var e = this,
              t = "uploading",
              n = function (r) {
                t === "uploading" &&
                  ((t = r ? "extracting" : "done"), e.$11(r));
              },
              r = function (r) {
                t === "extracting" && ((t = "done"), e.$12(r));
              };
            return {
              extractionSettled: function (t) {
                return r(u(t));
              },
              threw: function () {
                t === "extracting" ? r("exception") : n(!1);
              },
              uploadFailed: function () {
                return n(!1);
              },
              uploaded: function () {
                return n(!0);
              },
            };
          }),
          (n.abandon = function () {
            this.$9 && !this.$10
              ? ((this.$10 = !0),
                o("WAWebBizAiFlowLogging").logBizAiFlowDropoff(
                  "knowledge_extraction",
                  this.$1,
                  "back",
                  this.$2,
                ))
              : this.$8 ||
                ((this.$8 = !0),
                (this.$10 = !0),
                o("WAWebBizAiFlowLogging").logBizAiFlowDropoff(
                  "file_upload",
                  this.$1,
                  "back",
                  this.$2,
                ));
          }),
          (n.$11 = function (t) {
            t ? this.$4++ : this.$5++;
            var e = this.$4 + this.$5;
            this.$8 || e < this.$3 || ((this.$8 = !0), this.$13(), this.$14());
          }),
          (n.$12 = function (t) {
            (t == null ? this.$6++ : this.$7.push(t), this.$14());
          }),
          (n.$13 = function () {
            (this.$4 > 0 &&
              o("WAWebBizAiFlowLogging").logBizAiFlowTerminal(
                "finish_doc_upload",
                this.$1,
                "success",
                this.$2,
                { document_count: this.$4 },
              ),
              this.$5 > 0 &&
                o("WAWebBizAiFlowLogging").logBizAiFlowTerminal(
                  "finish_doc_upload",
                  this.$1,
                  "fail",
                  this.$2,
                  { document_count: this.$5 },
                ),
              this.$4 > 0
                ? ((this.$9 = !0),
                  o("WAWebBizAiFlowLogging").logBizAiFlowStarted(
                    "knowledge_extraction",
                    this.$1,
                    this.$2,
                  ))
                : (this.$10 = !0));
          }),
          (n.$14 = function () {
            var t = this.$6 + this.$7.length;
            !this.$9 ||
              this.$10 ||
              t < this.$4 ||
              ((this.$10 = !0),
              this.$15(),
              this.$7.length > 0 &&
                this.$7.every(function (t) {
                  return t === e;
                }) &&
                o("WAWebBizAiFlowLogging").logBizAiFlowEvent(
                  this.$2,
                  "error_dialog",
                  o("WAWebWamEnumSmbUserActionTypeEnum")
                    .SMB_USER_ACTION_TYPE_ENUM.VIEW,
                  { dialog_type: "duplicate_file", flow_id: this.$1 },
                ));
          }),
          (n.$15 = function () {
            var t =
              this.$6 > 0
                ? this.$7.filter(function (t) {
                    return t !== e;
                  })
                : this.$7;
            (t.length > 0 &&
              o("WAWebBizAiFlowLogging").logBizAiFlowTerminal(
                "knowledge_extraction_gql_response",
                this.$1,
                "fail",
                this.$2,
                { extraction_error_types: Array.from(new Set(t)).sort() },
              ),
              this.$6 > 0 &&
                o("WAWebBizAiFlowLogging").logBizAiFlowTerminal(
                  "knowledge_extraction_gql_response",
                  this.$1,
                  "success",
                  this.$2,
                  { document_count: this.$6 },
                ));
          }),
          t
        );
      })();
    function u(e) {
      var t;
      return e.isSuccess ? null : (t = e.error) != null ? t : "unknown";
    }
    l.WAWebBizAiKnowledgeUploadFlow = s;
  },
  98,
);
