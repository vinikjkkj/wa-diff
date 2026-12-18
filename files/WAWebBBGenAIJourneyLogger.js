__d(
  "WAWebBBGenAIJourneyLogger",
  ["WAWebBBGenAILogs", "WAWebBBUserJourneyLog"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e() {
        this.$1 = o("WAWebBBUserJourneyLog").logBusinessBroadcastUserJourney;
      }
      var t = e.prototype;
      return (
        (t.genAISuggestionsShown = function (t, n, r) {
          o("WAWebBBGenAILogs").genAISuggestionsShown(this.$1, t, n, r);
        }),
        (t.genAICardTapped = function (t) {
          o("WAWebBBGenAILogs").genAICardTapped(this.$1, t);
        }),
        (t.genAIRefreshTapped = function (t) {
          o("WAWebBBGenAILogs").genAIRefreshTapped(this.$1, t);
        }),
        (t.genAIErrorShown = function (t) {
          o("WAWebBBGenAILogs").genAIErrorShown(this.$1, t);
        }),
        (t.genAIErrorRetryTapped = function (t) {
          o("WAWebBBGenAILogs").genAIErrorRetryTapped(this.$1, t);
        }),
        (t.genAIDailyLimitHit = function (t) {
          o("WAWebBBGenAILogs").genAIDailyLimitHit(this.$1, t);
        }),
        (t.genAIModalClosed = function (t, n, r) {
          o("WAWebBBGenAILogs").genAIModalClosed(this.$1, t, n, r);
        }),
        (t.genAIAiTextUsed = function (t) {
          o("WAWebBBGenAILogs").genAIAiTextUsed(this.$1, t);
        }),
        (t.genAIAiTextCleared = function () {
          o("WAWebBBGenAILogs").genAIAiTextCleared(this.$1);
        }),
        (t.genAIChipTapped = function (t) {
          o("WAWebBBGenAILogs").genAIChipTapped(this.$1, t);
        }),
        (t.genAIInsufficientWordCountShown = function () {
          o("WAWebBBGenAILogs").genAIInsufficientWordCountShown(this.$1);
        }),
        (t.genAICreateModalDismissed = function () {
          o("WAWebBBGenAILogs").genAICreateModalDismissed(this.$1);
        }),
        (t.genAICreateModalSubmitted = function (t) {
          o("WAWebBBGenAILogs").genAICreateModalSubmitted(this.$1, t);
        }),
        (t.genAICreateModalViewed = function () {
          o("WAWebBBGenAILogs").genAICreateModalViewed(this.$1);
        }),
        (t.genAICustomizeBack = function (t) {
          o("WAWebBBGenAILogs").genAICustomizeBack(this.$1, t);
        }),
        (t.genAICustomizeOpened = function (t) {
          o("WAWebBBGenAILogs").genAICustomizeOpened(this.$1, t);
        }),
        (t.genAICustomizeUseMessage = function (t, n, r) {
          o("WAWebBBGenAILogs").genAICustomizeUseMessage({
            cardIndex: n,
            isOriginal: r,
            log: this.$1,
            refinementCount: t,
          });
        }),
        (t.genAIRefinementLoading = function () {
          o("WAWebBBGenAILogs").genAIRefinementLoading(this.$1);
        }),
        (t.genAIRefinementCompleted = function (t) {
          o("WAWebBBGenAILogs").genAIRefinementCompleted(this.$1, t);
        }),
        (t.genAIRefinementFailed = function (t) {
          o("WAWebBBGenAILogs").genAIRefinementFailed(this.$1, t);
        }),
        (t.genAIRefinementSubmitted = function (t, n, r) {
          o("WAWebBBGenAILogs").genAIRefinementSubmitted(this.$1, t, n, r);
        }),
        (t.genAIEntryPointViewed = function () {
          o("WAWebBBGenAILogs").genAIEntryPointViewed(this.$1);
        }),
        (t.genAIEntryPointClicked = function (t, n) {
          o("WAWebBBGenAILogs").genAIEntryPointClicked(this.$1, t, n);
        }),
        (t.genAITooltipImpression = function () {
          o("WAWebBBGenAILogs").genAITooltipImpression(this.$1);
        }),
        (t.genAINuxModalViewed = function () {
          o("WAWebBBGenAILogs").genAINuxModalViewed(this.$1);
        }),
        (t.genAINuxAcceptClicked = function () {
          o("WAWebBBGenAILogs").genAINuxAcceptClicked(this.$1);
        }),
        (t.genAINuxDismissClicked = function () {
          o("WAWebBBGenAILogs").genAINuxDismissClicked(this.$1);
        }),
        (t.genAINuxLinkClicked = function (t) {
          o("WAWebBBGenAILogs").genAINuxLinkClicked(this.$1, t);
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
