__d(
  "RuleEngineTypedLogger",
  ["Banzai", "GeneratedLoggerUtils"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
        function e() {
          this.$1 = {};
        }
        var t = e.prototype;
        return (
          (t.log = function (t) {
            n("GeneratedLoggerUtils").log(
              "logger:RuleEngineLoggerConfig",
              this.$1,
              n("Banzai").BASIC,
              t,
            );
          }),
          (t.logVital = function (t) {
            n("GeneratedLoggerUtils").log(
              "logger:RuleEngineLoggerConfig",
              this.$1,
              n("Banzai").VITAL,
              t,
            );
          }),
          (t.logImmediately = function (t) {
            n("GeneratedLoggerUtils").log(
              "logger:RuleEngineLoggerConfig",
              this.$1,
              { signal: !0 },
              t,
            );
          }),
          (t.clear = function () {
            return ((this.$1 = {}), this);
          }),
          (t.getData = function () {
            return babelHelpers.extends({}, this.$1);
          }),
          (t.updateData = function (t) {
            return ((this.$1 = babelHelpers.extends({}, this.$1, t)), this);
          }),
          (t.setActualEventTime = function (t) {
            return ((this.$1.actual_event_time = t), this);
          }),
          (t.setAPIFbtraceID = function (t) {
            return ((this.$1.api_fbtrace_id = t), this);
          }),
          (t.setConditionTranslationRetryCount = function (t) {
            return ((this.$1.condition_translation_retry_count = t), this);
          }),
          (t.setEndTime = function (t) {
            return ((this.$1.end_time = t), this);
          }),
          (t.setEvaluationType = function (t) {
            return ((this.$1.evaluation_type = t), this);
          }),
          (t.setEvent = function (t) {
            return ((this.$1.event = t), this);
          }),
          (t.setException = function (t) {
            return ((this.$1.exception = t), this);
          }),
          (t.setExecutionType = function (t) {
            return ((this.$1.execution_type = t), this);
          }),
          (t.setIsMobile = function (t) {
            return ((this.$1.is_mobile = t), this);
          }),
          (t.setJewelMessage = function (t) {
            return ((this.$1.jewel_message = t), this);
          }),
          (t.setNotificationClass = function (t) {
            return ((this.$1.notification_class = t), this);
          }),
          (t.setObjectIds = function (t) {
            return (
              (this.$1.object_ids = n("GeneratedLoggerUtils").serializeVector(
                t,
              )),
              this
            );
          }),
          (t.setResult = function (t) {
            return ((this.$1.result = t), this);
          }),
          (t.setRuleIds = function (t) {
            return (
              (this.$1.rule_ids = n("GeneratedLoggerUtils").serializeVector(t)),
              this
            );
          }),
          (t.setRulesPageURISource = function (t) {
            return ((this.$1.rules_page_uri_source = t), this);
          }),
          (t.setScheduleType = function (t) {
            return ((this.$1.schedule_type = t), this);
          }),
          (t.setStartTime = function (t) {
            return ((this.$1.start_time = t), this);
          }),
          (t.setTargetAccountID = function (t) {
            return ((this.$1.target_account_id = t), this);
          }),
          (t.setTargetUserID = function (t) {
            return ((this.$1.target_user_id = t), this);
          }),
          (t.setTargetXcontroller = function (t) {
            return ((this.$1.target_xcontroller = t), this);
          }),
          (t.setUserIds = function (t) {
            return (
              (this.$1.user_ids = n("GeneratedLoggerUtils").serializeVector(t)),
              this
            );
          }),
          e
        );
      })(),
      l = {
        actual_event_time: !0,
        api_fbtrace_id: !0,
        condition_translation_retry_count: !0,
        end_time: !0,
        evaluation_type: !0,
        event: !0,
        exception: !0,
        execution_type: !0,
        is_mobile: !0,
        jewel_message: !0,
        notification_class: !0,
        object_ids: !0,
        result: !0,
        rule_ids: !0,
        rules_page_uri_source: !0,
        schedule_type: !0,
        start_time: !0,
        target_account_id: !0,
        target_user_id: !0,
        target_xcontroller: !0,
        user_ids: !0,
      };
    i.default = e;
  },
  66,
);
