__d(
  "AdsPixelPickerStore",
  [
    "AdsDataAtom",
    "AdsPixelDialogTypes",
    "AdsPixelViewDialogTypeChangeDataActionFlux",
    "AdsPixelViewOutcomeBasePixelChangeDataActionFlux",
    "FluxStore",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (t) {
        function n() {
          return t.call(this, e || (e = r("AdsDataAtom"))) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.__getActionTypes = function () {
            return [
              o("AdsPixelViewDialogTypeChangeDataActionFlux").actionType,
              o("AdsPixelViewOutcomeBasePixelChangeDataActionFlux").actionType,
            ];
          }),
          (a.__onDispatch = function (t) {
            var e = t.action;
            switch (e.actionType) {
              case o("AdsPixelViewDialogTypeChangeDataActionFlux").actionType:
                e.data.dialogType === r("AdsPixelDialogTypes").NO_DIALOG &&
                  this.__emitChange();
                break;
              case o("AdsPixelViewOutcomeBasePixelChangeDataActionFlux")
                .actionType:
                e.data.pixelID &&
                  e.data.pixelID !== this.$AdsPixelPickerStoreClass$p_1 &&
                  ((this.$AdsPixelPickerStoreClass$p_1 = e.data.pixelID),
                  this.__emitChange());
                break;
            }
          }),
          (a.getCurrentPixelID = function () {
            return this.$AdsPixelPickerStoreClass$p_1;
          }),
          (a.setCurrentPixelID = function (t) {
            this.$AdsPixelPickerStoreClass$p_1 = t;
          }),
          n
        );
      })(r("FluxStore"));
    s.__moduleID = i.id;
    var u = new s(),
      c = u;
    l.default = c;
  },
  98,
);
