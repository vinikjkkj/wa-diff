__d(
  "AssetLibraryBizCreativeContentItemsClasses",
  ["deepEquals", "hashString"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
        function e(e, t) {
          ((this.$1 = e), (this.$2 = t));
        }
        var t = e.prototype;
        return (
          (t.getSignature = function () {
            return this.$1;
          }),
          (t.getBusinessID = function () {
            return this.$2;
          }),
          (t.equals = function (n) {
            return n instanceof e
              ? this.getSignature() === n.getSignature() &&
                  this.getName() === n.getName()
              : !1;
          }),
          (t.hashCode = function () {
            var e = this.$3;
            if (e == null) {
              var t = r("hashString")(this.getSignature());
              return ((this.$3 = t), t);
            }
            return e;
          }),
          (t.getName = function () {
            return null;
          }),
          (t.getParentFolderID = function () {
            return null;
          }),
          e
        );
      })(),
      s = (function (e) {
        function t(t, n, r) {
          var o;
          return (
            (o = e.call(this, t, n) || this),
            (o.$BusinessCreativeItem$p_1 = r),
            o
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getCreativeItem = function () {
            return this.$BusinessCreativeItem$p_1;
          }),
          (n.isLink = function () {
            return this.$BusinessCreativeItem$p_1.assetLinkID != null;
          }),
          (n.getActualID = function () {
            var e;
            return (e = this.$BusinessCreativeItem$p_1.assetLinkID) != null
              ? e
              : this.$BusinessCreativeItem$p_1.id;
          }),
          (n.equals = function (o) {
            return this.getCreativeItem().type === "TextAsset"
              ? o instanceof t &&
                  r("deepEquals")(this.getCreativeItem(), o.getCreativeItem())
              : e.prototype.equals.call(this, o);
          }),
          (n.hasValidationResults = function () {
            var e = this.getCreativeItem().validationResults;
            return e != null && Object.keys(e.errorMessages).length > 0;
          }),
          (n.getName = function () {
            return this.$BusinessCreativeItem$p_1.name;
          }),
          (n.getParentFolderID = function () {
            return this.$BusinessCreativeItem$p_1.parentFolderID;
          }),
          (n.getRootFolderName = function () {
            var e;
            return (e = this.$BusinessCreativeItem$p_1.belongedToFolders[0]) ==
              null
              ? void 0
              : e.name;
          }),
          t
        );
      })(e),
      u = (function (e) {
        function t(t, n, r) {
          var o;
          return (
            (o = e.call(this, t, n) || this),
            (o.$BusinessCreativeFolderItem$p_1 = r),
            o
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.getCreativeItem = function () {
            return this.$BusinessCreativeFolderItem$p_1;
          }),
          (n.getActualID = function () {
            return this.$BusinessCreativeFolderItem$p_1.id;
          }),
          (n.getName = function () {
            return this.$BusinessCreativeFolderItem$p_1.name;
          }),
          (n.getParentFolderID = function () {
            return this.$BusinessCreativeFolderItem$p_1.parentFolderID;
          }),
          t
        );
      })(e),
      c = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(u);
    ((l.BusinessCreativeItem = s),
      (l.BusinessCreativeFolderItem = u),
      (l.BusinessCreativeCollectionItem = c));
  },
  98,
);
