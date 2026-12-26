__d(
  "AdsPEServerImportActions",
  [
    "AdsAddToastCardAction",
    "AdsDataAtom",
    "AdsDismissToastCardAction",
    "AdsPEFluxImportChooseFileClickedAction",
    "AdsPEFluxImportFileSelectedAction",
    "AdsPEFluxImportImageRemovedAction",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      (e || (e = r("AdsDataAtom"))).dispatchAction(t);
    }
    function u(t) {
      (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
        return s(t);
      });
    }
    function c() {
      r("AdsPEFluxImportFileSelectedAction").dispatch(
        {},
        { line: "39", module: "AdsPEServerImportActions.js", moduleID: i.id },
      );
    }
    function d() {
      r("AdsPEFluxImportImageRemovedAction").dispatch(
        {},
        { line: "43", module: "AdsPEServerImportActions.js", moduleID: i.id },
      );
    }
    function m() {
      r("AdsPEFluxImportChooseFileClickedAction").dispatch(
        {},
        { line: "47", module: "AdsPEServerImportActions.js", moduleID: i.id },
      );
    }
    function p(t) {
      (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
        return r("AdsAddToastCardAction").dispatch(
          { toastCard: t },
          { line: "52", module: "AdsPEServerImportActions.js", moduleID: i.id },
        );
      });
    }
    function _(t) {
      var n = t.id;
      (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
        return r("AdsDismissToastCardAction").dispatch(
          { id: n },
          { line: "58", module: "AdsPEServerImportActions.js", moduleID: i.id },
        );
      });
    }
    var f = function () {
        var e = this.constructor.name;
        if (!e) {
          var t = this.constructor.toString().match(/function (\w+)/);
          t && (e = t[1]);
        }
        ((this.type = e), (this.actionType = e));
      },
      g = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this) || this), (r.token = t), (r.error = n), r);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      h = (function (e) {
        function t(t) {
          var n;
          return ((n = e.call(this) || this), (n.progress = t), n);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      y = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r = e.call(this) || this),
            (r.token = t),
            n != null && (r.state = n),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      C = (function (e) {
        function t(t) {
          var n;
          return ((n = e.call(this) || this), (n.accountID = t), n);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      b = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this, t) || this), (r.pastedText = n), r);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(C),
      v = (function (e) {
        function t(t) {
          var n, r, o;
          return (
            t === void 0 && (t = { shouldResetProgressState: !1 }),
            (o = e.call(this) || this),
            (o.shouldResetProgressState =
              (n = (r = t) == null ? void 0 : r.shouldResetProgressState) !=
              null
                ? n
                : !1),
            o
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      S = (function (e) {
        function t(t) {
          var n;
          return ((n = e.call(this) || this), (n.pastedText = t), n);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      R = (function (e) {
        function t(t, n, r) {
          var o;
          return (
            (o = e.call(this) || this),
            (o.sheet = t),
            (o.images = n),
            (o.videos = r),
            o
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      L = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      E = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      k = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      I = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(h),
      T = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(g),
      D = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r = e.call(this) || this),
            (r.filename = t),
            (r.hash = n),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      x = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(y),
      $ = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(h),
      P = (function (e) {
        function t(t, n, r) {
          var o;
          return ((o = e.call(this, t, n) || this), (o.isComplete = r), o);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(g),
      N = (function (e) {
        function t(t, n, r) {
          var o;
          return (
            (o = e.call(this) || this),
            (o.filename = t),
            (o.id = n),
            (o.isComplete = r),
            o
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      M = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(y),
      w = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(h),
      A = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(g),
      F = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this, t) || this), (r.result = n), r);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(y),
      O = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      B = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(y),
      W = (function (e) {
        function t(t) {
          var n;
          return ((n = e.call(this) || this), (n.errorMessage = t), n);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      q = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r = e.call(this) || this),
            (r.images = t),
            (r.videos = n),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      U = (function (e) {
        function t(t, n, r) {
          var o;
          return ((o = e.call(this, t, n) || this), (o.pastedText = r), o);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(q),
      V = (function (e) {
        function t(t, n, r) {
          var o;
          return ((o = e.call(this, t, n) || this), (o.file = r), o);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(q),
      H = (function (e) {
        function t(t) {
          var n;
          return ((n = e.call(this) || this), (n.adImportSessionID = t), n);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      G = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(h),
      z = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(g),
      j = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(y),
      K = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this, t) || this), (r.spec = Y(n)), r);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(y),
      Q = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(h),
      X = (function (e) {
        function t(t, n, r, o, a, i, l) {
          var s;
          return (
            (s = e.call(this, t) || this),
            (s.draftFragmentCount = r),
            (s.targetingSignalUpdate = o),
            (s.draftID = n),
            (s.draftFragmentIDs = a),
            (s.numCrepeErrors = i),
            (s.spec = l != null ? Y(l) : null),
            s
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(y);
    function Y(e) {
      return {
        CampaignGroups: { data: [], errors: e.campaign_groups },
        Campaigns: { data: [], errors: e.campaigns },
        Adgroups: { data: [], errors: e.adgroups },
        Errors: e.others,
        FileHandle: null,
        AdImportSessionID: null,
      };
    }
    var J = "FragmentDownloadCompleted",
      Z = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this, t) || this), (r.fragments = n), r);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(y),
      ee = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(g),
      te = (function (e) {
        function t(t) {
          var n;
          return ((n = e.call(this) || this), (n.file = t), n);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      ne = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(h),
      re = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(g),
      oe = (function (e) {
        function t(t, n) {
          var r;
          return ((r = e.call(this, t) || this), (r.spec = n), r);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(y),
      ae = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      ie = (function (e) {
        function t(t) {
          var n;
          return ((n = e.call(this) || this), (n.sheet = t), n);
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f),
      le = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(f);
    ((l.dispatch = s),
      (l.dispatchAfterCurrentCycle = u),
      (l.fileSelected = c),
      (l.imageRemoved = d),
      (l.chooseFileClicked = m),
      (l.addToastCard = p),
      (l.dismissToastCard = _),
      (l.ImportAction = f),
      (l.ImportErroredAction = g),
      (l.ImportCompletedAction = y),
      (l.OpenDialog = C),
      (l.OpenDialogWithPastedText = b),
      (l.CloseDialog = v),
      (l.PastedText = S),
      (l.SheetSelect = R),
      (l.ToggleShowPasteText = L),
      (l.ChooseImagesClick = E),
      (l.ChooseVideosClick = k),
      (l.ImageUploadProgressed = I),
      (l.ImageUploadErrored = T),
      (l.ImageUploaded = D),
      (l.ImageUploadCompleted = x),
      (l.VideoUploadProgressed = $),
      (l.VideoUploadErrored = P),
      (l.VideoUploaded = N),
      (l.VideoUploadCompleted = M),
      (l.TextFileReadProgressed = w),
      (l.TextFileReadErrored = A),
      (l.TextFileReadCompleted = F),
      (l.TextFileConvertToTSVStarted = O),
      (l.TextFileConvertToTSVCompleted = B),
      (l.TextFileConvertToTSVError = W),
      (l.StartImport = q),
      (l.StartImportFromPastedText = U),
      (l.StartImportFromFile = V),
      (l.AsyncParseJobStart = H),
      (l.ParseProgressed = G),
      (l.ParseErrored = z),
      (l.ParseCompletedWithoutError = j),
      (l.ParseCompletedWithError = K),
      (l.FragmentCreationProgressed = Q),
      (l.FragmentCreationCompleted = X),
      (l.fragmentDownloadCompletedActionType = J),
      (l.FragmentDownloadCompleted = Z),
      (l.FragmentDownloadErrored = ee),
      (l.StartExcelUpload = te),
      (l.ExcelUploadProgressed = ne),
      (l.ExcelUploadErrored = re),
      (l.ExcelUploadCompleted = oe),
      (l.StartTSVParse = ae),
      (l.StartExcelParse = ie),
      (l.OpenSelectSheetDialog = le));
  },
  98,
);
