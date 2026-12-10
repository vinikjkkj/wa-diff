__d(
  "Lexical.dev",
  [],
  function $module_Lexical_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _excluded = ["derivedNames"];
    function _readOnlyError(r) {
      throw new TypeError('"' + r + '" is read-only');
    }

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    function canUseDOM() {
      return (
        typeof window !== "undefined" &&
        typeof window.document !== "undefined" &&
        typeof window.document.createElement !== "undefined"
      );
    }

    var CAN_USE_DOM = canUseDOM();

    function getDocumentMode() {
      return CAN_USE_DOM && "documentMode" in document
        ? document.documentMode
        : null;
    }
    var documentMode = getDocumentMode();

    function testPlatform(regExp) {
      return CAN_USE_DOM && regExp.test(navigator.platform);
    }

    function testUserAgent(regExp) {
      return CAN_USE_DOM && regExp.test(navigator.userAgent);
    }

    var IS_APPLE = testPlatform(/Mac|iPod|iPhone|iPad/);

    var IS_FIREFOX = testUserAgent(/^(?!.*Seamonkey)(?=.*Firefox).*/i);

    function canUseBeforeInput() {
      return CAN_USE_DOM && "InputEvent" in window && !documentMode
        ? "getTargetRanges" in new window.InputEvent("input")
        : false;
    }

    var CAN_USE_BEFORE_INPUT = canUseBeforeInput();

    function isIOS() {
      return (
        CAN_USE_DOM &&
        !window.MSStream &&
        (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
          (/Macintosh/.test(navigator.userAgent) &&
            navigator.maxTouchPoints > 1))
      );
    }

    var IS_IOS = isIOS();

    var IS_ANDROID = testUserAgent(/Android/);

    var IS_SAFARI = testUserAgent(/Version\/[\d.]+.*Safari/) && !IS_ANDROID;

    var IS_CHROME = testUserAgent(/^(?=.*Chrome).*/i);

    var IS_ANDROID_CHROME = CAN_USE_DOM && IS_ANDROID && IS_CHROME;

    var IS_APPLE_WEBKIT =
      testUserAgent(/AppleWebKit\/[\d.]+/) && IS_APPLE && !IS_CHROME;

    var DOM_ELEMENT_TYPE = 1;
    var DOM_TEXT_TYPE = 3;
    var DOM_DOCUMENT_TYPE = 9;
    var DOM_DOCUMENT_FRAGMENT_TYPE = 11;

    var NO_DIRTY_NODES = 0;
    var HAS_DIRTY_NODES = 1;
    var FULL_RECONCILE = 2;

    var IS_NORMAL = 0;
    var IS_TOKEN = 1;
    var IS_SEGMENTED = 2;

    var IS_BOLD = 1;

    var IS_ITALIC = 2;

    var IS_STRIKETHROUGH = 4;

    var IS_UNDERLINE = 8;

    var IS_CODE = 16;

    var IS_SUBSCRIPT = 32;

    var IS_SUPERSCRIPT = 64;

    var IS_HIGHLIGHT = 128;
    var IS_LOWERCASE = 256;
    var IS_UPPERCASE = 512;
    var IS_CAPITALIZE = 1024;

    function allFormatting() {
      return (
        IS_BOLD |
        IS_ITALIC |
        IS_STRIKETHROUGH |
        IS_UNDERLINE |
        IS_CODE |
        IS_SUBSCRIPT |
        IS_SUPERSCRIPT |
        IS_HIGHLIGHT |
        IS_LOWERCASE |
        IS_UPPERCASE |
        IS_CAPITALIZE
      );
    }

    var IS_ALL_FORMATTING = allFormatting();

    var IS_DIRECTIONLESS = 1;
    var IS_UNMERGEABLE = 2;

    var IS_ALIGN_LEFT = 1;
    var IS_ALIGN_CENTER = 2;
    var IS_ALIGN_RIGHT = 3;
    var IS_ALIGN_JUSTIFY = 4;
    var IS_ALIGN_START = 5;
    var IS_ALIGN_END = 6;

    var NON_BREAKING_SPACE = "\u00A0";
    var ZERO_WIDTH_SPACE = "\u200b";

    var COMPOSITION_SUFFIX =
      IS_SAFARI || IS_IOS || IS_APPLE_WEBKIT
        ? NON_BREAKING_SPACE
        : ZERO_WIDTH_SPACE;
    var DOUBLE_LINE_BREAK = "\n\n";

    var COMPOSITION_START_CHAR = IS_FIREFOX
      ? NON_BREAKING_SPACE
      : COMPOSITION_SUFFIX;

    var STRONG_DIRECTION_REGEX =
      /(?:[A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u061C\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200E\u200F\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2\uDFF3]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79])/;

    var RTL_REGEX =
      /(?:[\u0590-\u08FF\u200F\uFB1D-\uFDFF\uFE70-\uFEFF]|[\uD802\uD803\uD83A\uD83B][\uDC00-\uDFFF])/;

    var TEXT_TYPE_TO_FORMAT = {
      bold: IS_BOLD,
      capitalize: IS_CAPITALIZE,
      code: IS_CODE,
      highlight: IS_HIGHLIGHT,
      italic: IS_ITALIC,
      lowercase: IS_LOWERCASE,
      strikethrough: IS_STRIKETHROUGH,
      subscript: IS_SUBSCRIPT,
      superscript: IS_SUPERSCRIPT,
      underline: IS_UNDERLINE,
      uppercase: IS_UPPERCASE,
    };
    var DETAIL_TYPE_TO_DETAIL = {
      directionless: IS_DIRECTIONLESS,
      unmergeable: IS_UNMERGEABLE,
    };
    var ELEMENT_TYPE_TO_FORMAT = {
      center: IS_ALIGN_CENTER,
      end: IS_ALIGN_END,
      justify: IS_ALIGN_JUSTIFY,
      left: IS_ALIGN_LEFT,
      right: IS_ALIGN_RIGHT,
      start: IS_ALIGN_START,
    };

    function invertRecord(record) {
      var inverted = {};
      for (var key of Object.keys(record)) {
        inverted[record[key]] = key;
      }
      return inverted;
    }
    var ELEMENT_FORMAT_TO_TYPE = invertRecord(ELEMENT_TYPE_TO_FORMAT);
    var TEXT_MODE_TO_TYPE = {
      normal: IS_NORMAL,
      segmented: IS_SEGMENTED,
      token: IS_TOKEN,
    };
    var TEXT_TYPE_TO_MODE = invertRecord(TEXT_MODE_TO_TYPE);

    var NODE_STATE_KEY = "$";

    var CONTROL_OR_OTHER_KEY = Symbol["for"]("@lexical/ctrlOrOtherKey");
    var PROTOTYPE_CONFIG_METHOD = "$config";

    function warnOnlyOnce(message) {
      {
        var run = false;
        return function () {
          if (!run) {
            console.warn(message);
          }
          run = true;
        };
      }
    }

    function createCommand(type) {
      return {
        type: type,
      };
    }

    var SELECTION_CHANGE_COMMAND = createCommand("SELECTION_CHANGE_COMMAND");

    var SELECTION_INSERT_CLIPBOARD_NODES_COMMAND = createCommand(
      "SELECTION_INSERT_CLIPBOARD_NODES_COMMAND",
    );

    var CLICK_COMMAND = createCommand("CLICK_COMMAND");

    var BEFORE_INPUT_COMMAND = createCommand("BEFORE_INPUT_COMMAND");

    var INPUT_COMMAND = createCommand("INPUT_COMMAND");

    var COMPOSITION_START_COMMAND = createCommand("COMPOSITION_START_COMMAND");

    var COMPOSITION_END_COMMAND = createCommand("COMPOSITION_END_COMMAND");

    var DELETE_CHARACTER_COMMAND = createCommand("DELETE_CHARACTER_COMMAND");

    var INSERT_LINE_BREAK_COMMAND = createCommand("INSERT_LINE_BREAK_COMMAND");

    var INSERT_PARAGRAPH_COMMAND = createCommand("INSERT_PARAGRAPH_COMMAND");

    var CONTROLLED_TEXT_INSERTION_COMMAND = createCommand(
      "CONTROLLED_TEXT_INSERTION_COMMAND",
    );

    var PASTE_COMMAND = createCommand("PASTE_COMMAND");

    var REMOVE_TEXT_COMMAND = createCommand("REMOVE_TEXT_COMMAND");

    var DELETE_WORD_COMMAND = createCommand("DELETE_WORD_COMMAND");

    var DELETE_LINE_COMMAND = createCommand("DELETE_LINE_COMMAND");

    var FORMAT_TEXT_COMMAND = createCommand("FORMAT_TEXT_COMMAND");

    var SET_TEXT_FORMAT_COMMAND = createCommand("SET_TEXT_FORMAT_COMMAND");

    var UNDO_COMMAND = createCommand("UNDO_COMMAND");

    var REDO_COMMAND = createCommand("REDO_COMMAND");

    var KEY_DOWN_COMMAND = createCommand("KEYDOWN_COMMAND");

    var KEY_ARROW_RIGHT_COMMAND = createCommand("KEY_ARROW_RIGHT_COMMAND");

    var MOVE_TO_END = createCommand("MOVE_TO_END");

    var KEY_ARROW_LEFT_COMMAND = createCommand("KEY_ARROW_LEFT_COMMAND");

    var MOVE_TO_START = createCommand("MOVE_TO_START");

    var KEY_ARROW_UP_COMMAND = createCommand("KEY_ARROW_UP_COMMAND");

    var KEY_ARROW_DOWN_COMMAND = createCommand("KEY_ARROW_DOWN_COMMAND");

    var KEY_ENTER_COMMAND = createCommand("KEY_ENTER_COMMAND");

    var KEY_SPACE_COMMAND = createCommand("KEY_SPACE_COMMAND");

    var KEY_BACKSPACE_COMMAND = createCommand("KEY_BACKSPACE_COMMAND");

    var KEY_ESCAPE_COMMAND = createCommand("KEY_ESCAPE_COMMAND");

    var KEY_DELETE_COMMAND = createCommand("KEY_DELETE_COMMAND");

    var KEY_TAB_COMMAND = createCommand("KEY_TAB_COMMAND");

    var INSERT_TAB_COMMAND = createCommand("INSERT_TAB_COMMAND");

    var INDENT_CONTENT_COMMAND = createCommand("INDENT_CONTENT_COMMAND");

    var OUTDENT_CONTENT_COMMAND = createCommand("OUTDENT_CONTENT_COMMAND");

    var DROP_COMMAND = createCommand("DROP_COMMAND");

    var FORMAT_ELEMENT_COMMAND = createCommand("FORMAT_ELEMENT_COMMAND");

    var DRAGSTART_COMMAND = createCommand("DRAGSTART_COMMAND");

    var DRAGOVER_COMMAND = createCommand("DRAGOVER_COMMAND");

    var DRAGEND_COMMAND = createCommand("DRAGEND_COMMAND");

    var COPY_COMMAND = createCommand("COPY_COMMAND");

    var CUT_COMMAND = createCommand("CUT_COMMAND");

    var SELECT_ALL_COMMAND = createCommand("SELECT_ALL_COMMAND");

    var CLEAR_EDITOR_COMMAND = createCommand("CLEAR_EDITOR_COMMAND");

    var CLEAR_HISTORY_COMMAND = createCommand("CLEAR_HISTORY_COMMAND");

    var CAN_REDO_COMMAND = createCommand("CAN_REDO_COMMAND");

    var CAN_UNDO_COMMAND = createCommand("CAN_UNDO_COMMAND");

    var FOCUS_COMMAND = createCommand("FOCUS_COMMAND");

    var BLUR_COMMAND = createCommand("BLUR_COMMAND");

    var KEY_MODIFIER_COMMAND = createCommand("KEY_MODIFIER_COMMAND");

    function controlOrOther(key, mask) {
      var _babelHelpers$extends;
      return babelHelpers["extends"](
        {},
        mask,
        ((_babelHelpers$extends = {}),
        (_babelHelpers$extends[CONTROL_OR_OTHER_KEY] = key),
        _babelHelpers$extends),
      );
    }
    var CONTROL_OR_META = controlOrOther("metaKey", {
      ctrlKey: !IS_APPLE,
      metaKey: IS_APPLE,
    });

    var CONTROL_OR_ALT = controlOrOther("altKey", {
      altKey: IS_APPLE,
      ctrlKey: !IS_APPLE,
    });
    var MODIFIER_BITS = [
      ["altKey", 1],
      ["ctrlKey", 2],
      ["metaKey", 4],
      ["shiftKey", 8],
    ];
    function getEventModifierBits(event) {
      var bits = 0;
      for (var _ref2 of MODIFIER_BITS) {
        var prop = _ref2[0];
        var bit = _ref2[1];
        if (event[prop]) {
          bits |= bit;
        }
      }
      return bits;
    }

    function getMaskModifierBits(mask) {
      var combos = [0];
      var _loop = function _loop() {
        var prop = _ref4[0];
        var bit = _ref4[1];
        var expected = mask[prop] || false;
        if (expected === "any") {
          combos = combos.concat(
            combos.map(function (bits) {
              return bits | bit;
            }),
          );
        } else if (expected) {
          combos = combos.map(function (bits) {
            return bits | bit;
          });
        }
      };
      for (var _ref4 of MODIFIER_BITS) {
        _loop();
      }
      return combos;
    }
    function pushEntry(map, mapKey, shortcut) {
      var entry = map.get(mapKey);
      if (entry) {
        entry.push(shortcut);
      } else {
        map.set(mapKey, [shortcut]);
      }
    }
    var _CompiledKeyboardShortcuts = (function () {
      function CompiledKeyboardShortcuts() {
        this.byKey = (function () {
          return new Map();
        })();
        this.byCode = (function () {
          return new Map();
        })();
      }
      var _proto = CompiledKeyboardShortcuts.prototype;
      _proto.add = function add(shortcut) {
        var key = shortcut.key,
          _shortcut$modifiers = shortcut.modifiers,
          modifiers = _shortcut$modifiers === void 0 ? {} : _shortcut$modifiers;
        if (!(key.length > 0)) {
          formatDevErrorMessage("KeyboardShortcutMatch: key must be non-empty");
        }
        var lowerKey = key.toLowerCase();
        for (var bits of getMaskModifierBits(modifiers)) {
          pushEntry(this.byKey, bits + ":" + lowerKey, shortcut);
          if (key.length === 1) {
            if (/[0-9]/.test(key)) {
              pushEntry(this.byCode, bits + ":Digit" + key, shortcut);
            } else if (/[a-z]/.test(lowerKey)) {
              pushEntry(
                this.byCode,
                bits + ":Key" + lowerKey.toUpperCase(),
                shortcut,
              );
            }
          }
        }
        return this;
      };
      _proto.matches = function matches(event) {
        var key = event.key;
        if (!key) {
          return [];
        }
        var bits = getEventModifierBits(event);
        var byKey = this.byKey.get(bits + ":" + key.toLowerCase());
        var matches = byKey ? byKey.slice() : [];

        if (
          this.byCode.size > 0 &&
          !(key.length === 1 && key.charCodeAt(0) <= 127)
        ) {
          var byCode = this.byCode.get(bits + ":" + event.code);
          if (byCode) {
            var _matches;
            (_matches = matches).push.apply(_matches, Array.from(byCode));
          }
        }
        return matches;
      };
      _proto.match = function match(event) {
        return this.matches(event)[0];
      };
      return CompiledKeyboardShortcuts;
    })();

    function compileKeyboardShortcuts(shortcuts) {
      var compiled = new _CompiledKeyboardShortcuts();
      for (var shortcut of shortcuts) {
        compiled.add(shortcut);
      }
      return compiled;
    }

    function createRefCountedRegistry(activate) {
      var entries = new Map();
      return {
        dispose: function dispose() {
          for (var entry of entries.values()) {
            entry.dispose();
          }
          entries.clear();
        },
        register: function register(key, options) {
          var entry = entries.get(key);
          if (entry === undefined) {
            entry = {
              dispose: activate(key, options),
              holders: new Set(),
            };
            entries.set(key, entry);
          }

          var _release = function release() {
            var current = entries.get(key);
            if (
              current &&
              current.holders["delete"](_release) &&
              current.holders.size === 0
            ) {
              entries["delete"](key);
              current.dispose();
            }
          };
          entry.holders.add(_release);
          return _release;
        },
      };
    }

    function createDevError(message) {
      return new Error(message);
    }

    function readLexicalVersion() {
      var envLexicalVersion;
      try {
        envLexicalVersion = "0.54.0+dev.cjs";
      } catch (_unused) {}
      return envLexicalVersion != null
        ? envLexicalVersion
        : '"<unknown>+source"';
    }
    var LEXICAL_VERSION = readLexicalVersion();
    var _DequeSet = (function () {
      function DequeSet() {
        this._front = (function () {
          return new Set();
        })();
        this._back = (function () {
          return new Set();
        })();
      }
      var _proto2 = DequeSet.prototype;
      _proto2.addBack = function addBack(v) {
        delete this._cache;
        if (!this._front.has(v)) {
          this._back.add(v);
        }
        return this;
      };
      _proto2.addFront = function addFront(v) {
        delete this._cache;
        if (!this._back.has(v)) {
          this._front.add(v);
        }
        return this;
      };
      _proto2["delete"] = function _delete(v) {
        delete this._cache;
        return this._front["delete"](v) || this._back["delete"](v);
      };
      _proto2.toArray = function toArray() {
        var arr = Array.from(this._front).reverse();
        for (var v of this._back) {
          arr.push(v);
        }
        return arr;
      };
      _proto2.toReadonlyArray = function toReadonlyArray() {
        this._cache = this._cache || this.toArray();
        return this._cache;
      };
      _proto2[typeof Symbol === "function" ? Symbol.iterator : "@@iterator"] =
        function () {
          return this.toReadonlyArray()[
            typeof Symbol === "function" ? Symbol.iterator : "@@iterator"
          ]();
        };
      return babelHelpers.createClass(DequeSet, [
        {
          key: "size",
          get: function get() {
            return this._front.size + this._back.size;
          },
        },
      ]);
    })();

    var TOMBSTONE = null;
    var GEN_MAP_SIZE_THRESHOLD = 1000;

    function cloneMap(map, minGenMapSize) {
      if (minGenMapSize === void 0) {
        minGenMapSize = GEN_MAP_SIZE_THRESHOLD;
      }
      if (map instanceof _GenMap) {
        return map.clone();
      }
      if (map.size < minGenMapSize) {
        return new Map(map);
      }
      return new _GenMap().init(new Map(map), undefined, map.size);
    }
    var _GenMap = (function () {
      function GenMap() {
        this._mutable = false;
        this._old = (function () {
          return undefined;
        })();
        this._nursery = (function () {
          return undefined;
        })();
        this._size = 0;
      }
      var _proto3 = GenMap.prototype;
      _proto3.clone = function clone() {
        this._mutable = false;
        return new GenMap().init(this._old, this._nursery, this._size);
      };
      _proto3.init = function init(old, nursery, size) {
        this._old = old;
        this._nursery = nursery;
        this._size = size;
        return this;
      };
      _proto3.has = function has(key) {
        return this.get(key) !== undefined;
      };
      _proto3.getWithTombstone = function getWithTombstone(key) {
        var v = this._nursery && this._nursery.get(key);
        if (v !== undefined) {
          return v;
        }
        return this._old && this._old.get(key);
      };
      _proto3.get = function get(key) {
        var v = this.getWithTombstone(key);
        return v === TOMBSTONE ? undefined : v;
      };
      _proto3.shouldCompact = function shouldCompact() {
        return (
          this._nursery !== undefined && this._nursery.size * 2 > this._size
        );
      };
      _proto3.getNursery = function getNursery() {
        if (!this._mutable || !this._nursery) {
          this.compact();
          this._nursery = new Map(this._nursery);
          this._mutable = true;
        }
        return this._nursery;
      };
      _proto3.compact = function compact(force) {
        if (force === void 0) {
          force = false;
        }
        if (
          this._nursery &&
          this._nursery.size > 0 &&
          (force || this.shouldCompact())
        ) {
          var _compact = new Map(this._old);
          for (var _ref6 of this._nursery) {
            var k = _ref6[0];
            var v = _ref6[1];
            if (v !== TOMBSTONE) {
              _compact.set(k, v);
            } else {
              _compact["delete"](k);
            }
          }
          this._old = _compact;
          this._nursery = undefined;
        }
        this._mutable = false;
        return this;
      };
      _proto3.set = function set(key, value) {
        var v = this.getWithTombstone(key);
        if (v === value) {
          return this;
        }
        var nursery = this.getNursery();
        if (v === TOMBSTONE || v === undefined) {
          this._size++;
          if (v === TOMBSTONE) {
            nursery["delete"](key);
          }
        }
        nursery.set(key, value);
        return this;
      };
      _proto3["delete"] = function _delete(key) {
        var deleted = this.has(key);
        if (deleted) {
          this.getNursery().set(key, TOMBSTONE);
          this._size--;
        }
        return deleted;
      };
      _proto3.getOrInsert = function getOrInsert(key, defaultValue) {
        var existing = this.get(key);
        if (existing !== undefined) {
          return existing;
        }
        this.set(key, defaultValue);
        return defaultValue;
      };
      _proto3.getOrInsertComputed = function getOrInsertComputed(
        key,
        computer,
      ) {
        var existing = this.get(key);
        if (existing !== undefined) {
          return existing;
        }
        var value = computer(key);
        this.set(key, value);
        return value;
      };
      _proto3.clear = function clear() {
        this._mutable = false;
        this._old = undefined;
        this._nursery = undefined;
        this._size = 0;
      };
      _proto3.keys = function* keys() {
        for (var pair of this.entries()) {
          yield pair[0];
        }
      };
      _proto3.values = function* values() {
        for (var pair of this.entries()) {
          yield pair[1];
        }
      };
      _proto3.entries = function* entries() {
        var nursery = this._nursery;
        var old = this._old;

        if (!nursery) {
          if (old) {
            yield* old;
          }
          return;
        }
        if (old) {
          for (var pair of old) {
            var k = pair[0];
            var v = nursery.get(k);
            if (v === TOMBSTONE) {
              continue;
            } else if (v !== undefined) {
              pair[1] = v;
            }
            yield pair;
          }
        }
        for (var _pair of nursery) {
          if (_pair[1] !== TOMBSTONE && !(old && old.has(_pair[0]))) {
            yield _pair;
          }
        }
      };
      _proto3.forEach = function forEach(
        callbackfn,

        thisArg,
      ) {
        if (thisArg !== undefined) {
          callbackfn = callbackfn.bind(thisArg);
        }
        for (var _ref8 of this.entries()) {
          var k = _ref8[0];
          var v = _ref8[1];
          callbackfn(v, k, this);
        }
      };
      _proto3[typeof Symbol === "function" ? Symbol.iterator : "@@iterator"] =
        function () {
          return this.entries();
        };
      return babelHelpers.createClass(GenMap, [
        {
          key: "size",
          get: function get() {
            return this._size;
          },
        },
        {
          key:
            typeof Symbol === "function" ? Symbol.toStringTag : "@@toStringTag",
          get: function get() {
            return "GenMap";
          },
        },
      ]);
    })();

    var compactExport = false;

    function $withCompactExport(compact, f) {
      var previous = compactExport;
      var result;
      try {
        compactExport = compact;
        result = f();
      } finally {
        compactExport = previous;
      }

      if (!!isThenable(result)) {
        formatDevErrorMessage(
          "$withCompactExport: f returned a thenable. The export form is restored synchronously, so an async callback gives it up at its first await; export inside a synchronous callback instead.",
        );
      }
      return result;
    }

    function $isCompactExport() {
      return compactExport;
    }
    function isThenable(value) {
      return (
        value !== null &&
        (typeof value === "object" || typeof value === "function") &&
        typeof value.then === "function"
      );
    }

    function $exportNodeJSON(node) {
      var serializedNode = node.exportJSON(compactExport);
      var nodeClass = node.constructor;
      if (serializedNode.type !== nodeClass.getType()) {
        {
          formatDevErrorMessage(
            "LexicalNode: Node " +
              nodeClass.name +
              " does not match the serialized type. Check if .exportJSON() is implemented and it is returning the correct type.",
          );
        }
      }
      if ($isElementNode(node) && !Array.isArray(serializedNode.children)) {
        {
          formatDevErrorMessage(
            "LexicalNode: Node " +
              nodeClass.name +
              " is an element but .exportJSON() does not have a children array.",
          );
        }
      }
      return serializedNode;
    }

    function $getActiveBlockCursorElement() {
      return $getEditor()._blockCursorElement;
    }

    function isSlotContainerDOM(node) {
      return (
        node !== null &&
        node.nodeType === 1 &&
        node.hasAttribute("data-lexical-slot")
      );
    }
    var IS_WEBKIT_BROWSER = IS_APPLE_WEBKIT || IS_IOS || IS_SAFARI;

    function $createDecoratorBoundaryAnchor() {
      var img = $getDocument().createElement("img");
      img.setAttribute("data-lexical-decorator-boundary", "true");
      img.alt = "";
      for (var _ref0 of [
        ["position", "absolute"],
        ["width", "0px"],
        ["height", "0px"],
        ["border", "0px"],
        ["margin", "0px"],
        ["padding", "0px"],
      ]) {
        var property = _ref0[0];
        var value = _ref0[1];
        img.style.setProperty(property, value, "important");
      }
      return img;
    }

    function isDecoratorBoundaryAnchorDOM(node) {
      return (
        node !== null &&
        node.nodeType === 1 &&
        node.hasAttribute("data-lexical-decorator-boundary")
      );
    }
    var _DOMSlot2 = (function () {
      function DOMSlot(element, before, after) {
        this.element = element;
        this.before = before || null;
        this.after = after || null;
      }
      var _proto4 = DOMSlot.prototype;
      _proto4.withBefore = function withBefore(before) {
        return new DOMSlot(this.element, before, this.after);
      };
      _proto4.withAfter = function withAfter(after) {
        return new DOMSlot(this.element, this.before, after);
      };
      _proto4.withElement = function withElement(element) {
        if (this.element === element) {
          return this;
        }
        return new DOMSlot(element, this.before, this.after);
      };
      _proto4.insertChild = function insertChild(dom) {
        var before = this.getInsertionAnchor();
        if (!(before === null || before.parentElement === this.element)) {
          formatDevErrorMessage(
            "DOMSlot.insertChild: before is not in element",
          );
        }
        this.element.insertBefore(dom, before);
        return this;
      };
      _proto4.removeChild = function removeChild(dom) {
        if (!(dom.parentElement === this.element)) {
          formatDevErrorMessage("DOMSlot.removeChild: dom is not in element");
        }
        this.element.removeChild(dom);
        return this;
      };
      _proto4.replaceChild = function replaceChild(dom, prevDom) {
        if (!(prevDom.parentElement === this.element)) {
          formatDevErrorMessage(
            "DOMSlot.replaceChild: prevDom is not in element",
          );
        }
        this.element.replaceChild(dom, prevDom);
        return this;
      };
      _proto4.getFirstChild = function getFirstChild() {
        var anchor = this.getFirstChildAnchor();
        var firstChild = anchor ? anchor.nextSibling : this.element.firstChild;
        return firstChild === this.getInsertionAnchor() ? null : firstChild;
      };
      _proto4.getFirstChildAnchor = function getFirstChildAnchor() {
        return this.after;
      };
      _proto4.resolveLeafPosition = function resolveLeafPosition(
        leafDOM,
        initialDOM,
        initialOffset,
      ) {
        if (this.element === leafDOM) {
          return initialDOM === leafDOM && initialOffset === 0
            ? "before"
            : "after";
        }
        var innerChild = $topLevelChildOf(leafDOM, this.element);
        if (innerChild === null) {
          return "after";
        }
        var innerIndex = Array.prototype.indexOf.call(
          leafDOM.childNodes,
          innerChild,
        );
        if (innerIndex < 0) {
          return "after";
        }
        if (initialDOM === leafDOM) {
          return initialOffset <= innerIndex ? "before" : "after";
        }
        var initialChild = $topLevelChildOf(leafDOM, initialDOM);
        if (initialChild === null) {
          return "after";
        }
        var childIndex = Array.prototype.indexOf.call(
          leafDOM.childNodes,
          initialChild,
        );
        return childIndex >= 0 && childIndex <= innerIndex ? "before" : "after";
      };
      _proto4.getInsertionAnchor = function getInsertionAnchor() {
        return this.before;
      };
      return DOMSlot;
    })();

    function $topLevelChildOf(parent, descendant) {
      var node = descendant;
      while (node !== null && node.parentNode !== parent) {
        node = node.parentNode;
      }
      return node;
    }
    var _ElementDOMSlot = (function (_DOMSlot) {
      function ElementDOMSlot() {
        return _DOMSlot.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(ElementDOMSlot, _DOMSlot);
      var _proto5 = ElementDOMSlot.prototype;
      _proto5.withBefore = function withBefore(before) {
        return new ElementDOMSlot(this.element, before, this.after);
      };
      _proto5.withAfter = function withAfter(after) {
        return new ElementDOMSlot(this.element, this.before, after);
      };
      _proto5.withElement = function withElement(element) {
        if (this.element === element) {
          return this;
        }
        return new ElementDOMSlot(element, this.before, this.after);
      };
      _proto5.getInsertionAnchor = function getInsertionAnchor() {
        return (
          _DOMSlot.prototype.getInsertionAnchor.call(this) ||
          this.getManagedLineBreak() ||
          this.getDecoratorBoundaryAnchor("trailing")
        );
      };
      _proto5.getFirstChildAnchor = function getFirstChildAnchor() {
        var anchor = _DOMSlot.prototype.getFirstChildAnchor.call(this);

        var node = anchor ? anchor.nextSibling : this.element.firstChild;
        while (isSlotContainerDOM(node)) {
          anchor = node;
          node = node.nextSibling;
        }

        if (isDecoratorBoundaryAnchorDOM(node)) {
          anchor = node;
          node = node.nextSibling;
        }
        var firstChild = anchor ? anchor.nextSibling : this.element.firstChild;
        return firstChild !== null &&
          firstChild === $getActiveBlockCursorElement()
          ? firstChild
          : anchor;
      };
      _proto5.getDecoratorBoundaryAnchor = function getDecoratorBoundaryAnchor(
        edge,
      ) {
        var node;
        if (edge === "leading") {
          var after = _DOMSlot.prototype.getFirstChildAnchor.call(this);
          node = after ? after.nextSibling : this.element.firstChild;
          while (isSlotContainerDOM(node)) {
            node = node.nextSibling;
          }
        } else {
          node = this.before
            ? this.before.previousSibling
            : this.element.lastChild;

          if (node !== null && node === $getActiveBlockCursorElement()) {
            node = node.previousSibling;
          }
        }
        return isDecoratorBoundaryAnchorDOM(node) ? node : null;
      };
      _proto5.setDecoratorBoundaryAnchor = function setDecoratorBoundaryAnchor(
        edge,
        enabled,
      ) {
        var existing = this.getDecoratorBoundaryAnchor(edge);
        if (enabled === (existing !== null)) {
          return;
        }
        if (existing !== null) {
          this.element.removeChild(existing);
        } else if (edge === "leading") {
          var firstChildAnchor = this.getFirstChildAnchor();
          this.element.insertBefore(
            $createDecoratorBoundaryAnchor(),
            firstChildAnchor
              ? firstChildAnchor.nextSibling
              : this.element.firstChild,
          );
        } else {
          this.element.insertBefore(
            $createDecoratorBoundaryAnchor(),
            this.before,
          );
        }
      };
      _proto5.getManagedLineBreak = function getManagedLineBreak() {
        var element = this.element;
        return element.__lexicalLineBreak || null;
      };
      _proto5.setManagedLineBreak = function setManagedLineBreak(
        lineBreakType,
      ) {
        var element = this.element;

        var firstNode =
          this.after === null ? element.firstChild : this.after.nextSibling;
        var nextLineBreakType =
          lineBreakType === "empty" && isSlotContainerDOM(firstNode)
            ? null
            : lineBreakType;
        if (element.__lexicalLastChildKind === nextLineBreakType) {
          return;
        }
        element.__lexicalLastChildKind = nextLineBreakType;
        if (nextLineBreakType === null) {
          this.removeManagedLineBreak();
        } else {
          var webkitHack =
            nextLineBreakType === "decorator" && IS_WEBKIT_BROWSER;
          this.insertManagedLineBreak(webkitHack);
        }
      };
      _proto5.removeManagedLineBreak = function removeManagedLineBreak() {
        var element = this.element;
        var lineBreak = this.getManagedLineBreak();
        if (lineBreak) {
          lineBreak.remove();

          for (var node of element.querySelectorAll(
            ":scope > [data-lexical-managed-linebreak]",
          )) {
            node.remove();
          }
          element.__lexicalLineBreak = undefined;
        }
      };
      _proto5.insertManagedLineBreak = function insertManagedLineBreak(
        webkitHack,
      ) {
        var element = this.element;
        var prevBreak = this.getManagedLineBreak();
        if (prevBreak) {
          var lastNode = webkitHack ? prevBreak.nextSibling : prevBreak;
          if (
            lastNode &&
            lastNode ===
              element.querySelector(
                ":scope > br[data-lexical-managed-linebreak]",
              )
          ) {
            return;
          }
          this.removeManagedLineBreak();
        }

        var before = this.before || this.getDecoratorBoundaryAnchor("trailing");
        var br = $getDocument().createElement("br");
        br.setAttribute("data-lexical-managed-linebreak", "true");
        element.insertBefore(br, before);
        if (webkitHack) {
          var img = $getDocument().createElement("img");
          img.setAttribute("data-lexical-managed-linebreak", "true");
          img.style.setProperty("display", "inline", "important");
          img.style.setProperty("border", "0px", "important");
          img.style.setProperty("margin", "0px", "important");
          img.alt = "";
          element.insertBefore(img, br);
          element.__lexicalLineBreak = img;
        } else {
          element.__lexicalLineBreak = br;
        }
      };
      _proto5.getFirstChildOffset = function getFirstChildOffset() {
        var firstChild = this.getFirstChild();
        var insertionAnchor = this.getInsertionAnchor();
        var i = 0;
        for (
          var node = this.element.firstChild;
          node !== null && node !== firstChild && node !== insertionAnchor;
          node = node.nextSibling
        ) {
          i++;
        }
        return i;
      };
      _proto5.resolveChildIndex = function resolveChildIndex(
        element,
        elementDOM,
        initialDOM,
        initialOffset,
      ) {
        if (initialDOM === this.element) {
          var firstChildOffset = this.getFirstChildOffset();
          var blockCursor = $getActiveBlockCursorElement();
          var childNodes = this.element.childNodes;
          var limit = Math.min(initialOffset, childNodes.length);
          var idx = 0;
          for (var i = firstChildOffset; i < limit; i++) {
            if (childNodes[i] !== blockCursor) {
              idx++;
            }
          }
          return [element, Math.min(idx, element.getChildrenSize())];
        }

        var initialPath = indexPath(elementDOM, initialDOM);
        initialPath.push(initialOffset);
        var elementPath = indexPath(elementDOM, this.element);
        var offset = element.getIndexWithinParent();
        for (var _i = 0; _i < elementPath.length; _i++) {
          var target = initialPath[_i];
          var source = elementPath[_i];
          if (target === undefined || target < source) {
            break;
          } else if (target > source) {
            offset += 1;
            break;
          }
        }
        return [element.getParentOrThrow(), offset];
      };
      return ElementDOMSlot;
    })(_DOMSlot2);

    function indexPath(root, child) {
      var path = [];
      var node = child;
      for (; node !== root && node !== null; node = node.parentNode) {
        var i = 0;
        for (
          var sibling = node.previousSibling;
          sibling !== null;
          sibling = sibling.previousSibling
        ) {
          i++;
        }
        path.push(i);
      }
      if (!(node === root)) {
        formatDevErrorMessage("indexPath: root is not a parent of child");
      }
      return path.reverse();
    }

    var TEXT_MUTATION_VARIANCE = 100;

    var processingMutationsEditors = new WeakSet();

    var rootElementEditors = new WeakMap();
    var rootElementTextEntryTimeStamps = new WeakMap();

    var lastUnownedTextEntryTimeStamp = 0;
    function getIsProcessingMutations(editor) {
      return processingMutationsEditors.has(editor);
    }
    function setTextEntryRootElement(editor, prevRootElement, nextRootElement) {
      if (
        prevRootElement !== null &&
        rootElementEditors.get(prevRootElement) === editor
      ) {
        rootElementEditors["delete"](prevRootElement);
      }
      if (nextRootElement !== null) {
        rootElementEditors.set(nextRootElement, editor);
      }
    }
    function updateTimeStamp(event) {
      var now = performance.now();
      for (var node of event.composedPath()) {
        if (isHTMLElement(node) && rootElementEditors.has(node)) {
          rootElementTextEntryTimeStamps.set(node, now);
          return;
        }
      }
      lastUnownedTextEntryTimeStamp = now;
    }
    function getLastTextEntryTimeStamp(editor) {
      var rootElement = editor._rootElement;
      var own =
        rootElement !== null
          ? rootElementTextEntryTimeStamps.get(rootElement) || 0
          : 0;
      return Math.max(own, lastUnownedTextEntryTimeStamp);
    }
    function initTextEntryListener(editor) {
      getWindow(editor).addEventListener("textInput", updateTimeStamp, true);
    }

    function isManagedLineBreakDOM(dom) {
      return (
        isHTMLElement(dom) && dom.hasAttribute("data-lexical-managed-linebreak")
      );
    }
    function getLastSelection(editor) {
      return editor.read("latest", function () {
        var selection = $getSelection();
        return selection !== null ? selection.clone() : null;
      });
    }
    function $handleTextMutation(target, node, editor) {
      var domSelection = getDOMSelection(getWindow(editor));
      var domSelectionPoints =
        domSelection &&
        getDOMSelectionPoints(domSelection, editor._rootElement);
      var anchorOffset = null;
      var focusOffset = null;
      if (
        domSelectionPoints !== null &&
        domSelectionPoints.anchorNode === target
      ) {
        anchorOffset = domSelectionPoints.anchorOffset;
        focusOffset = domSelectionPoints.focusOffset;
      }
      var text = target.nodeValue;
      if (text !== null) {
        $updateTextNodeFromDOMContent(
          node,
          text,
          anchorOffset,
          focusOffset,
          false,
        );
      }
    }
    function shouldUpdateTextNodeFromMutation(
      selection,
      targetDOM,
      targetNode,
    ) {
      if ($isRangeSelection(selection)) {
        var anchorNode = selection.anchor.getNode();
        if (
          anchorNode.is(targetNode) &&
          selection.format !== anchorNode.getFormat()
        ) {
          return false;
        }
      }
      return isDOMTextNode(targetDOM) && targetNode.isAttached();
    }
    function $getNearestManagedNodePairFromDOMNode(
      startingDOM,
      editor,
      editorState,
    ) {
      for (
        var dom = startingDOM;
        dom && !isDOMUnmanaged(dom);
        dom = getParentElement(dom)
      ) {
        var key = getNodeKeyFromDOMNode(dom, editor);
        if (key !== undefined) {
          var node = $getNodeByKey(key, editorState);
          if (node) {
            return $isDecoratorNode(node) || !isHTMLElement(dom)
              ? undefined
              : [dom, node];
          }
        }
      }
    }

    function isManagedTextDOM(dom, editor) {
      var nodeMap = editor._editorState._nodeMap;
      for (var el = dom; el && !isDOMUnmanaged(el); el = getParentElement(el)) {
        var key = getNodeKeyFromDOMNode(el, editor);
        var node = key === undefined ? undefined : nodeMap.get(key);
        if (node !== undefined) {
          return $isTextNode(node) && isHTMLElement(el);
        }
      }
      return false;
    }
    function flushMutations(editor, mutations, observer, rerenderText) {
      processingMutationsEditors.add(editor);
      var shouldFlushTextMutations =
        editor._inputState.unprocessedBeforeInputData === null &&
        performance.now() - getLastTextEntryTimeStamp(editor) >
          TEXT_MUTATION_VARIANCE;

      var pending = editor._pendingEditorState;
      var skipTransforms =
        !editor._updating &&
        pending !== null &&
        isPendingStateSkippingTransforms(pending) &&
        !(
          shouldFlushTextMutations &&
          !rerenderText &&
          mutations.some(function (mutation) {
            return (
              mutation.type === "characterData" &&
              isDOMTextNode(mutation.target) &&
              isManagedTextDOM(mutation.target, editor)
            );
          })
        );
      try {
        updateEditorSync(
          editor,
          function () {
            var selection = $getSelection() || getLastSelection(editor);
            var badDOMTargets = new Map();

            var currentEditorState = editor._editorState;
            var blockCursorElement = editor._blockCursorElement;
            var shouldRevertSelection = false;
            var possibleTextForFirefoxPaste = "";
            for (var mutation of mutations) {
              var type = mutation.type;
              var targetDOM = mutation.target;
              var pair = $getNearestManagedNodePairFromDOMNode(
                targetDOM,
                editor,
                currentEditorState,
              );
              if (!pair) {
                continue;
              }
              var nodeDOM = pair[0],
                targetNode = pair[1];
              if (type === "characterData") {
                if (rerenderText) {
                  if ($isTextNode(targetNode) && targetNode.isAttached()) {
                    targetNode.markDirty();
                  }
                } else if (
                  shouldFlushTextMutations &&
                  $isTextNode(targetNode) &&
                  isDOMTextNode(targetDOM) &&
                  shouldUpdateTextNodeFromMutation(
                    selection,
                    targetDOM,
                    targetNode,
                  )
                ) {
                  $handleTextMutation(targetDOM, targetNode, editor);
                }
              } else {
                shouldRevertSelection = true;

                for (var addedDOM of mutation.addedNodes) {
                  var key = getNodeKeyFromDOMNode(addedDOM, editor);
                  if (
                    addedDOM !== blockCursorElement &&
                    addedDOM.parentNode === targetDOM &&
                    (key
                      ? editor.getElementByKey(key) !== addedDOM
                      : !(
                          editor._slotsUsed &&
                          isHTMLElement(addedDOM) &&
                          addedDOM.hasAttribute("data-lexical-slot")
                        ) && !isDOMUnmanaged(addedDOM))
                  ) {
                    if (IS_FIREFOX) {
                      var possibleText =
                        (isHTMLElement(addedDOM) ? addedDOM.innerText : null) ||
                        addedDOM.nodeValue;
                      if (possibleText) {
                        possibleTextForFirefoxPaste += possibleText;
                      }
                    }
                    targetDOM.removeChild(addedDOM);
                  }
                }
                for (var removedDOM of mutation.removedNodes) {
                  var isBlockCursor = blockCursorElement === removedDOM;
                  if (
                    isBlockCursor ||
                    isDecoratorBoundaryAnchorDOM(removedDOM) ||
                    isManagedLineBreakDOM(removedDOM)
                  ) {
                    var next = mutation.nextSibling;
                    var prev = mutation.previousSibling;
                    targetDOM.insertBefore(
                      removedDOM,
                      !next || next.parentNode === targetDOM
                        ? next
                        : !prev
                          ? targetDOM.firstChild
                          : prev.parentNode === targetDOM
                            ? prev.nextSibling
                            : null,
                    );
                  }
                  if (!isBlockCursor) {
                    badDOMTargets.set(nodeDOM, targetNode);
                  }
                }
              }
            }

            for (var _ref10 of badDOMTargets) {
              var _nodeDOM = _ref10[0];
              var _targetNode = _ref10[1];
              _targetNode.reconcileObservedMutation(_nodeDOM, editor);
            }

            var records = observer.takeRecords();

            for (var record of records) {
              for (var _addedDOM of record.addedNodes) {
                if (
                  _addedDOM.nodeName === "BR" &&
                  !getNodeKeyFromDOMNode(_addedDOM, editor) &&
                  !isManagedLineBreakDOM(_addedDOM)
                ) {
                  _addedDOM.remove();
                }
              }
            }

            observer.takeRecords();
            if (selection !== null) {
              if (shouldRevertSelection) {
                $setSelection(selection);
              }
              if (IS_FIREFOX && isFirefoxClipboardEvents(editor)) {
                selection.insertRawText(possibleTextForFirefoxPaste);
              }
            }
          },
          skipTransforms
            ? {
                skipTransforms: skipTransforms,
              }
            : undefined,
        );
      } finally {
        processingMutationsEditors["delete"](editor);
      }
    }

    function flushRootMutations(editor, rerenderText, ifRecorded) {
      var observer = editor._observer;
      if (observer !== null) {
        var mutations = observer.takeRecords();
        if (!ifRecorded || mutations.length > 0) {
          flushMutations(editor, mutations, observer, rerenderText);
        }
      }
    }
    function initMutationObserver(editor) {
      initTextEntryListener(editor);
      editor._observer = new MutationObserver(function (mutations, observer) {
        flushMutations(editor, mutations, observer);
      });
    }

    function isSchemaEqual(schema, a, b) {
      var isEqual = schema.isEqual;
      return a === b || (isEqual !== undefined && isEqual(a, b));
    }

    function isSchemaDefault(schema, value) {
      return isSchemaEqual(schema, value, schema.defaultValue);
    }

    function isSchemaField(accessor) {
      return typeof accessor === "object" && accessor !== null;
    }

    function getterTableOf(fields, key) {
      var getter = schemaOf(fields, key).getter;
      if (!(isSchemaField(getter) && getter.getterTable !== undefined)) {
        formatDevErrorMessage(
          'getterTableOf: "' + key + '" declares no getterTable',
        );
      }
      return nullPrototype(getter.getterTable);
    }

    function setterTableOf(fields, key) {
      var setter = schemaOf(fields, key).setter;
      if (!(isSchemaField(setter) && setter.setterTable !== undefined)) {
        formatDevErrorMessage(
          'setterTableOf: "' + key + '" declares no setterTable',
        );
      }
      return nullPrototype(setter.setterTable);
    }

    function aliasTableOf(fields, key, index) {
      var _schemaOf = schemaOf(fields, key),
        meta = _schemaOf.meta;
      for (var seen = 0; ; ) {
        if (meta.kind === "aliased") {
          if (seen === index) {
            return nullPrototype(meta.aliases);
          }
          seen++;
          meta = meta.inner.meta;
        } else if (meta.kind === "nullable" || meta.kind === "optional") {
          meta = meta.inner.meta;
        } else if (meta.kind === "array") {
          meta = meta.item.meta;
        } else {
          {
            formatDevErrorMessage(
              'aliasTableOf: "' +
                key +
                '" declares no alias table ' +
                String(index),
            );
          }
        }
      }
    }

    function setterDefaultOf(fields, key) {
      var schema = schemaOf(fields, key);
      var setter = schema.setter;
      if (!(isSchemaField(setter) && setter.setterTable !== undefined)) {
        formatDevErrorMessage(
          'setterDefaultOf: "' + key + '" declares no setterTable',
        );
      }
      var stored = String(schema.defaultValue);
      if (!hasOwnKey(setter.setterTable, stored)) {
        formatDevErrorMessage(
          'setterDefaultOf: "' +
            key +
            '" has no setterTable entry for its default ' +
            stored,
        );
      }
      return setter.setterTable[stored];
    }
    function nullPrototype(table) {
      return Object.assign(Object.create(null), table);
    }
    function schemaOf(fields, key) {
      var schema = fields.get(key);
      if (!(schema !== undefined)) {
        formatDevErrorMessage(
          'the composed schema declares no property "' + key + '"',
        );
      }
      return schema;
    }

    function makeSchema(
      parse,
      meta,

      defaultValue,
      isEqual,
      accepts,
    ) {
      if (accepts !== undefined) {
        DERIVED_ACCEPTS.add(accepts);
      }
      var derived = defaultValue === undefined;
      var resolved = derived ? parse(undefined) : defaultValue;
      if (derived) {
        deepFreeze(resolved);
      }

      return Object.assign(parse, {
        accepts: accepts,
        defaultValue: resolved,
        isEqual: isEqual,
        meta: meta,
      });
    }

    function isNodeSchema(value) {
      return (
        isRecord(value) && isRecord(value.meta) && value.meta.kind === "node"
      );
    }

    function undeclared(combinator, inner) {
      {
        if (
          !(
            inner.getter === undefined &&
            inner.setter === undefined &&
            !isNodeSchema(inner)
          )
        ) {
          formatDevErrorMessage(
            combinator +
              ": the schema it wraps names an accessor. Accessors are named once, on the outermost schema of a property, both directions in that one call",
          );
        }
        notNestedSet(combinator, inner);
      }
    }

    function notNestedSet(combinator, inner) {
      var meta = inner == null ? undefined : inner.meta;
      if (!(meta == null || meta.kind !== "set")) {
        formatDevErrorMessage(
          combinator +
            ": arraySetValue can only be the whole value of a createState, not part of another schema or a node property",
        );
      }
    }

    var DERIVED_ACCEPTS = new WeakSet();

    function declaredAccepts(schema) {
      var accepts = schema.accepts;
      return accepts === undefined || DERIVED_ACCEPTS.has(accepts)
        ? undefined
        : accepts;
    }

    var CALLER_OWNED = new WeakSet();

    function markCallerOwned(value) {
      if (value !== null && typeof value === "object") {
        CALLER_OWNED.add(value);
      }
      return value;
    }
    function deepFreeze(value) {
      if (
        value === null ||
        typeof value !== "object" ||
        Object.isFrozen(value) ||
        CALLER_OWNED.has(value)
      ) {
        return;
      }
      Object.freeze(value);
      for (var inner of Object.values(value)) {
        deepFreeze(inner);
      }
    }

    function isRecord(value) {
      return typeof value === "object" && value !== null;
    }

    function liftIsEqual(inner) {
      var isEqual = inner.isEqual;
      return isEqual === undefined
        ? undefined
        : function (a, b) {
            return a == null || b == null ? a === b : isEqual(a, b);
          };
    }

    function liftAccepts(inner, isNil) {
      return function (value) {
        return isNil(value) || $acceptsValue(inner, value);
      };
    }

    function $acceptsValue(schema, value) {
      var accepts = schema.accepts;

      return accepts !== undefined
        ? accepts.call(schema, value)
        : $schemaMatch(schema, value) !== undefined;
    }

    var CATCH_ALL_CACHE = new WeakMap();

    function $isCatchAll(schema) {
      var cached = CATCH_ALL_CACHE.get(schema);
      if (cached !== undefined) {
        return cached;
      }
      var result = $computeIsCatchAll(schema);
      CATCH_ALL_CACHE.set(schema, result);
      return result;
    }
    function $computeIsCatchAll(schema) {
      var meta = schema.meta;
      if (meta == null) {
        return false;
      }
      if (declaredAccepts(schema) !== undefined) {
        return false;
      }
      switch (meta.kind) {
        case "raw":
          return true;
        case "union":
          return (
            meta.members != null &&
            meta.members.length > 0 &&
            meta.members.every(function (member) {
              return $isCatchAll(member);
            })
          );
        case "nullable":
        case "optional":
        case "transform":
        case "aliased":
          return meta.inner != null && $isCatchAll(meta.inner);
        default:
          return false;
      }
    }

    var FIT_WHOLE = 1;
    var FIT_VIA_CATCH_ALL = 2;
    var FIT_COERCIBLE = 3;
    var FIT_NONE = 4;
    function $fitOf(schema, value) {
      var meta = schema.meta;

      if (meta == null) {
        return $acceptsValue(schema, value) ? FIT_WHOLE : FIT_NONE;
      }

      var declared = declaredAccepts(schema);
      var narrowed = declared !== undefined;
      if (narrowed && !declared.call(schema, value)) {
        return FIT_NONE;
      }
      var fit = $metaFitOf(schema, meta, value, narrowed);

      return narrowed && fit === FIT_NONE ? FIT_COERCIBLE : fit;
    }

    function $metaFitOf(schema, meta, value, narrowed) {
      switch (meta.kind) {
        case "raw":
          return narrowed ? FIT_WHOLE : FIT_VIA_CATCH_ALL;
        case "array": {
          if (!Array.isArray(value)) {
            return FIT_NONE;
          }
          if (meta.item == null) {
            return FIT_WHOLE;
          }
          var worst = FIT_WHOLE;
          for (var i = 0; i < value.length; i++) {
            if (value[i] !== undefined) {
              var itemFit = $fitOf(meta.item, value[i]);
              if (itemFit > worst) {
                worst = itemFit;
              }
            }
          }

          return worst >= FIT_COERCIBLE ? FIT_COERCIBLE : worst;
        }
        case "object": {
          var fields = meta.fields;
          if (!isPlainObject(value)) {
            return FIT_NONE;
          }
          if (fields == null) {
            return FIT_WHOLE;
          }

          if (!narrowed && hasUndeclaredKey(value, fields)) {
            return FIT_NONE;
          }
          var _worst = FIT_WHOLE;
          for (var key of Object.keys(value)) {
            if (hasOwnKey(fields, key)) {
              var fieldFit = $fitOf(fields[key], value[key]);
              if (fieldFit > _worst) {
                _worst = fieldFit;
              }
            }
          }
          return _worst >= FIT_COERCIBLE ? FIT_COERCIBLE : _worst;
        }
        case "union":
          return meta.members == null
            ? FIT_WHOLE
            : $bestUnionMember(meta.members, value).fit;
        case "aliased":

        case "nullable":
        case "optional":
        case "transform": {
          var owned =
            meta.kind === "aliased"
              ? typeof value === "string" &&
                meta.aliases != null &&
                hasOwnKey(meta.aliases, value)
              : meta.kind === "nullable"
                ? value == null
                : meta.kind === "optional" && value === undefined;
          return owned || meta.inner == null
            ? FIT_WHOLE
            : $fitOf(meta.inner, value);
        }
        default:
          return narrowed || $acceptsValue(schema, value)
            ? FIT_WHOLE
            : FIT_NONE;
      }
    }

    function $bestUnionMember(members, value) {
      var member;

      var bestRank = FIT_NONE;
      var bestFit = FIT_NONE;
      for (var i = 0; i < members.length; i++) {
        var candidate = members[i];
        var fit = $fitOf(candidate, value);
        var rank =
          fit < FIT_COERCIBLE && $isCatchAll(candidate) ? FIT_COERCIBLE : fit;
        if (rank < bestRank) {
          member = candidate;
          bestRank = rank;
          bestFit = fit;
          if (rank === FIT_WHOLE) {
            break;
          }
        }
      }
      return {
        fit: bestFit,
        member: member,
      };
    }

    function $selectUnionMember(members, value) {
      return $bestUnionMember(members, value).member;
    }

    function hasOwnKey(source, key) {
      return Object.prototype.hasOwnProperty.call(source, key);
    }

    function isPlainRecord(value) {
      return isRecord(value) && !Array.isArray(value);
    }

    function isPlainObject(value) {
      if (!isPlainRecord(value)) {
        return false;
      }
      var prototype = Object.getPrototypeOf(value);
      return prototype === Object.prototype || prototype === null;
    }

    function hasUndeclaredKey(source, fields) {
      for (var key of Object.keys(source)) {
        if (!hasOwnKey(fields, key)) {
          return true;
        }
      }
      return false;
    }

    function stringValue(defaultValue) {
      if (defaultValue === void 0) {
        defaultValue = "";
      }
      return makeSchema(
        function (value) {
          return typeof value === "string" ? value : defaultValue;
        },
        {
          kind: "string",
        },
        undefined,
        undefined,

        function (value) {
          return typeof value === "string";
        },
      );
    }

    var JSON_NUMBER$1 = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;

    function numberValue(defaultValue, options) {
      if (defaultValue === void 0) {
        defaultValue = 0;
      }
      if (options === void 0) {
        options = {};
      }
      var _options = options,
        integer = _options.integer,
        clamp = _options.clamp;

      var min =
        integer && options.min !== undefined
          ? Math.ceil(options.min)
          : options.min;
      var max =
        integer && options.max !== undefined
          ? Math.floor(options.max)
          : options.max;
      {
        if (!(min === undefined || max === undefined || min <= max)) {
          formatDevErrorMessage(
            "numberValue: the domain is empty; min " +
              String(min) +
              " is above max " +
              String(max) +
              (integer && (min !== options.min || max !== options.max)
                ? " (rounded inward from " +
                  String(options.min) +
                  ".." +
                  String(options.max) +
                  " because the domain is integers)"
                : ""),
          );
        }
      }
      var coerce = function coerce(value) {
        return typeof value === "string" && JSON_NUMBER$1.test(value)
          ? Number(value)
          : value;
      };

      var isNumeric = function isNumeric(parsed) {
        return (
          typeof parsed === "number" &&
          Number.isFinite(parsed) &&
          (!integer || Number.isInteger(parsed))
        );
      };
      var inDomain = function inDomain(parsed) {
        return (
          isNumeric(parsed) &&
          (min === undefined || parsed >= min) &&
          (max === undefined || parsed <= max)
        );
      };
      return makeSchema(
        function (value) {
          var parsed = coerce(value);
          if (clamp && isNumeric(parsed)) {
            return min !== undefined && parsed < min
              ? min
              : max !== undefined && parsed > max
                ? max
                : parsed;
          }
          return inDomain(parsed) ? parsed : defaultValue;
        },
        {
          clamp: clamp,
          integer: integer,
          kind: "number",
          max: max,
          min: min,
        },
        undefined,
        undefined,

        function (value) {
          return clamp ? isNumeric(coerce(value)) : inDomain(coerce(value));
        },
      );
    }

    function booleanValue(defaultValue) {
      if (defaultValue === void 0) {
        defaultValue = false;
      }
      return makeSchema(
        function (value) {
          return typeof value === "boolean" ? value : defaultValue;
        },
        {
          kind: "boolean",
        },
        undefined,
        undefined,

        function (value) {
          return typeof value === "boolean";
        },
      );
    }

    function enumValue(values) {
      var defaultValue = markCallerOwned(
        (arguments.length <= 1 ? 0 : arguments.length - 1) !== 0
          ? arguments.length <= 1
            ? undefined
            : arguments[1]
          : values[0],
      );
      {
        if (!(values.length > 0)) {
          formatDevErrorMessage(
            "enumValue: values must not be empty; an enum with no members admits no value",
          );
        }
      }
      var allowed = new Set(values);

      {
        if (!allowed.has(defaultValue)) {
          formatDevErrorMessage(
            "enumValue: the default value is not one of the values",
          );
        }
      }
      return makeSchema(
        function (value) {
          return value !== undefined && allowed.has(value)
            ? value
            : defaultValue;
        },
        {
          kind: "enum",
          values: values,
        },

        defaultValue,
        undefined,

        function (value) {
          return (
            allowed.has(value) &&
            (value !== undefined || defaultValue === undefined)
          );
        },
      );
    }

    function nullable(inner, options) {
      if (options === void 0) {
        options = {};
      }
      undeclared("nullable", inner);
      var _options2 = options,
        defaultAsNull = _options2.defaultAsNull;
      return makeSchema(
        function (value) {
          if (value == null) {
            return null;
          }
          var parsed = inner(value);
          return defaultAsNull && isSchemaDefault(inner, parsed)
            ? null
            : parsed;
        },
        {
          defaultAsNull: defaultAsNull,
          inner: inner,
          kind: "nullable",
        },
        undefined,
        liftIsEqual(inner),

        liftAccepts(inner, function (value) {
          return value == null;
        }),
      );
    }

    function optional(inner, options) {
      if (options === void 0) {
        options = {};
      }
      undeclared("optional", inner);
      var _options3 = options,
        omitDefault = _options3.omitDefault;
      return makeSchema(
        function (value) {
          if (value === undefined) {
            return undefined;
          }
          var parsed = inner(value);
          return omitDefault && isSchemaDefault(inner, parsed)
            ? undefined
            : parsed;
        },
        {
          inner: inner,
          kind: "optional",
          omitDefault: omitDefault,
        },
        undefined,
        liftIsEqual(inner),

        liftAccepts(inner, function (value) {
          return value === undefined;
        }),
      );
    }

    function $schemaMatch(schema, value) {
      var accepts = schema.accepts;
      if (accepts !== undefined) {
        return $acceptsValue(schema, value)
          ? {
              parsed: schema(value),
            }
          : undefined;
      }
      var parsed = schema(value);

      return !isSchemaDefault(schema, parsed) || value === schema.defaultValue
        ? {
            parsed: parsed,
          }
        : undefined;
    }

    function $sameContent(a, b) {
      if (a === b) {
        return true;
      }
      if (Array.isArray(a) || Array.isArray(b)) {
        if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
          return false;
        }

        for (var i = 0; i < a.length; i++) {
          if (!$sameContent(a[i], b[i])) {
            return false;
          }
        }
        return true;
      }
      if (!isPlainObject(a) || !isPlainObject(b)) {
        return false;
      }
      var keys = Object.keys(a);
      return (
        keys.length === Object.keys(b).length &&
        keys.every(function (key) {
          return hasOwnKey(b, key) && $sameContent(a[key], b[key]);
        })
      );
    }

    function unionValue(members) {
      {
        if (!(members.length > 0)) {
          formatDevErrorMessage(
            "unionValue: at least one member schema is required",
          );
        }
        for (var member of members) {
          undeclared("unionValue", member);
        }
      }

      var fallback =
        (arguments.length <= 1 ? 0 : arguments.length - 1) !== 0
          ? markCallerOwned(arguments.length <= 1 ? undefined : arguments[1])
          : members[0].defaultValue;

      var $match = function $match(value) {
        var member = $selectUnionMember(members, value);
        return member === undefined
          ? undefined
          : {
              member: member,
              parsed: member(value),
            };
      };
      return makeSchema(
        function (value) {
          if (value === undefined) {
            return fallback;
          }
          var matched = $match(value);
          return matched === undefined ? fallback : matched.parsed;
        },
        {
          kind: "union",
          members: members,
        },

        fallback,

        $sameContent,

        function (value) {
          return (
            (value !== undefined || fallback === undefined) &&
            members.some(function (member) {
              return $acceptsValue(member, value);
            })
          );
        },
      );
    }

    function nodeSchema() {
      return function (fields) {
        return nodeSchemaOf(fields);
      };
    }

    function nodeSchemaOf(fields) {
      var schema = {
        meta: {
          fields: fields,
          kind: "node",
        },
      };
      {
        for (var _ref12 of Object.entries(fields)) {
          var key = _ref12[0];
          var field = _ref12[1];
          if (!!isNodeSchema(field)) {
            formatDevErrorMessage(
              'nodeSchema: field "' +
                key +
                '" is itself a node schema; a nested object is an objectValue, whose fields name no accessor',
            );
          }
        }
      }
      return schema;
    }

    function aliasedValue(inner, aliases) {
      undeclared("aliasedValue", inner);

      var isAlias = function isAlias(value) {
        return typeof value === "string" && hasOwnKey(aliases, value);
      };
      return makeSchema(
        function (value) {
          return isAlias(value) ? aliases[value] : inner(value);
        },
        {
          aliases: aliases,
          inner: inner,
          kind: "aliased",
        },

        inner.defaultValue,
        inner.isEqual,

        function (value) {
          return isAlias(value) || $acceptsValue(inner, value);
        },
      );
    }

    function transformValue(inner, transform, options) {
      if (options === void 0) {
        options = {};
      }
      undeclared("transformValue", inner);
      var schema = makeSchema(
        function (value) {
          return transform(inner(value));
        },
        {
          inner: inner,
          kind: "transform",
        },

        markCallerOwned(transform(inner.defaultValue)),
        options.isEqual,

        function (value) {
          return $acceptsValue(inner, value);
        },
      );

      {
        if (
          !(
            options.isEqual === undefined ||
            (schema.defaultValue !== null &&
              typeof schema.defaultValue === "object")
          )
        ) {
          formatDevErrorMessage(
            "transformValue: isEqual compares reference-typed values, but this schema parses to " +
              typeof schema.defaultValue +
              ". Two primitives that are not === are two different serialized values; declaring them equal loses one of them in the compact form.",
          );
        }
      }
      return schema;
    }

    function rawValue() {
      return makeSchema(
        function (value) {
          return value === undefined ? undefined : value;
        },
        {
          kind: "raw",
        },
        undefined,
        undefined,

        function () {
          return true;
        },
      );
    }

    function arrayValue(item) {
      undeclared("arrayValue", item);
      return makeSchema(
        function (value) {
          if (!Array.isArray(value)) {
            return [];
          }

          var result = new Array(value.length);
          for (var i = 0; i < value.length; i++) {
            result[i] = item(value[i]);
          }
          return result;
        },
        {
          item: item,
          kind: "array",
        },
        undefined,

        function (a, b) {
          if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
            return false;
          }
          for (var i = 0; i < a.length; i++) {
            if (!isSchemaEqual(item, a[i], b[i])) {
              return false;
            }
          }
          return true;
        },

        function (value) {
          return Array.isArray(value);
        },
      );
    }

    function arraySetValue(item) {
      undeclared("arraySetValue", item);
      {
        if (!(typeof item.defaultValue === "string")) {
          formatDevErrorMessage(
            "arraySetValue: the item schema must produce strings",
          );
        }
      }
      return makeSchema(
        function (value) {
          if (!Array.isArray(value)) {
            return Object.freeze([]);
          }
          if (Object.isFrozen(value) && $isCanonicalSet(item, value)) {
            return value;
          }
          var members = [];
          for (var i = 0; i < value.length; i++) {
            var member = value[i];

            if (member !== undefined && $acceptsValue(item, member)) {
              members.push(item(member));
            }
          }
          members.sort();
          var result = [];
          for (var _i2 = 0; _i2 < members.length; _i2++) {
            if (_i2 === 0 || members[_i2] !== members[_i2 - 1]) {
              result.push(members[_i2]);
            }
          }
          return Object.freeze(result);
        },
        {
          item: item,
          kind: "set",
        },
        undefined,
        isArraySetEqual,
        function (value) {
          return Array.isArray(value);
        },
      );
    }

    function $isCanonicalSet(item, value) {
      for (var i = 0; i < value.length; i++) {
        var member = value[i];
        if (
          typeof member !== "string" ||
          (i > 0 && !(value[i - 1] < member)) ||
          !$acceptsValue(item, member) ||
          item(member) !== member
        ) {
          return false;
        }
      }
      return true;
    }

    function isArraySetEqual(a, b) {
      if (a === b) {
        return true;
      }
      if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
        return false;
      }
      for (var i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
          return false;
        }
      }
      return true;
    }

    function objectValue(fields) {
      var schema = objectSchema("objectValue", fields);
      {
        for (var _ref14 of Object.entries(fields)) {
          var key = _ref14[0];
          var field = _ref14[1];

          if (
            !(
              field.getter === undefined &&
              field.setter === undefined &&
              !isNodeSchema(field)
            )
          ) {
            formatDevErrorMessage(
              'objectValue: field "' +
                key +
                "\" names an accessor, and an object's field is not a node's property. A node's own schema is nodeSchema<MyNode>()({...})",
            );
          }
        }
      }
      return schema;
    }

    function objectSchema(combinator, fields) {
      var entries = Object.entries(fields);
      return makeSchema(
        function (value) {
          var source = value !== null && typeof value === "object" ? value : {};
          var result = {};
          for (var i = 0; i < entries.length; i++) {
            var _entries$i = entries[i],
              key = _entries$i[0],
              schema = _entries$i[1];
            result[key] = schema(source[key]);
          }
          return result;
        },
        {
          fields: fields,
          kind: "object",
        },
        undefined,

        function (a, b) {
          return (
            isPlainObject(a) &&
            isPlainObject(b) &&
            !hasUndeclaredKey(a, fields) &&
            !hasUndeclaredKey(b, fields) &&
            entries.every(function (_ref15) {
              var key = _ref15[0],
                schema = _ref15[1];
              return isSchemaEqual(schema, a[key], b[key]);
            })
          );
        },

        function (value) {
          return isPlainObject(value) && !hasUndeclaredKey(value, fields);
        },
      );
    }

    function withField(schema, field) {
      return named(
        "withField",
        schema,
        {
          getter: {
            field: field.field,
            getterTable: field.getterTable,
            method: field.getter,
            when: field.when,
          },
          setter: {
            field: field.field,
            method: field.setter,
            setterTable: field.setterTable,
          },
        },
        field.derived === true,
      );
    }

    function withAccessors(schema, accessors) {
      return named(
        "withAccessors",
        schema,
        {
          getter: accessors.getter,
          setter: accessors.setter,
        },
        accessors.derived === true,
      );
    }

    function named(combinator, schema, accessors, derived) {
      if (derived === void 0) {
        derived = false;
      }
      undeclared(combinator, schema);

      return Object.assign(
        function (value) {
          return schema(value);
        },
        babelHelpers["extends"](
          {
            accepts: schema.accepts,
            defaultValue: schema.defaultValue,
          },
          derived
            ? {
                derived: true,
              }
            : {},
          {
            getter: accessors.getter,
            isEqual: schema.isEqual,
            meta: schema.meta,
            setter: accessors.setter,
          },
        ),
      );
    }

    var NODE_STATE_DIRECT = "direct";

    var NODE_STATE_LATEST = "latest";
    var StateConfig = function StateConfig(key, stateValueConfig) {
      this.key = key;
      this.derived = stateValueConfig.derived === true;

      var schema = isIntrospectableSchema(stateValueConfig.parse)
        ? stateValueConfig.parse
        : undefined;
      this.schema = schema;
      this.parse = stateValueConfig.parse.bind(stateValueConfig);
      this.unparse = (stateValueConfig.unparse || coerceToJSON).bind(
        stateValueConfig,
      );

      this.isEqual = stateValueConfig.isEqual
        ? stateValueConfig.isEqual.bind(stateValueConfig)
        : schema !== undefined && schema.isEqual !== undefined
          ? function (a, b) {
              return isSchemaEqual(schema, a, b);
            }
          : Object.is;

      this.defaultValue =
        schema !== undefined ? schema.defaultValue : this.parse(undefined);
      this.resetOnCopyNode = stateValueConfig.resetOnCopyNode || false;
    };

    function isIntrospectableSchema(parse) {
      return (
        "meta" in parse &&
        typeof parse.meta === "object" &&
        parse.meta !== null &&
        "kind" in parse.meta &&
        typeof parse.meta.kind === "string" &&
        "defaultValue" in parse
      );
    }

    function createState(key, valueConfig) {
      return new StateConfig(key, valueConfig);
    }

    function $getState(node, stateConfig, version) {
      if (version === void 0) {
        version = NODE_STATE_LATEST;
      }
      var latestOrDirectNode =
        version === NODE_STATE_LATEST ? node.getLatest() : node;
      var state = latestOrDirectNode.__state;
      if (state) {
        $checkCollision(node, stateConfig, state);
        return state.getValue(stateConfig);
      }
      return stateConfig.defaultValue;
    }

    function $getStateChange(node, prevNode, stateConfig) {
      var value = $getState(node, stateConfig, NODE_STATE_DIRECT);
      var prevValue = $getState(prevNode, stateConfig, NODE_STATE_DIRECT);
      return stateConfig.isEqual(value, prevValue) ? null : [value, prevValue];
    }

    function $setState(node, stateConfig, valueOrUpdater) {
      errorOnReadOnly();
      var value;
      if (typeof valueOrUpdater === "function") {
        var latest = node.getLatest();
        var prevValue = $getState(latest, stateConfig);
        value = canonicalValue(stateConfig, valueOrUpdater(prevValue));
        if (stateConfig.isEqual(prevValue, value)) {
          return latest;
        }
      } else {
        value = canonicalValue(stateConfig, valueOrUpdater);
      }
      var writable = node.getWritable();
      var state = $getWritableNodeState(writable);
      $checkCollision(node, stateConfig, state);
      state.updateFromKnown(stateConfig, value);
      return writable;
    }

    function canonicalValue(stateConfig, value) {
      var schema = stateConfig.schema;
      return schema !== undefined && schema.meta.kind === "set"
        ? stateConfig.parse(value)
        : value;
    }

    function $checkCollision(node, stateConfig, state) {
      {
        var collision = state.sharedNodeState.sharedConfigMap.get(
          stateConfig.key,
        );
        if (collision !== undefined && collision !== stateConfig) {
          {
            formatDevErrorMessage(
              "$setState: State key collision " +
                JSON.stringify(stateConfig.key) +
                " detected in " +
                node.constructor.name +
                " node with type " +
                node.getType() +
                " and key " +
                node.getKey() +
                ". Only one StateConfig with a given key should be used on a node.",
            );
          }
        }
      }
    }

    function createSharedNodeState(nodeConfig) {
      var sharedConfigMap = new Map();
      var flatKeys = new Set();
      for (var _ref17 of iterStaticNodeConfigChain(
        typeof nodeConfig === "function" ? nodeConfig : nodeConfig.replace,
      )) {
        var ownNodeConfig = _ref17.ownNodeConfig;
        if (ownNodeConfig && ownNodeConfig.stateConfigs) {
          for (var requiredStateConfig of ownNodeConfig.stateConfigs) {
            var stateConfig = void 0;
            if ("stateConfig" in requiredStateConfig) {
              stateConfig = requiredStateConfig.stateConfig;
              if (requiredStateConfig.flat) {
                {
                  if (!!(stateConfig.key in Object.prototype)) {
                    formatDevErrorMessage(
                      'createState: flat state key "' +
                        stateConfig.key +
                        '" is a member of Object.prototype, which a serialized node inherits, so it cannot be told apart from a key the document never carried',
                    );
                  }
                }
                flatKeys.add(stateConfig.key);
              }
            } else {
              stateConfig = requiredStateConfig;
            }
            sharedConfigMap.set(stateConfig.key, stateConfig);
          }
        }
      }
      return {
        flatKeys: flatKeys,
        sharedConfigMap: sharedConfigMap,
      };
    }

    var UNSAFE_STATE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
    var _NodeState = (function () {
      function NodeState(
        node,
        sharedNodeState,
        unknownState,
        knownState,
        size,
      ) {
        if (unknownState === void 0) {
          unknownState = undefined;
        }
        if (knownState === void 0) {
          knownState = new Map();
        }
        if (size === void 0) {
          size = undefined;
        }
        this.node = node;
        this.sharedNodeState = sharedNodeState;
        this.unknownState = unknownState;
        this.knownState = knownState;
        var sharedConfigMap = this.sharedNodeState.sharedConfigMap;
        var computedSize =
          size !== undefined
            ? size
            : computeSize(sharedConfigMap, unknownState, knownState);
        {
          if (!(size === undefined || computedSize === size)) {
            formatDevErrorMessage(
              "NodeState: size != computedSize (" +
                String(size) +
                " != " +
                String(computedSize) +
                ")",
            );
          }
          for (var stateConfig of knownState.keys()) {
            if (!sharedConfigMap.has(stateConfig.key)) {
              formatDevErrorMessage(
                "NodeState: sharedConfigMap missing knownState key " +
                  stateConfig.key,
              );
            }
          }
        }
        this.size = computedSize;
      }
      var _proto6 = NodeState.prototype;
      _proto6.getValue = function getValue(stateConfig) {
        var known = this.knownState.get(stateConfig);
        if (known !== undefined) {
          return known;
        }
        this.sharedNodeState.sharedConfigMap.set(stateConfig.key, stateConfig);
        var parsed = stateConfig.defaultValue;
        if (this.unknownState && stateConfig.key in this.unknownState) {
          var jsonValue = this.unknownState[stateConfig.key];
          if (jsonValue !== undefined) {
            parsed = stateConfig.parse(jsonValue);
          }

          this.knownState.set(stateConfig, parsed);
        }
        return parsed;
      };
      _proto6.getInternalState = function getInternalState() {
        return [this.unknownState, this.knownState];
      };
      _proto6.toJSON = function toJSON() {
        var state = babelHelpers["extends"]({}, this.unknownState);

        var flatState = {};
        for (var _ref19 of this.knownState) {
          var stateConfig = _ref19[0];
          var v = _ref19[1];
          if (stateConfig.isEqual(v, stateConfig.defaultValue)) {
            delete state[stateConfig.key];
          } else {
            state[stateConfig.key] = stateConfig.unparse(v);
          }
        }
        for (var key of this.sharedNodeState.flatKeys) {
          if (key in state) {
            flatState[key] = state[key];
            delete state[key];
          }
        }
        if (undefinedIfEmpty(state)) {
          flatState[NODE_STATE_KEY] = state;
        }
        return flatState;
      };
      _proto6.getWritable = function getWritable(node) {
        if (this.node === node) {
          return this;
        }
        var sharedNodeState = this.sharedNodeState,
          unknownState = this.unknownState;
        var nextKnownState = new Map(this.knownState);
        return new NodeState(
          node,
          sharedNodeState,
          parseAndPruneNextUnknownState(
            sharedNodeState.sharedConfigMap,
            nextKnownState,
            unknownState,
          ),
          nextKnownState,
          this.size,
        );
      };
      _proto6.resetOnCopyNode = function resetOnCopyNode() {
        for (var stateConfig of this.knownState.keys()) {
          if (stateConfig.resetOnCopyNode) {
            this.knownState.set(stateConfig, stateConfig.defaultValue);
          }
        }
        return this;
      };
      _proto6.updateFromKnown = function updateFromKnown(stateConfig, value) {
        var key = stateConfig.key;
        this.sharedNodeState.sharedConfigMap.set(key, stateConfig);
        var knownState = this.knownState,
          unknownState = this.unknownState;
        if (unknownState && key in unknownState) {
          delete unknownState[key];
          this.unknownState = undefinedIfEmpty(unknownState);
        } else if (!knownState.has(stateConfig)) {
          this.size++;
        }
        knownState.set(stateConfig, value);
      };
      _proto6.updateFromUnknown = function updateFromUnknown(k, v) {
        if (UNSAFE_STATE_KEYS.has(k)) {
          return;
        }
        var stateConfig = this.sharedNodeState.sharedConfigMap.get(k);
        if (stateConfig) {
          this.updateFromKnown(stateConfig, stateConfig.parse(v));
        } else {
          this.unknownState = this.unknownState || {};
          if (!(k in this.unknownState)) {
            this.size++;
          }
          this.unknownState[k] = v;
        }
      };
      _proto6.updateFromJSON = function updateFromJSON(unknownState) {
        var knownState = this.knownState;

        for (var stateConfig of knownState.keys()) {
          knownState.set(stateConfig, stateConfig.defaultValue);
        }

        this.size = knownState.size;
        this.unknownState = undefined;
        if (unknownState) {
          for (var _ref21 of Object.entries(unknownState)) {
            var k = _ref21[0];
            var v = _ref21[1];
            this.updateFromUnknown(k, v);
          }
        }
      };
      return NodeState;
    })();

    function $getWritableNodeState(node) {
      var writable = node.getWritable();
      var state = writable.__state
        ? writable.__state.getWritable(writable)
        : new _NodeState(writable, $getSharedNodeState(writable));
      writable.__state = state;
      return state;
    }

    function $getSharedNodeState(node) {
      return node.__state
        ? node.__state.sharedNodeState
        : getRegisteredNodeOrThrow($getEditor(), node.getType())
            .sharedNodeState;
    }

    function $updateStateFromJSON(node, serialized) {
      var writable = node.getWritable();

      var unknownState = serialized[NODE_STATE_KEY];
      if (writable.__state || unknownState) {
        $getWritableNodeState(node).updateFromJSON(unknownState);
      }
      return writable;
    }

    function nodeStatesAreEquivalent(a, b) {
      if (a === b) {
        return true;
      }
      var keys = new Set();
      return !(
        (a && hasUnequalMapEntry(keys, a, b)) ||
        (b && hasUnequalMapEntry(keys, b, a)) ||
        (a && hasUnequalRecordEntry(keys, a, b)) ||
        (b && hasUnequalRecordEntry(keys, b, a))
      );
    }

    function computeSize(sharedConfigMap, unknownState, knownState) {
      var size = knownState.size;
      if (unknownState) {
        for (var k in unknownState) {
          var sharedConfig = sharedConfigMap.get(k);
          if (!sharedConfig || !knownState.has(sharedConfig)) {
            size++;
          }
        }
      }
      return size;
    }

    function undefinedIfEmpty(obj) {
      if (obj) {
        for (var key in obj) {
          return obj;
        }
      }
      return undefined;
    }

    function coerceToJSON(v) {
      return v;
    }

    function parseAndPruneNextUnknownState(
      sharedConfigMap,
      nextKnownState,
      unknownState,
    ) {
      var nextUnknownState = undefined;
      if (unknownState) {
        for (var _ref23 of Object.entries(unknownState)) {
          var k = _ref23[0];
          var v = _ref23[1];
          if (UNSAFE_STATE_KEYS.has(k)) {
            continue;
          }
          var stateConfig = sharedConfigMap.get(k);
          if (stateConfig) {
            if (!nextKnownState.has(stateConfig)) {
              nextKnownState.set(stateConfig, stateConfig.parse(v));
            }
          } else {
            nextUnknownState = nextUnknownState || {};
            nextUnknownState[k] = v;
          }
        }
      }
      return nextUnknownState;
    }

    function hasUnequalMapEntry(keys, sourceState, otherState) {
      for (var _ref25 of sourceState.knownState) {
        var stateConfig = _ref25[0];
        var value = _ref25[1];
        if (keys.has(stateConfig.key)) {
          continue;
        }
        keys.add(stateConfig.key);
        var otherValue = otherState
          ? otherState.getValue(stateConfig)
          : stateConfig.defaultValue;
        if (otherValue !== value && !stateConfig.isEqual(otherValue, value)) {
          return true;
        }
      }
      return false;
    }

    function hasUnequalRecordEntry(keys, sourceState, otherState) {
      var unknownState = sourceState.unknownState;
      var otherUnknownState = otherState ? otherState.unknownState : undefined;
      if (unknownState) {
        for (var _ref27 of Object.entries(unknownState)) {
          var key = _ref27[0];
          var value = _ref27[1];
          if (keys.has(key)) {
            continue;
          }
          keys.add(key);
          var otherValue = otherUnknownState
            ? otherUnknownState[key]
            : undefined;
          if (value !== otherValue) {
            return true;
          }
        }
      }
      return false;
    }

    function $carryNodeState(from, to) {
      var fromState = from.getLatest().__state;
      if (fromState === undefined || fromState.size === 0) {
        return;
      }
      var toState = to.getLatest().__state;
      var done = new Set();
      if (toState !== undefined) {
        for (var _ref29 of toState.knownState) {
          var stateConfig = _ref29[0];
          done.add(stateConfig.key);
        }
        if (toState.unknownState !== undefined) {
          for (var key of Object.keys(toState.unknownState)) {
            done.add(key);
          }
        }
      }
      var state = $getWritableNodeState(to);
      for (var _ref31 of fromState.knownState) {
        var _stateConfig = _ref31[0];
        var value = _ref31[1];
        if (done.has(_stateConfig.key)) {
          continue;
        }
        done.add(_stateConfig.key);
        if (_stateConfig.isEqual(value, _stateConfig.defaultValue)) {
          continue;
        }
        var own = state.sharedNodeState.sharedConfigMap.get(_stateConfig.key);
        if (own === undefined || own === _stateConfig) {
          state.updateFromKnown(_stateConfig, value);
        } else {
          state.updateFromUnknown(
            _stateConfig.key,
            _stateConfig.unparse(value),
          );
        }
      }
      var unknownState = fromState.unknownState;
      if (unknownState !== undefined) {
        for (var _ref33 of Object.entries(unknownState)) {
          var _key = _ref33[0];
          var _value = _ref33[1];
          if (!done.has(_key)) {
            state.updateFromUnknown(_key, _value);
          }
        }
      }
    }

    function $cloneNodeState(from, to) {
      var state = from.__state;
      return state && state.node === from ? state.getWritable(to) : state;
    }

    function $hasCustomTextContent(node) {
      return (
        !$isRootNode(node) &&
        node.getTextContent !== _ElementNode4.prototype.getTextContent
      );
    }

    var CACHED_TEXT_SIZE_KEY = Symbol["for"]("@lexical/CachedTextSize");

    function $prevSuffixTextSize(startKey, count) {
      return activePrevEditorState.read(
        function () {
          var size = 0;
          var cur = startKey;
          for (var i = 0; i < count && cur !== null; i++) {
            var prevNode = activePrevNodeMap.get(cur);

            if (!(prevNode !== undefined)) {
              formatDevErrorMessage(
                "prevSuffixTextSize: missing prev node for key " + cur,
              );
            }
            if ($isElementNode(prevNode)) {
              var nextNode = activeNextNodeMap.get(cur);
              if (
                nextNode !== undefined &&
                $isElementNode(nextNode) &&
                nextNode.__parent !== prevNode.__parent
              ) {
                size += prevNode.getTextContentSize();
              } else {
                var keyedDom = activePrevKeyToDOMMap.get(cur);
                var cached = keyedDom && keyedDom.__lexicalTextContent;
                if (!(typeof cached === "string")) {
                  formatDevErrorMessage(
                    "prevSuffixTextSize: missing __lexicalTextContent for ElementNode of type " +
                      prevNode.getType(),
                  );
                }
                size += cached.length;
              }
              if (i < count - 1 && !prevNode.isInline()) {
                size += DOUBLE_LINE_BREAK.length;
              }
            } else if ($readSlots(prevNode).size > 0) {
              size += prevNode.getTextContentSize();
            } else {
              var _cached = prevNode[CACHED_TEXT_SIZE_KEY];
              if (!(_cached !== undefined)) {
                formatDevErrorMessage(
                  "prevSuffixTextSize: missing cached size for leaf " +
                    prevNode.getType() +
                    " key " +
                    cur,
                );
              }
              size += _cached;
            }
            cur = prevNode.__next;
          }
          return size;
        },
        {
          editor: activeEditor$1,
        },
      );
    }
    function $setCachedTextSize(node) {
      if ($isElementNode(node) || $readSlots(node).size > 0) {
        return;
      }

      if (node[CACHED_TEXT_SIZE_KEY] !== undefined) {
        return;
      }
      node[CACHED_TEXT_SIZE_KEY] = $isTextNode(node)
        ? node.__text.length
        : node.getTextContentSize();
    }

    var MIN_FAST_PATH_CHILDREN = 4;
    var subTreeTextContent = "";
    var subTreeTextFormat = null;
    var subTreeTextStyle = null;
    var subTreeFirstTextKey = null;

    function $beginCaptureGuard() {
      return {
        firstTextKey: subTreeFirstTextKey,
        format: subTreeTextFormat,
        style: subTreeTextStyle,
      };
    }
    function $endCaptureGuard(saved) {
      if (saved.firstTextKey !== null) {
        subTreeTextFormat = saved.format;
        subTreeTextStyle = saved.style;
        subTreeFirstTextKey = saved.firstTextKey;
      }
    }

    function $bubbleChildFirstText(childKeyedDom) {
      if (subTreeFirstTextKey !== null) {
        return;
      }
      var childFirstKey = childKeyedDom.__lexicalFirstTextKey;
      if (!(childFirstKey !== undefined)) {
        formatDevErrorMessage(
          "$bubbleChildFirstText: missing __lexicalFirstTextKey on element keyed DOM",
        );
      }
      if (childFirstKey === null) {
        return;
      }
      var textNode = activeNextNodeMap.get(childFirstKey);
      if ($isTextNode(textNode)) {
        subTreeTextFormat = textNode.getFormat();
        subTreeTextStyle = textNode.getStyle();
        subTreeFirstTextKey = childFirstKey;
      }
    }
    var activeEditorConfig;
    var activeEditor$1;
    var activeEditorNodes;
    var treatAllNodesAsDirty = false;
    var activeEditorStateReadOnly = false;
    var activeMutationListeners;
    var activeDirtyElements;
    var activeDirtyLeaves;
    var activePrevNodeMap;
    var activePrevEditorState;
    var activeNextNodeMap;
    var activePrevKeyToDOMMap;
    var activeDirtyChildrenByParent;

    var activeMovedSlotContainers;
    var mutatedNodes;
    var activeEditorDOMRenderConfig;
    function $destroyNode(
      key,
      parentDOM,

      keepSlotContainers,
    ) {
      if (keepSlotContainers === void 0) {
        keepSlotContainers = false;
      }
      var node = activePrevNodeMap.get(key);

      var isMoved = activeNextNodeMap.has(key);
      if (parentDOM !== null) {
        var dom = getPrevElementByKeyOrThrow(key);
        if (dom.parentNode === parentDOM) {
          parentDOM.removeChild(dom);
        }
      }
      if (isMoved) {
        return;
      }

      activeEditor$1._keyToDOMMap["delete"](key);
      if ($isElementNode(node)) {
        var children = $createChildrenArray(node, activePrevNodeMap);
        $destroyChildren(
          children,
          0,
          children.length - 1,
          null,
          keepSlotContainers,
        );
      }

      if (node !== undefined) {
        for (var slotKey of $readSlots(node).values()) {
          var container = keepSlotContainers
            ? null
            : $slotContainerForKey(slotKey);
          $destroyNode(slotKey, null, keepSlotContainers);
          if (container !== null) {
            container.remove();
          }
        }
        setMutatedNode(
          mutatedNodes,
          activeEditorNodes,
          activeMutationListeners,
          node,
          "destroyed",
        );
      }
    }
    function $destroyChildren(
      children,
      _startIndex,
      endIndex,
      dom,
      keepSlotContainers,
    ) {
      if (keepSlotContainers === void 0) {
        keepSlotContainers = false;
      }
      for (var startIndex = _startIndex; startIndex <= endIndex; ++startIndex) {
        var child = children[startIndex];
        if (child !== undefined) {
          $destroyNode(child, dom, keepSlotContainers);
        }
      }
    }
    function setTextAlign(domStyle, value) {
      domStyle.setProperty("text-align", value);
    }
    var DEFAULT_INDENT_VALUE = "40px";
    function setElementIndent(dom, indent) {
      var indentClassName = activeEditorConfig.theme.indent;
      if (typeof indentClassName === "string") {
        var elementHasClassName = dom.classList.contains(indentClassName);
        if (indent > 0 && !elementHasClassName) {
          dom.classList.add(indentClassName);
        } else if (indent < 1 && elementHasClassName) {
          dom.classList.remove(indentClassName);
        }
      }
      dom.style.setProperty(
        "padding-inline-start",
        indent === 0
          ? ""
          : "calc(" +
              indent +
              " * var(--lexical-indent-base-value, " +
              DEFAULT_INDENT_VALUE +
              "))",
      );
      removeEmptyDOMAttribute(dom, "class");
      removeEmptyDOMAttribute(dom, "style");
    }
    function setElementFormat(dom, format) {
      var domStyle = dom.style;
      if (format === 0) {
        setTextAlign(domStyle, "");
      } else if (format === IS_ALIGN_LEFT) {
        setTextAlign(domStyle, "left");
      } else if (format === IS_ALIGN_CENTER) {
        setTextAlign(domStyle, "center");
      } else if (format === IS_ALIGN_RIGHT) {
        setTextAlign(domStyle, "right");
      } else if (format === IS_ALIGN_JUSTIFY) {
        setTextAlign(domStyle, "justify");
      } else if (format === IS_ALIGN_START) {
        setTextAlign(domStyle, "start");
      } else if (format === IS_ALIGN_END) {
        setTextAlign(domStyle, "end");
      }
      removeEmptyDOMAttribute(dom, "style");
    }
    function $getReconciledDirection(node) {
      var direction = node.__dir;
      if (direction !== null) {
        return direction;
      }
      if ($isRootNode(node)) {
        return null;
      }
      var parent = node.getParent();
      if (parent === null) {
        return "auto";
      }
      if (!$isRootOrShadowRoot(parent) || parent.__dir !== null) {
        return null;
      }
      return "auto";
    }
    function $setElementDirection(dom, node) {
      var direction = $getReconciledDirection(node);
      if (direction !== null) {
        dom.dir = direction;
      } else {
        dom.removeAttribute("dir");
      }
    }

    function $createSlotDOM(name) {
      var container = $getDocument().createElement("div");
      container.setAttribute("data-lexical-slot", name);
      container.style.display = "none";
      return container;
    }

    function $applySlotEditable(hostDom, decoratorHost, container) {
      if (decoratorHost || hostDom.contentEditable === "false") {
        $markSlotEditable(container, activeEditor$1);
      } else {
        container.removeAttribute("contenteditable");
      }
    }
    function $mountSlotChildren(node, hostDom, slots) {
      var previousSubTreeTextContent = subTreeTextContent;
      var outerSaved = $beginCaptureGuard();
      subTreeTextContent = "";
      var totalText = "";
      var decoratorHost = $isDecoratorNode(node);
      for (var _ref35 of slots) {
        var name = _ref35[0];
        var slotKey = _ref35[1];
        var container = $createSlotDOM(name);
        $applySlotEditable(hostDom, decoratorHost, container);
        hostDom.appendChild(container);
        subTreeTextContent = "";
        var saved = $beginCaptureGuard();
        $createNode(slotKey, $getDOMSlot(node, container, activeEditor$1));
        $endCaptureGuard(saved);
        $applySlotTarget(node, name, hostDom, container);
        totalText += subTreeTextContent;
      }
      $endCaptureGuard(outerSaved);
      subTreeTextContent = previousSubTreeTextContent;
      return totalText;
    }
    function $readSlots(node) {
      return $isSlotHost(node) && node.__slots !== null
        ? node.__slots
        : EMPTY_SLOTS;
    }

    function $applySlotTarget(node, name, hostDom, container) {
      var target = activeEditorDOMRenderConfig.$getSlotTargetElement(
        node,
        name,
        hostDom,
        activeEditor$1,
      );
      if (target !== null) {
        if (container.parentElement !== target) {
          target.appendChild(container);
        }
        container.style.display = "";
      }
    }

    function $slotContainerForKey(slotKey) {
      var movedFrom = activeMovedSlotContainers.get(slotKey);
      if (movedFrom !== undefined) {
        return movedFrom;
      }
      var slotDom = activePrevKeyToDOMMap.get(slotKey);
      return slotDom !== undefined ? slotDom.parentElement : null;
    }

    function $reconcileSlotChildren(prevNode, nextNode, hostDom) {
      var prevSlots = $readSlots(prevNode);
      var nextSlots = $readSlots(nextNode);
      for (var _ref37 of prevSlots) {
        var name = _ref37[0];
        var prevSlotKey = _ref37[1];
        if (!nextSlots.has(name)) {
          var staleContainer = $slotContainerForKey(prevSlotKey);
          $destroyNode(prevSlotKey, null);
          if (staleContainer !== null) {
            staleContainer.remove();
          }
        }
      }
      var previousSubTreeTextContent = subTreeTextContent;
      var outerSaved = $beginCaptureGuard();
      var totalText = "";
      var prevContainer = null;
      var decoratorHost = $isDecoratorNode(nextNode);
      for (var _ref39 of nextSlots) {
        var _name = _ref39[0];
        var nextSlotKey = _ref39[1];
        {
          var _prevSlotKey = prevSlots.get(_name);
          var container =
            _prevSlotKey !== undefined
              ? $slotContainerForKey(_prevSlotKey)
              : null;
          subTreeTextContent = "";
          var saved = $beginCaptureGuard();
          if (container === null) {
            container = $createSlotDOM(_name);

            var firstNonSlot = null;
            for (var child of hostDom.children) {
              if (!child.hasAttribute("data-lexical-slot")) {
                firstNonSlot = child;
                break;
              }
            }
            hostDom.insertBefore(container, firstNonSlot);
            $createNode(
              nextSlotKey,
              $getDOMSlot(nextNode, container, activeEditor$1),
            );
          } else if (_prevSlotKey === nextSlotKey) {
            $reconcileNode(nextSlotKey, container);
          } else {
            if (_prevSlotKey !== undefined) {
              $destroyNode(_prevSlotKey, container);
            }
            $createNode(
              nextSlotKey,
              $getDOMSlot(nextNode, container, activeEditor$1),
            );
          }
          $endCaptureGuard(saved);
          $applySlotEditable(hostDom, decoratorHost, container);
          $applySlotTarget(nextNode, _name, hostDom, container);
          totalText += subTreeTextContent;

          if (container.parentElement === hostDom) {
            var anchor =
              prevContainer === null
                ? hostDom.firstChild
                : prevContainer.nextSibling;
            if (anchor !== container) {
              hostDom.insertBefore(container, anchor);
            }
            prevContainer = container;
          }
        }
      }
      $endCaptureGuard(outerSaved);
      subTreeTextContent = previousSubTreeTextContent;
      return totalText;
    }
    function $createNode(key, slot) {
      var node = activeNextNodeMap.get(key);
      if (node === undefined) {
        {
          formatDevErrorMessage("createNode: node does not exist in nodeMap");
        }
      }

      if (slot !== null) {
        var _prevNode2 = activePrevNodeMap.get(key);
        if (_prevNode2 !== undefined) {
          var existingDOM = activePrevKeyToDOMMap.get(key);
          if (existingDOM !== undefined) {
            var prevSlotHost = $isSlotChild(_prevNode2)
              ? _prevNode2.__slotHost
              : null;
            var nextSlotHost = $isSlotChild(node) ? node.__slotHost : null;
            var modelMoved =
              _prevNode2.__parent !== node.__parent ||
              prevSlotHost !== nextSlotHost;
            var slotChildDomDetached =
              nextSlotHost !== null &&
              existingDOM.parentElement !== slot.element;
            if (modelMoved || slotChildDomDetached) {
              if (
                prevSlotHost !== null &&
                !activeMovedSlotContainers.has(key)
              ) {
                var prevContainer = existingDOM.parentElement;
                if (prevContainer !== null) {
                  activeMovedSlotContainers.set(key, prevContainer);
                }
              }
              slot.insertChild(existingDOM);
              return $reconcileNode(key, slot.element);
            }
          }
        }
      }
      var dom = activeEditorDOMRenderConfig.$createDOM(node, activeEditor$1);
      storeDOMWithKey(key, dom, activeEditor$1);

      if ($isTextNode(node)) {
        dom.setAttribute("data-lexical-text", "true");
      } else if ($isDecoratorNode(node)) {
        dom.setAttribute("data-lexical-decorator", "true");

        setDOMUnmanaged(dom, {
          captureSelection: true,
        });
      }

      var beforeDOM = slot !== null ? slot.before : null;
      var beforePrevDOM = beforeDOM !== null ? beforeDOM.previousSibling : null;
      if ($isElementNode(node)) {
        var outerBefore = subTreeTextContent;
        var indent = node.__indent;
        var childrenSize = node.__size;
        $setElementDirection(dom, node);
        if (indent !== 0) {
          setElementIndent(dom, indent);
        }

        var slots = $readSlots(node);
        var slotTextContent =
          slots.size > 0 ? $mountSlotChildren(node, dom, slots) : "";
        if (childrenSize === 0) {
          dom.__lexicalTextContent = slotTextContent;
          dom.__lexicalFirstTextKey = null;
          subTreeTextContent += slotTextContent;
          if (slots.size > 0) {
            dom.__lexicalSlotTextLength = slotTextContent.length;
          }
        } else {
          var endIndex = childrenSize - 1;
          var children = $createChildrenArray(node, activeNextNodeMap);
          $createChildren(
            children,
            node,
            0,
            endIndex,
            $getDOMSlot(node, dom, activeEditor$1),
          );

          if (slotTextContent !== "") {
            var childText = dom.__lexicalTextContent || "";
            dom.__lexicalTextContent = slotTextContent + childText;
            subTreeTextContent = outerBefore + slotTextContent + childText;
          }
          if (slots.size > 0) {
            dom.__lexicalSlotTextLength = slotTextContent.length;
          }
        }
        if ($hasCustomTextContent(node)) {
          var text = node.getTextContent();
          dom.__lexicalTextContent = text;
          subTreeTextContent = outerBefore + text;
        }
        var format = node.__format;
        if (format !== 0) {
          setElementFormat(dom, format);
        }
        if (!node.isInline()) {
          $reconcileElementTerminatingLineBreak(null, node, dom);
          $reconcileDecoratorBoundaryAnchors(node, dom);
        }
      } else {
        var _text2 = node.getTextContent();
        if ($isDecoratorNode(node)) {
          var decorator = node.decorate(activeEditor$1, activeEditorConfig);
          if (decorator !== null) {
            reconcileDecorator(key, decorator);
          }

          dom.contentEditable = "false";

          var _slots = $readSlots(node);
          if (_slots.size > 0) {
            $mountSlotChildren(node, dom, _slots);
          }
        }
        subTreeTextContent += _text2;
      }

      var prevNode = activePrevNodeMap.get(key);
      if (prevNode !== undefined) {
        if ($isElementNode(prevNode)) {
          var prevChildren = $createChildrenArray(prevNode, activePrevNodeMap);
          $destroyChildren(
            prevChildren,
            0,
            prevChildren.length - 1,
            null,
            true,
          );
        }
        for (var prevSlotKey of $readSlots(prevNode).values()) {
          $destroyNode(prevSlotKey, null, true);
        }
      }
      if (slot !== null) {
        if (
          beforeDOM !== null &&
          beforeDOM.parentNode !== slot.element &&
          (beforePrevDOM === null || beforePrevDOM.parentNode === slot.element)
        ) {
          slot
            .withBefore(
              beforePrevDOM !== null
                ? beforePrevDOM.nextSibling
                : slot.getFirstChild(),
            )
            .insertChild(dom);
        } else {
          slot.insertChild(dom);
        }
      }
      activeEditorDOMRenderConfig.$decorateDOM(node, null, dom, activeEditor$1);

      $setCachedTextSize(node);
      {
        Object.freeze(node);
      }
      setMutatedNode(
        mutatedNodes,
        activeEditorNodes,
        activeMutationListeners,
        node,
        "created",
      );
      return dom;
    }
    function $createChildren(children, element, _startIndex, endIndex, slot) {
      var previousSubTreeTextContent = subTreeTextContent;
      var outerSaved = $beginCaptureGuard();
      subTreeTextContent = "";
      subTreeTextFormat = null;
      subTreeTextStyle = null;
      subTreeFirstTextKey = null;
      var startIndex = _startIndex;
      for (; startIndex <= endIndex; ++startIndex) {
        var saved = $beginCaptureGuard();
        $createNode(children[startIndex], slot);
        var node = activeNextNodeMap.get(children[startIndex]);
        if (node !== null && $isTextNode(node)) {
          if (subTreeTextFormat === null) {
            subTreeTextFormat = node.getFormat();
            subTreeTextStyle = node.getStyle();
            subTreeFirstTextKey = node.__key;
          }
        } else if (
          $isElementNode(node) &&
          startIndex < endIndex &&
          !node.isInline()
        ) {
          subTreeTextContent += DOUBLE_LINE_BREAK;
        }
        $endCaptureGuard(saved);
      }

      var cacheDom = activeEditor$1._keyToDOMMap.get(element.__key);
      if (!(cacheDom !== undefined)) {
        formatDevErrorMessage(
          "$createChildren: Element with key " +
            element.__key +
            " missing from keyToDOMMap",
        );
      }
      cacheDom.__lexicalTextContent = subTreeTextContent;
      cacheDom.__lexicalFirstTextKey = subTreeFirstTextKey;
      subTreeTextContent = previousSubTreeTextContent + subTreeTextContent;

      $endCaptureGuard(outerSaved);
    }
    function $isLastChildLineBreakOrDecorator(element, nodeMap) {
      if (element) {
        var lastKey = element.__last;
        if (lastKey) {
          var node = nodeMap.get(lastKey);
          if (node) {
            return $isLineBreakNode(node)
              ? "line-break"
              : $isDecoratorNode(node) && node.isInline()
                ? "decorator"
                : null;
          }
        }
        return "empty";
      }
      return null;
    }
    function $isBlockDecoratorChild(node) {
      return $isDecoratorNode(node) && !node.isInline();
    }

    function $reconcileDecoratorBoundaryAnchors(nextElement, dom, slot) {
      if (slot === void 0) {
        slot = $getDOMSlot(nextElement, dom, activeEditor$1);
      }
      slot.setDecoratorBoundaryAnchor(
        "leading",
        $isBlockDecoratorChild(nextElement.getFirstChild()),
      );
      slot.setDecoratorBoundaryAnchor(
        "trailing",
        $isBlockDecoratorChild(nextElement.getLastChild()),
      );
    }

    function $reconcileElementTerminatingLineBreak(
      prevElement,
      nextElement,
      dom,
    ) {
      var slot = $getDOMSlot(nextElement, dom, activeEditor$1);
      var nextLineBreak = $isLastChildLineBreakOrDecorator(
        nextElement,
        activeNextNodeMap,
      );

      slot.setManagedLineBreak(nextLineBreak);
    }
    function reconcileTextFormat(element) {
      if (
        subTreeTextFormat != null &&
        subTreeTextFormat !== element.__textFormat &&
        !activeEditorStateReadOnly
      ) {
        element.setTextFormat(subTreeTextFormat);
      }
    }
    function reconcileTextStyle(element) {
      if (
        subTreeTextStyle != null &&
        subTreeTextStyle !== element.__textStyle &&
        !activeEditorStateReadOnly
      ) {
        element.setTextStyle(subTreeTextStyle);
      }
    }
    function $reconcileChildrenWithDirection(
      prevElement,
      nextElement,
      dom,
      derivesTextFields,
    ) {
      subTreeTextFormat = null;
      subTreeTextStyle = null;
      subTreeFirstTextKey = null;
      $reconcileChildren(
        prevElement,
        nextElement,
        $getDOMSlot(nextElement, dom, activeEditor$1),
      );
      if (!$isRootOrShadowRoot(nextElement)) {
        if (derivesTextFields) {
          reconcileTextFormat(nextElement);
          reconcileTextStyle(nextElement);
        }
      }
    }
    function $buildDirtyChildrenByParent() {
      var map = new Map();
      var addKeysToMap = function addKeysToMap(keys) {
        for (var key of keys) {
          var node = activeNextNodeMap.get(key);
          if (node === undefined) {
            continue;
          }
          var parentKey = node.__parent;
          if (parentKey === null) {
            continue;
          }
          var set = map.get(parentKey);
          if (set === undefined) {
            set = new Set();
            map.set(parentKey, set);
          }
          set.add(key);
        }
      };
      addKeysToMap(activeDirtyElements.keys());
      addKeysToMap(activeDirtyLeaves);
      return map;
    }

    function $suffixStartIfContiguous(parent, dirty) {
      var k = dirty.size;
      if (k === 0 || k >= parent.__size) {
        return null;
      }
      var cur = parent.__last;
      var suffixStart = null;
      var i = 0;
      while (cur !== null && i < k) {
        if (!dirty.has(cur)) {
          return null;
        }
        suffixStart = cur;
        var node = activeNextNodeMap.get(cur);
        if (node === undefined) {
          return null;
        }
        cur = node.__prev;
        i++;
      }
      if (i !== k) {
        return null;
      }

      if (cur !== null && dirty.has(cur)) {
        return null;
      }
      return suffixStart;
    }

    function $tryReconcileSuffixWithSizeDelta(
      prevElement,
      nextElement,
      slot,
      cacheDom,
      cachedParentText,
      suffixStartKey,
      k,
      sizeDelta,
    ) {
      if (sizeDelta !== 1 && sizeDelta !== -1) {
        return false;
      }

      var expectedK = sizeDelta === 1 ? 2 : 1;
      if (k !== expectedK) {
        return false;
      }

      var kPrime = k - sizeDelta;
      var prevSuffixStartKey = prevElement.__last;
      for (var i = 0; i < kPrime - 1; i++) {
        if (prevSuffixStartKey === null) {
          return false;
        }
        var node = activePrevNodeMap.get(prevSuffixStartKey);
        if (node === undefined) {
          return false;
        }
        prevSuffixStartKey = node.__prev;
      }
      if (prevSuffixStartKey === null) {
        return false;
      }
      var nextStartNode = activeNextNodeMap.get(suffixStartKey);
      var prevStartNode = activePrevNodeMap.get(prevSuffixStartKey);
      if (nextStartNode === undefined || prevStartNode === undefined) {
        return false;
      }

      if (nextStartNode.__prev !== prevStartNode.__prev) {
        return false;
      }
      var nextSuffixKeys = [];
      var cur = suffixStartKey;
      for (var _i3 = 0; _i3 < k; _i3++) {
        if (cur === null) {
          return false;
        }
        nextSuffixKeys.push(cur);
        var _node2 = activeNextNodeMap.get(cur);
        cur = _node2 ? _node2.__next : null;
      }
      var prevSuffixKeys = [];
      cur = prevSuffixStartKey;
      for (var _i4 = 0; _i4 < kPrime; _i4++) {
        if (cur === null) {
          return false;
        }
        prevSuffixKeys.push(cur);
        var _node3 = activePrevNodeMap.get(cur);
        cur = _node3 ? _node3.__next : null;
      }

      var prevSet = new Set(prevSuffixKeys);
      var nextSet = new Set(nextSuffixKeys);
      var ops = [];
      var pi = 0;
      var ni = 0;
      while (pi < kPrime && ni < k) {
        if (nextSuffixKeys[ni] === prevSuffixKeys[pi]) {
          ops.push({
            key: nextSuffixKeys[ni],
            kind: "reconcile",
          });
          pi++;
          ni++;
        } else if (!nextSet.has(prevSuffixKeys[pi])) {
          ops.push({
            key: prevSuffixKeys[pi],
            kind: "destroy",
          });
          pi++;
        } else if (!prevSet.has(nextSuffixKeys[ni])) {
          ops.push({
            key: nextSuffixKeys[ni],
            kind: "create",
            nextIndex: ni,
          });
          ni++;
        } else {
          return false;
        }
      }
      while (pi < kPrime) {
        ops.push({
          key: prevSuffixKeys[pi++],
          kind: "destroy",
        });
      }
      while (ni < k) {
        ops.push({
          key: nextSuffixKeys[ni],
          kind: "create",
          nextIndex: ni,
        });
        ni++;
      }

      var oldSuffixLength = $prevSuffixTextSize(prevSuffixStartKey, kPrime);
      for (var op of ops) {
        var saved = $beginCaptureGuard();
        if (op.kind === "reconcile") {
          $reconcileNode(op.key, slot.element);
        } else if (op.kind === "destroy") {
          $destroyNode(op.key, slot.element);
        } else {
          var beforeDOM = null;
          for (var j = op.nextIndex + 1; j < k; j++) {
            var siblingDOM = activeEditor$1._keyToDOMMap.get(nextSuffixKeys[j]);
            if (siblingDOM !== undefined) {
              beforeDOM = siblingDOM;
              break;
            }
          }

          $createNode(
            op.key,
            slot.withBefore(beforeDOM != null ? beforeDOM : slot.before),
          );
        }
        if (op.kind !== "destroy") {
          var opNode = activeNextNodeMap.get(op.key);
          if (opNode && $isTextNode(opNode) && subTreeTextFormat === null) {
            subTreeTextFormat = opNode.getFormat();
            subTreeTextStyle = opNode.getStyle();
            subTreeFirstTextKey = opNode.__key;
          }
        }
        $endCaptureGuard(saved);
      }
      var newSuffix = "";
      for (var _i5 = 0; _i5 < k; _i5++) {
        var _node4 = activeNextNodeMap.get(nextSuffixKeys[_i5]);
        if (_node4 === undefined) {
          return false;
        }
        var text = void 0;
        if ($isElementNode(_node4)) {
          var childKeyedDom = activeEditor$1._keyToDOMMap.get(
            nextSuffixKeys[_i5],
          );
          var cached = childKeyedDom && childKeyedDom.__lexicalTextContent;
          if (!(typeof cached === "string")) {
            formatDevErrorMessage(
              "tryReconcileSuffixWithSizeDelta: missing __lexicalTextContent on child of type " +
                _node4.getType() +
                " after suffix reconcile",
            );
          }
          text = cached;
        } else {
          text = _node4.getTextContent();
        }
        newSuffix += text;
        if (_i5 < k - 1 && $isElementNode(_node4) && !_node4.isInline()) {
          newSuffix += DOUBLE_LINE_BREAK;
        }
      }

      var slotLen = cacheDom.__lexicalSlotTextLength || 0;
      var prevChildText =
        slotLen > 0 ? cachedParentText.slice(slotLen) : cachedParentText;
      cacheDom.__lexicalTextContent =
        prevChildText.slice(0, prevChildText.length - oldSuffixLength) +
        newSuffix;
      return true;
    }

    function $resolveSuffixPathFormat(nextElement, dom, dirtyChildren) {
      var cachedFirstTextKey = dom.__lexicalFirstTextKey;
      if (cachedFirstTextKey != null) {
        var parentKey = nextElement.__key;
        var ancestor = cachedFirstTextKey;
        while (ancestor !== null) {
          var node = activeNextNodeMap.get(ancestor);
          if (node === undefined) {
            ancestor = null;
            break;
          }
          if (node.__parent === parentKey) {
            break;
          }
          ancestor = node.__parent;
        }
        if (ancestor !== null && !dirtyChildren.has(ancestor)) {
          var textNode = activeNextNodeMap.get(cachedFirstTextKey);
          if ($isTextNode(textNode)) {
            subTreeTextFormat = textNode.getFormat();
            subTreeTextStyle = textNode.getStyle();

            return;
          }
        }
      }

      dom.__lexicalFirstTextKey = subTreeFirstTextKey;
    }
    function $reconcileChildren(prevElement, nextElement, slot) {
      var previousSubTreeTextContent = subTreeTextContent;
      var prevChildrenSize = prevElement.__size;
      var nextChildrenSize = nextElement.__size;
      subTreeTextContent = "";

      var dom = slot.element;
      var cacheDom = activeEditor$1._keyToDOMMap.get(nextElement.__key);
      if (!(cacheDom !== undefined)) {
        formatDevErrorMessage(
          "$reconcileChildren: Element with key " +
            nextElement.__key +
            " missing from keyToDOMMap",
        );
      }
      var sizeDelta = nextChildrenSize - prevChildrenSize;
      if (
        !treatAllNodesAsDirty &&
        Math.abs(sizeDelta) <= 1 &&
        prevChildrenSize >= MIN_FAST_PATH_CHILDREN &&
        prevElement.__first === nextElement.__first &&
        (sizeDelta !== 0 ||
          !activeEditor$1._cloneNotNeeded.has(prevElement.__key))
      ) {
        var cachedParentText = cacheDom.__lexicalTextContent;
        var dirtyChildren = activeDirtyChildrenByParent.get(prevElement.__key);
        if (
          !treatAllNodesAsDirty &&
          !$hasCustomTextContent(nextElement) &&
          typeof cachedParentText === "string" &&
          dirtyChildren !== undefined
        ) {
          var suffixStartKey = $suffixStartIfContiguous(
            nextElement,
            dirtyChildren,
          );
          if (suffixStartKey !== null) {
            var k = dirtyChildren.size;
            if (sizeDelta === 0) {
              var oldSuffixLength = $prevSuffixTextSize(suffixStartKey, k);
              var cur = suffixStartKey;
              var i = 0;
              while (cur !== null && i < k) {
                var node = activeNextNodeMap.get(cur);
                if (node === undefined) {
                  break;
                }
                var saved = $beginCaptureGuard();
                $reconcileNode(cur, dom);
                if ($isTextNode(node) && subTreeTextFormat === null) {
                  subTreeTextFormat = node.getFormat();
                  subTreeTextStyle = node.getStyle();
                  subTreeFirstTextKey = node.__key;
                }
                $endCaptureGuard(saved);
                cur = node.__next;
                i++;
              }
              var newSuffix = "";
              cur = suffixStartKey;
              i = 0;
              while (cur !== null && i < k) {
                var _node5 = activeNextNodeMap.get(cur);
                if (_node5 === undefined) {
                  break;
                }
                var text = void 0;
                if ($isElementNode(_node5)) {
                  var childKeyedDom = activeEditor$1._keyToDOMMap.get(cur);
                  var cached =
                    childKeyedDom && childKeyedDom.__lexicalTextContent;
                  if (!(typeof cached === "string")) {
                    formatDevErrorMessage(
                      "reconcileChildren same-size suffix: missing __lexicalTextContent on child of type " +
                        _node5.getType() +
                        " after reconcile",
                    );
                  }
                  text = cached;
                } else {
                  text = _node5.getTextContent();
                }
                newSuffix += text;
                if (i < k - 1 && $isElementNode(_node5) && !_node5.isInline()) {
                  newSuffix += DOUBLE_LINE_BREAK;
                }
                cur = _node5.__next;
                i++;
              }

              var slotLen = cacheDom.__lexicalSlotTextLength || 0;
              var prevChildText =
                slotLen > 0
                  ? cachedParentText.slice(slotLen)
                  : cachedParentText;
              var newChildText =
                prevChildText.slice(0, prevChildText.length - oldSuffixLength) +
                newSuffix;
              cacheDom.__lexicalTextContent = newChildText;
              subTreeTextContent = previousSubTreeTextContent + newChildText;

              $resolveSuffixPathFormat(nextElement, cacheDom, dirtyChildren);
              return;
            }
            if (
              $tryReconcileSuffixWithSizeDelta(
                prevElement,
                nextElement,
                slot,
                cacheDom,
                cachedParentText,
                suffixStartKey,
                k,
                sizeDelta,
              )
            ) {
              var newCachedText = cacheDom.__lexicalTextContent;
              if (!(typeof newCachedText === "string")) {
                formatDevErrorMessage(
                  "reconcileChildren: $tryReconcileSuffixWithSizeDelta returned true without writing __lexicalTextContent",
                );
              }
              subTreeTextContent = previousSubTreeTextContent + newCachedText;
              $resolveSuffixPathFormat(nextElement, cacheDom, dirtyChildren);
              return;
            }
          }
        }
        if (sizeDelta === 0) {
          var nodeKey = prevElement.__first;
          var _i6 = 0;
          while (nodeKey !== null) {
            var _node6 = activeNextNodeMap.get(nodeKey);
            if (_node6 === undefined) {
              break;
            }
            var isDirty =
              treatAllNodesAsDirty ||
              activeDirtyLeaves.has(nodeKey) ||
              activeDirtyElements.has(nodeKey);
            var _saved = $beginCaptureGuard();
            if (isDirty) {
              $reconcileNode(nodeKey, dom);
            } else {
              var _text3 = void 0;
              var _childKeyedDom = void 0;
              if ($isElementNode(_node6)) {
                _childKeyedDom = activePrevKeyToDOMMap.get(nodeKey);
                var _cached2 =
                  _childKeyedDom && _childKeyedDom.__lexicalTextContent;
                if (!(typeof _cached2 === "string")) {
                  formatDevErrorMessage(
                    "reconcileChildren structurally-clean walk: missing __lexicalTextContent on non-dirty child of type " +
                      _node6.getType(),
                  );
                }
                _text3 = _cached2;
              } else {
                _text3 = _node6.getTextContent();
              }
              subTreeTextContent += _text3;
              if (_childKeyedDom !== undefined) {
                $bubbleChildFirstText(_childKeyedDom);
              }
            }
            if ($isTextNode(_node6)) {
              if (subTreeTextFormat === null) {
                subTreeTextFormat = _node6.getFormat();
                subTreeTextStyle = _node6.getStyle();
                subTreeFirstTextKey = _node6.__key;
              }
            } else if (
              $isElementNode(_node6) &&
              _i6 < nextChildrenSize - 1 &&
              !_node6.isInline()
            ) {
              subTreeTextContent += DOUBLE_LINE_BREAK;
            }
            $endCaptureGuard(_saved);
            nodeKey = _node6.__next;
            _i6++;
          }
          cacheDom.__lexicalTextContent = subTreeTextContent;
          cacheDom.__lexicalFirstTextKey = subTreeFirstTextKey;
          subTreeTextContent = previousSubTreeTextContent + subTreeTextContent;
          return;
        }
      }
      if (prevChildrenSize === 1 && nextChildrenSize === 1) {
        var prevFirstChildKey = prevElement.__first;
        var nextFirstChildKey = nextElement.__first;
        if (prevFirstChildKey === nextFirstChildKey) {
          $reconcileNode(prevFirstChildKey, dom);
        } else {
          var lastDOM = getPrevElementByKeyOrThrow(prevFirstChildKey);
          var replacementDOM = $createNode(nextFirstChildKey, null);
          try {
            if (lastDOM.parentNode === dom) {
              dom.replaceChild(replacementDOM, lastDOM);
            } else {
              slot.insertChild(replacementDOM);
            }
          } catch (error) {
            if (typeof error === "object" && error != null) {
              var msg =
                error.toString() +
                " Parent: " +
                dom.tagName +
                ", new child: {tag: " +
                replacementDOM.tagName +
                " key: " +
                nextFirstChildKey +
                "}, old child: {tag: " +
                lastDOM.tagName +
                ", key: " +
                prevFirstChildKey +
                "}.";
              throw new Error(msg);
            } else {
              throw error;
            }
          }
          $destroyNode(prevFirstChildKey, null);
        }
        var nextChildNode = activeNextNodeMap.get(nextFirstChildKey);
        if ($isTextNode(nextChildNode)) {
          if (subTreeTextFormat === null) {
            subTreeTextFormat = nextChildNode.getFormat();
            subTreeTextStyle = nextChildNode.getStyle();
            subTreeFirstTextKey = nextChildNode.__key;
          }
        }
      } else {
        var prevChildren = $createChildrenArray(prevElement, activePrevNodeMap);
        var nextChildren = $createChildrenArray(nextElement, activeNextNodeMap);
        if (!(prevChildren.length === prevChildrenSize)) {
          formatDevErrorMessage(
            "$reconcileChildren: prevChildren.length !== prevChildrenSize",
          );
        }
        if (!(nextChildren.length === nextChildrenSize)) {
          formatDevErrorMessage(
            "$reconcileChildren: nextChildren.length !== nextChildrenSize",
          );
        }
        if (prevChildrenSize === 0) {
          if (nextChildrenSize !== 0) {
            $createChildren(
              nextChildren,
              nextElement,
              0,
              nextChildrenSize - 1,
              slot,
            );
          }
        } else if (nextChildrenSize === 0) {
          if (prevChildrenSize !== 0) {
            var canUseFastPath =
              slot.after == null &&
              slot.before == null &&
              $readSlots(nextElement).size === 0 &&
              slot.element.__lexicalLineBreak == null;
            $destroyChildren(
              prevChildren,
              0,
              prevChildrenSize - 1,
              canUseFastPath ? null : dom,
            );
            if (canUseFastPath) {
              dom.textContent = "";
            }
          }
        } else {
          $reconcileNodeChildren(
            nextElement,
            prevChildren,
            nextChildren,
            prevChildrenSize,
            nextChildrenSize,
            slot,
          );
        }
      }
      cacheDom.__lexicalTextContent = subTreeTextContent;
      cacheDom.__lexicalFirstTextKey = subTreeFirstTextKey;
      subTreeTextContent = previousSubTreeTextContent + subTreeTextContent;
    }
    function $reconcileNode(key, parentDOM) {
      var prevNode = activePrevNodeMap.get(key);
      var nextNode = activeNextNodeMap.get(key);
      if (prevNode === undefined || nextNode === undefined) {
        {
          formatDevErrorMessage(
            "reconcileNode: prevNode or nextNode does not exist in nodeMap",
          );
        }
      }
      var isDirty =
        treatAllNodesAsDirty ||
        activeDirtyLeaves.has(key) ||
        activeDirtyElements.has(key);
      var dom = getElementByKeyOrThrow(activeEditor$1, key);

      if (prevNode === nextNode && !isDirty) {
        var text;
        if ($isElementNode(prevNode)) {
          var previousSubTreeTextContent = dom.__lexicalTextContent;

          if (!(typeof previousSubTreeTextContent === "string")) {
            formatDevErrorMessage(
              "reconcileNode: missing __lexicalTextContent on non-dirty element of type " +
                prevNode.getType(),
            );
          }
          text = previousSubTreeTextContent;

          $bubbleChildFirstText(dom);
        } else {
          text = prevNode.getTextContent();
        }
        subTreeTextContent += text;
        return dom;
      }

      if (prevNode !== nextNode && isDirty) {
        setMutatedNode(
          mutatedNodes,
          activeEditorNodes,
          activeMutationListeners,
          nextNode,
          "updated",
        );
      }

      if (
        activeEditorDOMRenderConfig.$updateDOM(
          nextNode,
          prevNode,
          dom,
          activeEditor$1,
        )
      ) {
        var replacementDOM = $createNode(key, null);
        if (parentDOM === null) {
          {
            formatDevErrorMessage("reconcileNode: parentDOM is null");
          }
        }
        parentDOM.replaceChild(replacementDOM, dom);
        $destroyNode(key, null);
        return replacementDOM;
      }
      if ($isElementNode(prevNode)) {
        if (!$isElementNode(nextNode)) {
          formatDevErrorMessage(
            "Node with key " +
              key +
              " changed from ElementNode to !ElementNode",
          );
        }
        var nextIndent = nextNode.__indent;
        if (treatAllNodesAsDirty || nextIndent !== prevNode.__indent) {
          setElementIndent(dom, nextIndent);
        }
        var nextFormat = nextNode.__format;
        if (treatAllNodesAsDirty || nextFormat !== prevNode.__format) {
          setElementFormat(dom, nextFormat);
        }

        var slotTextContent =
          isDirty &&
          ($readSlots(nextNode).size > 0 || $readSlots(prevNode).size > 0)
            ? $reconcileSlotChildren(prevNode, nextNode, dom)
            : "";
        if (isDirty) {
          var outerBefore = subTreeTextContent;

          $reconcileChildrenWithDirection(
            prevNode,
            nextNode,
            dom,
            prevNode !== nextNode || activeDirtyElements.has(key),
          );
          if (!nextNode.isInline()) {
            if (!$isRootNode(nextNode)) {
              $reconcileElementTerminatingLineBreak(prevNode, nextNode, dom);
            }

            $reconcileDecoratorBoundaryAnchors(nextNode, dom);
          }

          if (slotTextContent !== "") {
            var childText = dom.__lexicalTextContent || "";
            dom.__lexicalTextContent = slotTextContent + childText;
            subTreeTextContent = outerBefore + slotTextContent + childText;
            dom.__lexicalSlotTextLength = slotTextContent.length;
          } else if (
            $readSlots(nextNode).size > 0 ||
            $readSlots(prevNode).size > 0
          ) {
            dom.__lexicalSlotTextLength = 0;
          }
          if ($hasCustomTextContent(nextNode)) {
            var _text4 = nextNode.getTextContent();
            dom.__lexicalTextContent = _text4;
            subTreeTextContent = outerBefore + _text4;
          }
        } else {
          var _previousSubTreeTextContent = dom.__lexicalTextContent;

          if (!(typeof _previousSubTreeTextContent === "string")) {
            formatDevErrorMessage(
              "reconcileNode: missing __lexicalTextContent on cloned non-dirty element of type " +
                prevNode.getType(),
            );
          }
          subTreeTextContent += _previousSubTreeTextContent;

          $bubbleChildFirstText(dom);
        }
        if (
          treatAllNodesAsDirty ||
          nextNode.__dir !== prevNode.__dir ||
          nextNode.__parent !== prevNode.__parent
        ) {
          $setElementDirection(dom, nextNode);
          if ($isRootNode(nextNode) && !treatAllNodesAsDirty) {
            for (var child of nextNode.getChildren()) {
              if ($isElementNode(child)) {
                var childDom = getElementByKeyOrThrow(
                  activeEditor$1,
                  child.getKey(),
                );
                $setElementDirection(childDom, child);
              }
            }
          }
        }
      } else {
        var _text5 = nextNode.getTextContent();
        if ($isDecoratorNode(nextNode)) {
          var decorator = nextNode.decorate(activeEditor$1, activeEditorConfig);
          if (decorator !== null) {
            reconcileDecorator(key, decorator);
          }

          if (
            isDirty &&
            ($readSlots(nextNode).size > 0 || $readSlots(prevNode).size > 0)
          ) {
            $reconcileSlotChildren(prevNode, nextNode, dom);
          }
        }
        subTreeTextContent += _text5;
      }
      if (!activeEditorStateReadOnly && $isRootNode(nextNode)) {
        var latestRoot = nextNode.getLatest();
        if (latestRoot.__cachedText !== subTreeTextContent) {
          var nextRootNode = latestRoot.getWritable();
          nextRootNode.__cachedText = subTreeTextContent;

          nextNode = nextRootNode;
        }
      }
      activeEditorDOMRenderConfig.$decorateDOM(
        nextNode,
        prevNode,
        dom,
        activeEditor$1,
      );

      $setCachedTextSize(nextNode);
      {
        Object.freeze(nextNode);
      }
      return dom;
    }
    function reconcileDecorator(key, decorator) {
      var pendingDecorators = activeEditor$1._pendingDecorators;
      var currentDecorators = activeEditor$1._decorators;
      if (pendingDecorators === null) {
        if (currentDecorators[key] === decorator) {
          return;
        }
        pendingDecorators = cloneDecorators(activeEditor$1);
      }
      pendingDecorators[key] = decorator;
    }
    function getNextSibling(element) {
      var nextSibling = element.nextSibling;
      if (
        nextSibling !== null &&
        nextSibling === activeEditor$1._blockCursorElement
      ) {
        nextSibling = nextSibling.nextSibling;
      }
      return nextSibling;
    }
    function childrenSet(children, start) {
      var s = new Set();
      for (var i = start; i < children.length; i++) {
        s.add(children[i]);
      }
      return s;
    }
    function $reconcileNodeChildren(
      nextElement,
      prevChildren,
      nextChildren,
      prevChildrenLength,
      nextChildrenLength,
      slot,
    ) {
      var prevEndIndex = prevChildrenLength - 1;
      var nextEndIndex = nextChildrenLength - 1;
      var prevChildrenSet;
      var nextChildrenSet;
      var siblingDOM = slot.getFirstChild();
      var prevIndex = 0;
      var nextIndex = 0;
      while (prevIndex <= prevEndIndex && nextIndex <= nextEndIndex) {
        var prevKey = prevChildren[prevIndex];
        var nextKey = nextChildren[nextIndex];
        var saved = $beginCaptureGuard();
        if (prevKey === nextKey) {
          siblingDOM = getNextSibling($reconcileNode(nextKey, slot.element));
          prevIndex++;
          nextIndex++;
        } else {
          if (nextChildrenSet === undefined) {
            nextChildrenSet = childrenSet(nextChildren, nextIndex);
          }
          if (prevChildrenSet === undefined) {
            prevChildrenSet = childrenSet(prevChildren, prevIndex);
          } else if (!prevChildrenSet.has(prevKey)) {
            prevIndex++;
            $endCaptureGuard(saved);
            continue;
          }
          if (!nextChildrenSet.has(prevKey)) {
            var prevDOM = getPrevElementByKeyOrThrow(prevKey);

            if (prevDOM.parentNode === slot.element) {
              siblingDOM = getNextSibling(prevDOM);
            }
            $destroyNode(prevKey, slot.element);
            prevIndex++;
            prevChildrenSet["delete"](prevKey);
            $endCaptureGuard(saved);
            continue;
          }
          if (!prevChildrenSet.has(nextKey)) {
            var createdDOM = $createNode(
              nextKey,
              slot.withBefore(siblingDOM != null ? siblingDOM : slot.before),
            );

            if (siblingDOM !== null && siblingDOM.parentNode !== slot.element) {
              siblingDOM = getNextSibling(createdDOM);
            }
            nextIndex++;
          } else {
            var childDOM = getElementByKeyOrThrow(activeEditor$1, nextKey);
            if (childDOM !== siblingDOM) {
              slot
                .withBefore(siblingDOM != null ? siblingDOM : slot.before)
                .insertChild(childDOM);
            }
            siblingDOM = getNextSibling($reconcileNode(nextKey, slot.element));
            prevIndex++;
            nextIndex++;
          }
        }
        var node = activeNextNodeMap.get(nextKey);
        if (node !== null && $isTextNode(node)) {
          if (subTreeTextFormat === null) {
            subTreeTextFormat = node.getFormat();
            subTreeTextStyle = node.getStyle();
            subTreeFirstTextKey = node.__key;
          }
        } else if (
          $isElementNode(node) &&
          nextIndex <= nextEndIndex &&
          !node.isInline()
        ) {
          subTreeTextContent += DOUBLE_LINE_BREAK;
        }
        $endCaptureGuard(saved);
      }
      var appendNewChildren = prevIndex > prevEndIndex;
      var removeOldChildren = nextIndex > nextEndIndex;
      if (appendNewChildren && !removeOldChildren) {
        var previousNode = nextChildren[nextEndIndex + 1];
        var insertDOM =
          previousNode === undefined
            ? null
            : activeEditor$1.getElementByKey(previousNode);
        $createChildren(
          nextChildren,
          nextElement,
          nextIndex,
          nextEndIndex,

          slot.withBefore(insertDOM != null ? insertDOM : slot.before),
        );
      } else if (removeOldChildren && !appendNewChildren) {
        $destroyChildren(prevChildren, prevIndex, prevEndIndex, slot.element);
      }
    }
    function $reconcileRoot(
      prevEditorState,
      nextEditorState,
      editor,
      dirtyType,
      dirtyElements,
      dirtyLeaves,
    ) {
      subTreeTextContent = "";
      subTreeTextFormat = null;
      subTreeTextStyle = null;
      subTreeFirstTextKey = null;

      treatAllNodesAsDirty = dirtyType === FULL_RECONCILE;
      activeEditor$1 = editor;
      activeEditorConfig = editor._config;
      activeEditorDOMRenderConfig =
        editor._config.dom || DEFAULT_EDITOR_DOM_CONFIG;
      activeEditorNodes = editor._nodes;
      activeMutationListeners = activeEditor$1._listeners.mutation;
      activeDirtyElements = dirtyElements;
      activeDirtyLeaves = dirtyLeaves;
      activePrevNodeMap = prevEditorState._nodeMap;
      activePrevEditorState = prevEditorState;
      activeNextNodeMap = nextEditorState._nodeMap;
      activeEditorStateReadOnly = nextEditorState._readOnly;
      activePrevKeyToDOMMap = cloneMap(editor._keyToDOMMap);
      activeDirtyChildrenByParent = $buildDirtyChildrenByParent();
      activeMovedSlotContainers = new Map();

      var currentMutatedNodes = new Map();
      mutatedNodes = currentMutatedNodes;
      $reconcileNode("root", null);

      activeEditor$1 = undefined;

      activeEditorNodes = undefined;

      activeDirtyElements = undefined;

      activeDirtyLeaves = undefined;

      activePrevNodeMap = undefined;

      activePrevEditorState = undefined;

      activeNextNodeMap = undefined;

      activeEditorConfig = undefined;

      activePrevKeyToDOMMap = undefined;

      activeDirtyChildrenByParent = undefined;

      activeMovedSlotContainers = undefined;

      mutatedNodes = undefined;
      activeEditorDOMRenderConfig = DEFAULT_EDITOR_DOM_CONFIG;
      return currentMutatedNodes;
    }
    function storeDOMWithKey(key, dom, editor) {
      var keyToDOMMap = editor._keyToDOMMap;
      setNodeKeyOnDOMNode(dom, editor, key);
      keyToDOMMap.set(key, dom);
    }
    function getPrevElementByKeyOrThrow(key) {
      var element = activePrevKeyToDOMMap.get(key);
      if (element === undefined) {
        {
          formatDevErrorMessage(
            "Reconciliation: could not find DOM element for node key " + key,
          );
        }
      }
      return element;
    }

    function $removeNode(nodeToRemove, restoreSelection, preserveEmptyParent) {
      errorOnReadOnly();
      var key = nodeToRemove.__key;
      var parent = nodeToRemove.getParent();
      if (parent === null) {
        if (!($getSlotHostKey(nodeToRemove) === null)) {
          formatDevErrorMessage(
            "$removeNode: node " +
              key +
              " is slotted into host " +
              String($getSlotHostKey(nodeToRemove)) +
              "; use removeSlot on the host instead of remove().",
          );
        }
        return;
      }
      var selection = $maybeMoveChildrenSelectionToParent(nodeToRemove);
      var selectionMoved = false;
      if ($isRangeSelection(selection) && restoreSelection) {
        var anchor = selection.anchor;
        var focus = selection.focus;
        if (anchor.key === key) {
          moveSelectionPointToSibling(
            anchor,
            nodeToRemove,
            parent,
            nodeToRemove.getPreviousSibling(),
            nodeToRemove.getNextSibling(),
          );
          selectionMoved = true;
        }
        if (focus.key === key) {
          moveSelectionPointToSibling(
            focus,
            nodeToRemove,
            parent,
            nodeToRemove.getPreviousSibling(),
            nodeToRemove.getNextSibling(),
          );
          selectionMoved = true;
        }
      } else if (
        $isNodeSelection(selection) &&
        restoreSelection &&
        nodeToRemove.isSelected()
      ) {
        nodeToRemove.selectPrevious();
      }
      $detachNodeWithSelection(
        nodeToRemove.getWritable(),
        restoreSelection && !selectionMoved && $isRangeSelection(selection)
          ? selection
          : null,
      );
      if (
        !preserveEmptyParent &&
        !$isRootOrShadowRoot(parent) &&
        !parent.canBeEmpty() &&
        parent.isEmpty()
      ) {
        $removeNode(parent, restoreSelection);
      }
      if (
        restoreSelection &&
        selection &&
        $isRootNode(parent) &&
        parent.isEmpty()
      ) {
        parent.selectEnd();
      }
    }

    function buildImportMap(importMap) {
      return importMap;
    }
    var EPHEMERAL = Symbol["for"]("ephemeral");

    function $isEphemeral(node) {
      return node[EPHEMERAL] || false;
    }

    function $markEphemeral(node) {
      node[EPHEMERAL] = true;
      return node;
    }

    var NON_ENUMERABLE_PROP_DESC = {
      configurable: true,
      enumerable: false,
      value: undefined,
      writable: true,
    };
    var _LexicalNode5 = (function () {
      function LexicalNode(key) {
        this.__type = this.constructor.getType();
        this.__parent = null;
        this.__prev = null;
        this.__next = null;
        Object.defineProperty(this, "__state", NON_ENUMERABLE_PROP_DESC);

        Object.defineProperty(
          this,
          CACHED_TEXT_SIZE_KEY,
          NON_ENUMERABLE_PROP_DESC,
        );
        $setNodeKey(this, key);
        {
          if (this.__type !== "root") {
            errorOnTypeKlassMismatch(this.__type, this.constructor);
          }
        }
      }
      LexicalNode.getType = function getType() {
        var _getStaticNodeConfig = getStaticNodeConfig(this),
          ownNodeType = _getStaticNodeConfig.ownNodeType;
        if (!(ownNodeType !== undefined)) {
          formatDevErrorMessage(
            "LexicalNode: Node " +
              this.name +
              " does not implement .getType().",
          );
        }
        return ownNodeType;
      };
      LexicalNode.clone = function clone(_data) {
        {
          formatDevErrorMessage(
            "LexicalNode: Node " + this.name + " does not implement .clone().",
          );
        }
      };
      var _proto7 = LexicalNode.prototype;
      _proto7.$config = function $config() {
        return {};
      };
      _proto7.config = function config(type, _config2) {
        var _ref40;
        var parentKlass =
          _config2["extends"] || getSuperclassOf(this.constructor);
        Object.assign(_config2, { extends: parentKlass });
        if (typeof type === "string") {
          Object.assign(_config2, { type: type });
        }
        return ((_ref40 = {}), (_ref40[type] = _config2), _ref40);
      };
      _proto7.afterCloneFrom = function afterCloneFrom(prevNode) {
        if (this.__key === prevNode.__key) {
          this.__parent = prevNode.__parent;
          this.__next = prevNode.__next;
          this.__prev = prevNode.__prev;
          this.__state = prevNode.__state;
        } else if (prevNode.__state) {
          this.__state = prevNode.__state.getWritable(this);
        }
      };
      _proto7.resetOnCopyNodeFrom = function resetOnCopyNodeFrom(originalNode) {
        if (this.__state) {
          this.__state = this.__state.getWritable(this).resetOnCopyNode();
        }
      };
      _proto7.getType = function getType() {
        return this.__type;
      };
      _proto7.isInline = function isInline() {
        {
          formatDevErrorMessage(
            "LexicalNode: Node " +
              this.constructor.name +
              " does not implement .isInline().",
          );
        }
      };
      _proto7.isAttached = function isAttached() {
        var nodeKey = this.__key;
        while (nodeKey !== null) {
          if (nodeKey === "root") {
            return true;
          }
          var node = $getNodeByKey(nodeKey);
          if (node === null) {
            break;
          }

          nodeKey =
            node.__parent !== null ? node.__parent : $getSlotHostKey(node);
        }
        return false;
      };
      _proto7.isSelected = function isSelected(selection) {
        var targetSelection = selection || $getSelection();
        if (targetSelection == null) {
          return false;
        }
        var isSelected = $isKeyInSelectionNodes(targetSelection, this.__key);
        if (!isSelected || $isTextNode(this)) {
          return isSelected;
        }

        var isElementRangeSelection =
          $isRangeSelection(targetSelection) &&
          targetSelection.anchor.type === "element" &&
          targetSelection.focus.type === "element";
        if (isElementRangeSelection) {
          if (targetSelection.isCollapsed()) {
            return false;
          }
          var parentNode = this.getParent();
          if ($isDecoratorNode(this) && this.isInline() && parentNode) {
            var firstPoint = targetSelection.isBackward()
              ? targetSelection.focus
              : targetSelection.anchor;
            if (
              parentNode.is(firstPoint.getNode()) &&
              firstPoint.offset === parentNode.getChildrenSize() &&
              this.is(parentNode.getLastChild())
            ) {
              return false;
            }
          }
        }
        return isSelected;
      };
      _proto7.getKey = function getKey() {
        return this.__key;
      };
      _proto7.getIndexWithinParent = function getIndexWithinParent() {
        var parent = this.getParent();
        if (parent === null) {
          return -1;
        }
        var node = parent.getFirstChild();
        var index = 0;
        while (node !== null) {
          if (this.is(node)) {
            return index;
          }
          index++;
          node = node.getNextSibling();
        }
        return -1;
      };
      _proto7.getParent = function getParent() {
        var parent = this.getLatest().__parent;
        if (parent === null) {
          return null;
        }

        return $getNodeByKey(parent);
      };
      _proto7.getParentOrThrow = function getParentOrThrow() {
        var parent = this.getParent();
        if (parent === null) {
          {
            formatDevErrorMessage(
              "Expected node " + this.__key + " to have a parent.",
            );
          }
        }
        return parent;
      };
      _proto7.getTopLevelElement = function getTopLevelElement() {
        var node = this;
        while (node !== null) {
          var parent = node.getParent();

          if ($isRootOrShadowRoot(parent) || $getSlotHostKey(node) !== null) {
            if (
              !(
                $isElementNode(node) ||
                (node === this && $isDecoratorNode(node))
              )
            ) {
              formatDevErrorMessage(
                "Children of root nodes must be elements or decorators",
              );
            }
            return node;
          }
          node = parent;
        }
        return null;
      };
      _proto7.getTopLevelElementOrThrow = function getTopLevelElementOrThrow() {
        var parent = this.getTopLevelElement();
        if (parent === null) {
          {
            formatDevErrorMessage(
              "Expected node " + this.__key + " to have a top parent element.",
            );
          }
        }
        return parent;
      };
      _proto7.getParents = function getParents() {
        var parents = [];
        var node = this.getParent();
        while (node !== null) {
          parents.push(node);
          node = node.getParent();
        }
        return parents;
      };
      _proto7.getParentKeys = function getParentKeys() {
        var parents = [];
        var node = this.getParent();
        while (node !== null) {
          parents.push(node.__key);
          node = node.getParent();
        }
        return parents;
      };
      _proto7.getPreviousSibling = function getPreviousSibling() {
        var self = this.getLatest();
        var prevKey = self.__prev;
        return prevKey === null ? null : $getNodeByKey(prevKey);
      };
      _proto7.getPreviousSiblings = function getPreviousSiblings() {
        return $collectSiblingNodes(
          this.getPreviousSibling(),
          "previous",
        ).reverse();
      };
      _proto7.getNextSibling = function getNextSibling() {
        var self = this.getLatest();
        var nextKey = self.__next;
        return nextKey === null ? null : $getNodeByKey(nextKey);
      };
      _proto7.getNextSiblings = function getNextSiblings() {
        return $collectSiblingNodes(this.getNextSibling(), "next");
      };
      _proto7.is = function is(object) {
        if (object == null) {
          return false;
        }
        return this.__key === object.__key;
      };
      _proto7.isBefore = function isBefore(targetNode) {
        var compare = $getCommonAncestor(this, targetNode);
        if (compare === null) {
          return false;
        }
        if (compare.type === "descendant") {
          return true;
        }
        if (compare.type === "branch") {
          return $getCommonAncestorResultBranchOrder(compare) === -1;
        }
        if (!(compare.type === "same" || compare.type === "ancestor")) {
          formatDevErrorMessage("LexicalNode.isBefore: exhaustiveness check");
        }
        return false;
      };
      _proto7.isParentOf = function isParentOf(targetNode) {
        return $hasAncestor(targetNode, this);
      };
      _proto7.getNodesBetween = function getNodesBetween(targetNode) {
        var forward = this.isBefore(targetNode);
        var nodes = [];
        var node = this;
        var entering = true;
        var openElements = 0;
        while (node !== null) {
          if (entering || openElements === 0) {
            nodes.push(node);
          }
          if (node.is(targetNode)) {
            break;
          }
          if (!entering && openElements > 0) {
            openElements--;
          }
          var child =
            entering && $isElementNode(node)
              ? forward
                ? node.getFirstChild()
                : node.getLastChild()
              : null;
          if (child !== null) {
            openElements++;
          }
          var adjacent =
            child ||
            (forward ? node.getNextSibling() : node.getPreviousSibling());
          entering = adjacent !== null;
          node = adjacent || node.getParent();
        }
        return forward ? nodes : nodes.reverse();
      };
      _proto7.isDirty = function isDirty() {
        var editor = getActiveEditor();
        var dirtyLeaves = editor._dirtyLeaves;
        return dirtyLeaves !== null && dirtyLeaves.has(this.__key);
      };
      _proto7.getLatest = function getLatest() {
        if ($isEphemeral(this)) {
          return this;
        }

        var latest = $getNodeByKey(this.__key);
        if (latest === null) {
          {
            formatDevErrorMessage(
              "Lexical node does not exist in active editor state (key " +
                this.__key +
                ", type " +
                this.__type +
                "). The reference was probably kept from another read or update, for example in a closure, event handler or component state, and the node has since been removed or is not part of this editor state. Before using a node reference that may be stale, check node.isAttached() or look the node up again with $getNodeByKey(node.getKey()), inside the read or update where it is used.",
            );
          }
        }
        return latest;
      };
      _proto7.getWritable = function getWritable() {
        if ($isEphemeral(this)) {
          return this;
        }
        errorOnReadOnly();

        internalStopExportMemo();
        var editorState = getActiveEditorState();
        var editor = getActiveEditor();
        var key = this.__key;
        var cloneNotNeeded = editor._cloneNotNeeded;

        var writableNode = cloneNotNeeded.get(key);
        var selection = editorState._selection;
        if (selection !== null) {
          selection.setCachedNodes(null);
        }
        if (writableNode !== undefined) {
          internalMarkNodeAsDirty(writableNode);
          return writableNode;
        }
        var nodeMap = editorState._nodeMap;

        var latestNode = nodeMap.get(key);
        if (!(latestNode !== undefined)) {
          formatDevErrorMessage(
            "Lexical node does not exist in active editor state (key " +
              key +
              ", type " +
              this.__type +
              "). The reference was probably kept from another read or update, for example in a closure, event handler or component state, and the node has since been removed or is not part of this editor state. Before using a node reference that may be stale, check node.isAttached() or look the node up again with $getNodeByKey(node.getKey()), inside the read or update where it is used.",
          );
        }
        var mutableNode = $cloneWithProperties(latestNode);
        cloneNotNeeded.set(key, mutableNode);
        nodeMap.set(key, mutableNode);
        internalMarkNodeAsDirty(mutableNode);
        return mutableNode;
      };
      _proto7.getTextContent = function getTextContent() {
        return $getSlotsTextContent(this);
      };
      _proto7.getTextContentSize = function getTextContentSize() {
        return this.getTextContent().length;
      };
      _proto7.createDOM = function createDOM(_config, _editor) {
        {
          formatDevErrorMessage("createDOM: base method not extended");
        }
      };
      _proto7.updateDOM = function updateDOM(_prevNode, _dom, _config) {
        {
          formatDevErrorMessage("updateDOM: base method not extended");
        }
      };
      _proto7.getDOMSlot = function getDOMSlot(element) {
        return new _DOMSlot2(element);
      };
      _proto7.exportDOM = function exportDOM(editor) {
        var element = $getEditorDOMRenderConfig(editor).$createDOM(
          this,
          editor,
        );
        return {
          element: element,
        };
      };
      _proto7.exportJSON = function exportJSON(compact) {
        if (compact === void 0) {
          compact = false;
        }

        var json = $exportNodeJSONOnce(this, compact);

        var state = this.__state ? this.__state.toJSON() : undefined;
        if (state !== undefined) {
          Object.assign(json, state);
        }
        return json;
      };
      LexicalNode.importJSON = function importJSON(_serializedNode) {
        {
          formatDevErrorMessage(
            "LexicalNode: Node " +
              this.name +
              " does not implement .importJSON().",
          );
        }
      };
      _proto7.updateFromJSON = function updateFromJSON(serializedNode) {
        return $applyJSONSetters(
          $updateStateFromJSON(this, serializedNode),
          serializedNode,
        );
      };
      LexicalNode.transform = function transform() {
        return null;
      };
      _proto7.remove = function remove(preserveEmptyParent) {
        $removeNode(this, true, preserveEmptyParent);
      };
      _proto7.replace = function replace(replaceWith, includeChildren) {
        errorOnReadOnly();
        var selection = $getSelection();
        if (selection !== null) {
          selection = selection.clone();
        }
        errorOnInsertTextNodeOnRoot(this, replaceWith);
        var self = this.getLatest();
        var toReplaceKey = this.__key;

        var slotHost = $getSlotHost(self);
        if (slotHost !== null) {
          {
            formatDevErrorMessage(
              "replace: node " +
                toReplaceKey +
                " (type " +
                self.getType() +
                ") is slotted into host " +
                slotHost.getKey() +
                " (type " +
                slotHost.getType() +
                "); a slot value cannot be replaced through the tree API. Use $setSlot on its host to assign a replacement.",
            );
          }
        }
        var key = replaceWith.__key;
        var writableReplaceWith = replaceWith.getWritable();
        var writableParent = this.getParentOrThrow().getWritable();

        $errorOnSlotCycleChild(writableParent, writableReplaceWith);
        var size = writableParent.__size;

        var replaceWithOldParent = writableReplaceWith.getParent();
        $detachNodeWithSelection(
          writableReplaceWith,
          $isRangeSelection(selection) ? selection : null,
        );
        var prevSibling = self.getPreviousSibling();
        var nextSibling = self.getNextSibling();
        $removeNode(self, false, true);
        $insertNodeBetween(
          writableParent,
          writableReplaceWith,
          prevSibling && prevSibling.getWritable(),
          nextSibling && nextSibling.getWritable(),
        );

        writableParent.__size =
          replaceWithOldParent !== null &&
          replaceWithOldParent.is(writableParent)
            ? size - 1
            : size;

        var prevSizeBeforeChildrenTransfer = 0;
        if (includeChildren) {
          if (!($isElementNode(this) && $isElementNode(writableReplaceWith))) {
            formatDevErrorMessage(
              "includeChildren should only be true for ElementNodes",
            );
          }
          prevSizeBeforeChildrenTransfer =
            writableReplaceWith.getChildrenSize();
          writableReplaceWith.splice(
            prevSizeBeforeChildrenTransfer,
            0,
            this.getChildren(),
          );
        }
        if ($isRangeSelection(selection)) {
          $setSelection(selection);

          for (var point of [selection.anchor, selection.focus]) {
            if (point.key === toReplaceKey) {
              if (includeChildren && point.type === "element") {
                point.set(
                  writableReplaceWith.__key,
                  prevSizeBeforeChildrenTransfer + point.offset,
                  "element",
                );
              } else {
                $moveSelectionPointToEnd(point, writableReplaceWith);
              }
            }
          }
        }
        if ($getCompositionKey() === toReplaceKey) {
          $setCompositionKey(key);
        }
        return writableReplaceWith;
      };
      _proto7.insertAfter = function insertAfter(
        nodeToInsert,
        restoreSelection,
      ) {
        if (restoreSelection === void 0) {
          restoreSelection = true;
        }
        return $insertSibling(this, "next", nodeToInsert, restoreSelection);
      };
      _proto7.insertBefore = function insertBefore(
        nodeToInsert,
        restoreSelection,
      ) {
        if (restoreSelection === void 0) {
          restoreSelection = true;
        }
        return $insertSibling(this, "previous", nodeToInsert, restoreSelection);
      };
      _proto7.isParentRequired = function isParentRequired() {
        return false;
      };
      _proto7.createParentElementNode = function createParentElementNode() {
        return $createParagraphNode();
      };
      _proto7.selectStart = function selectStart() {
        return this.selectPrevious();
      };
      _proto7.selectEnd = function selectEnd() {
        return this.selectNext(0, 0);
      };
      _proto7.selectPrevious = function selectPrevious(
        anchorOffset,
        focusOffset,
      ) {
        return $selectAdjacentNode(
          $getSiblingCaret(this, "previous"),
          anchorOffset,
          focusOffset,
        );
      };
      _proto7.selectNext = function selectNext(anchorOffset, focusOffset) {
        return $selectAdjacentNode(
          $getSiblingCaret(this, "next"),
          anchorOffset,
          focusOffset,
        );
      };
      _proto7.markDirty = function markDirty() {
        this.getWritable();
      };
      _proto7.reconcileObservedMutation = function reconcileObservedMutation(
        dom,
        editor,
      ) {
        this.markDirty();
      };
      return LexicalNode;
    })();

    function errorOnTypeKlassMismatch(type, klass) {
      var registeredNode = getRegisteredNode(getActiveEditor(), type);

      if (registeredNode === undefined) {
        {
          formatDevErrorMessage(
            "Create node: Attempted to create node " +
              klass.name +
              " that was not configured to be used on the editor.",
          );
        }
      }
      var editorKlass = registeredNode.klass;
      if (editorKlass !== klass) {
        {
          formatDevErrorMessage(
            "Create node: Type " +
              type +
              " in node " +
              klass.name +
              " does not match registered node " +
              editorKlass.name +
              " with the same type",
          );
        }
      }
    }

    function insertRangeAfter(node, firstToInsert, lastToInsert) {
      var lastToInsert2 = firstToInsert.getParentOrThrow().getLastChild();
      var current = firstToInsert;
      var nodesToInsert = [firstToInsert];
      while (current !== lastToInsert2) {
        if (!current.getNextSibling()) {
          {
            formatDevErrorMessage(
              "insertRangeAfter: lastToInsert must be a later sibling of firstToInsert",
            );
          }
        }
        current = current.getNextSibling();
        nodesToInsert.push(current);
      }
      var currentNode = node;
      for (var nodeToInsert of nodesToInsert) {
        currentNode = currentNode.insertAfter(nodeToInsert);
      }
    }

    function $isLexicalNode(node) {
      return node instanceof _LexicalNode5;
    }

    var HISTORIC_TAG = "historic";

    var HISTORY_PUSH_TAG = "history-push";

    var HISTORY_MERGE_TAG = "history-merge";

    var PASTE_TAG = "paste";

    var CUT_TAG = "cut";

    var COLLABORATION_TAG = "collaboration";

    var SKIP_COLLAB_TAG = "skip-collab";

    var DEFER_COMPOSITION_MERGE_TAG = "defer-composition-merge";

    var SKIP_SCROLL_INTO_VIEW_TAG = "skip-scroll-into-view";

    var SKIP_DOM_SELECTION_TAG = "skip-dom-selection";

    var SKIP_SELECTION_FOCUS_TAG = "skip-selection-focus";

    var FOCUS_TAG = "focus";

    var COMPOSITION_START_TAG = "composition-start";

    var COMPOSITION_END_TAG = "composition-end";

    function $canSimpleTextNodesBeMerged(node1, node2) {
      var node1Mode = node1.__mode;
      var node1Format = node1.__format;
      var node1Style = node1.__style;
      var node2Mode = node2.__mode;
      var node2Format = node2.__format;
      var node2Style = node2.__style;
      var node1State = node1.__state;
      var node2State = node2.__state;
      return (
        (node1Mode === null || node1Mode === node2Mode) &&
        (node1Format === null || node1Format === node2Format) &&
        (node1Style === null || node1Style === node2Style) &&
        (node1.__state === null ||
          node1State === node2State ||
          nodeStatesAreEquivalent(node1State, node2State))
      );
    }
    function $mergeTextNodes(node1, node2) {
      var writableNode1 = node1.mergeWithSibling(node2);
      var normalizedNodes = getActiveEditor()._normalizedNodes;
      normalizedNodes.add(node1.__key);
      normalizedNodes.add(node2.__key);
      return writableNode1;
    }
    function $normalizeTextNode(textNode) {
      var node = textNode;
      if ($isEmptyCompositionTarget(node)) {
        return;
      }
      if (node.__text === "" && node.isSimpleText() && !node.isUnmergeable()) {
        node.remove();
        return;
      }

      var editor = getActiveEditor();
      var compositionKey = editor._compositionKey;
      var holdComposition =
        compositionKey !== null &&
        (editor._compositionMergeHeld === compositionKey ||
          editor._updateTags.has(DEFER_COMPOSITION_MERGE_TAG));
      var $holdsMerge = function $holdsMerge(node1, node2) {
        if (
          holdComposition &&
          (node1.__key === compositionKey || node2.__key === compositionKey) &&
          $canSimpleTextNodesBeMerged(node1, node2)
        ) {
          editor._compositionMergeHeld = compositionKey;
          return true;
        }
        return false;
      };

      var previousNode;
      while (
        (previousNode = node.getPreviousSibling()) !== null &&
        $isTextNode(previousNode) &&
        previousNode.isSimpleText() &&
        !previousNode.isUnmergeable()
      ) {
        if ($isEmptyCompositionTarget(previousNode)) {
          break;
        }
        if (previousNode.__text === "") {
          previousNode.remove();
        } else if ($holdsMerge(previousNode, node)) {
          break;
        } else if ($canSimpleTextNodesBeMerged(previousNode, node)) {
          node = $mergeTextNodes(previousNode, node);
          break;
        } else {
          break;
        }
      }

      var nextNode;
      while (
        (nextNode = node.getNextSibling()) !== null &&
        $isTextNode(nextNode) &&
        nextNode.isSimpleText() &&
        !nextNode.isUnmergeable()
      ) {
        if ($isEmptyCompositionTarget(nextNode)) {
          break;
        }
        if (nextNode.__text === "") {
          nextNode.remove();
        } else if ($holdsMerge(node, nextNode)) {
          break;
        } else if ($canSimpleTextNodesBeMerged(node, nextNode)) {
          node = $mergeTextNodes(node, nextNode);
          break;
        } else {
          break;
        }
      }
    }

    function $normalizeSelection(selection) {
      $normalizePoint(selection.anchor);
      $normalizePoint(selection.focus);
      return selection;
    }
    function $normalizePoint(point) {
      while (point.type === "element") {
        var node = point.getNode();
        var offset = point.offset;
        var nextNode = void 0;
        var nextOffsetAtEnd = void 0;
        if (offset === node.getChildrenSize()) {
          nextNode = node.getChildAtIndex(offset - 1);
          nextOffsetAtEnd = true;
        } else {
          nextNode = node.getChildAtIndex(offset);
          nextOffsetAtEnd = false;
        }
        if ($isTextNode(nextNode)) {
          point.set(
            nextNode.__key,
            nextOffsetAtEnd ? nextNode.getTextContentSize() : 0,
            "text",
            true,
          );
          break;
        } else if (!$isElementNode(nextNode)) {
          break;
        }
        point.set(
          nextNode.__key,
          nextOffsetAtEnd ? nextNode.getChildrenSize() : 0,
          "element",
          true,
        );
      }
    }

    var structureCache = new WeakMap();

    function probeOwnIsInline(klass, until) {
      for (
        var k = klass;
        k !== null && k !== until;
        k = Object.getPrototypeOf(k)
      ) {
        var proto = k.prototype;
        if (
          proto !== undefined &&
          Object.prototype.hasOwnProperty.call(proto, "isInline") &&
          typeof proto.isInline === "function" &&
          !isSynthesizedIsInline(proto.isInline)
        ) {
          try {
            var value = klass.prototype.isInline.call(
              Object.create(klass.prototype),
            );
            return typeof value === "boolean" ? value : null;
          } catch (_e) {
            return null;
          }
        }
      }
      return undefined;
    }

    function invalidMergeBy(klass, config, derived) {
      var fields = getComposedSchemaFields(klass);
      for (var entry of config.by) {
        if (typeof entry === "string") {
          if (!(entry in fields)) {
            return {
              entry: entry,
              reason: "unknown",
            };
          }
          if (derived.has(entry)) {
            return {
              entry: entry,
              reason: "derived",
            };
          }
        } else if (entry.derived) {
          return {
            entry: String(entry.key),
            reason: "derived-state",
          };
        }
      }
      return null;
    }

    function declaredChildren(klass) {
      for (var _ref42 of iterStaticNodeConfigChain(klass)) {
        var ownNodeConfig = _ref42.ownNodeConfig;
        if (ownNodeConfig && ownNodeConfig.children !== undefined) {
          return ownNodeConfig.children;
        }
      }
      return undefined;
    }

    function mergingChildNotInline(klass, children) {
      if (!Array.isArray(children) || children.includes("inline")) {
        return null;
      }
      for (var entry of children) {
        if (entry === "inline") {
          continue;
        }
        var item = declaredChildren(entry);
        var ok =
          item === "inline" ||
          (Array.isArray(item) &&
            item.includes("inline") &&
            item.every(function (e) {
              return (
                e === "inline" || e === klass || klass.prototype instanceof e
              );
            }));
        if (!ok) {
          return entry;
        }
      }
      return null;
    }

    function derivedNamesOf(klass) {
      var derived = new Set();
      var fields = getComposedSchemaFields(klass);
      for (var name of Object.keys(fields)) {
        if (fields[name].derived === true) {
          derived.add(name);
        }
      }
      for (var _ref44 of iterStaticNodeConfigChain(klass)) {
        var ownNodeConfig = _ref44.ownNodeConfig;
        var states = ownNodeConfig && ownNodeConfig.stateConfigs;
        if (states) {
          for (var entry of states) {
            var config =
              entry instanceof StateConfig ? entry : entry.stateConfig;
            if (config.derived) {
              derived.add(config.key);
            }
          }
        }
      }
      return derived;
    }
    function cachedNodeStructure(klass) {
      var result = structureCache.get(klass);
      if (result === undefined) {
        var out = {};
        var by = {};
        var mergeSeen = false;
        for (var _ref46 of iterStaticNodeConfigChain(klass)) {
          var k = _ref46.klass;
          var ownNodeConfig = _ref46.ownNodeConfig;
          if (!ownNodeConfig) {
            continue;
          }
          if (by.inline === undefined && ownNodeConfig.inline !== undefined) {
            out.inline = ownNodeConfig.inline;
            by.inline = k;
          }
          if (
            by.children === undefined &&
            ownNodeConfig.children !== undefined
          ) {
            out.children = ownNodeConfig.children;
            by.children = k;
          }
          if (!mergeSeen && ownNodeConfig.mergeAdjacent !== undefined) {
            mergeSeen = true;
            if (ownNodeConfig.mergeAdjacent !== false) {
              out.mergeAdjacent = ownNodeConfig.mergeAdjacent;
              by.mergeAdjacent = k;
            }
          }
        }
        var derivedNames = derivedNamesOf(klass);

        if (
          by.inline !== undefined &&
          by.inline !== klass &&
          probeOwnIsInline(klass, by.inline) !== undefined &&
          probeOwnIsInline(klass, by.inline) !== out.inline
        ) {
          delete out.inline;
          delete by.inline;
        }
        if (
          by.mergeAdjacent !== undefined &&
          by.mergeAdjacent !== klass &&
          (invalidMergeBy(klass, out.mergeAdjacent, derivedNames) !== null ||
            mergingChildNotInline(klass, out.children) !== null)
        ) {
          delete out.mergeAdjacent;
          delete by.mergeAdjacent;
        }
        result = Object.freeze(
          babelHelpers["extends"]({}, out, {
            declaredBy: Object.freeze(by),
            derived: derivedNames,
            derivedNames: derivedNames,
          }),
        );
        structureCache.set(klass, result);
      }
      return result;
    }

    function getDeclaredNodeStructure(klass) {
      var _cachedNodeStructure = cachedNodeStructure(klass),
        derivedNames = _cachedNodeStructure.derivedNames,
        rest = babelHelpers.objectWithoutPropertiesLoose(
          _cachedNodeStructure,
          _excluded,
        );
      return Object.freeze(
        babelHelpers["extends"]({}, rest, {
          derived: new Set(derivedNames),
        }),
      );
    }

    function isOverflowClass(klass) {
      var result = overflowCache.get(klass);
      if (result === undefined) {
        result = false;
        for (var _ref48 of iterStaticNodeConfigChain(klass)) {
          var ownNodeConfig = _ref48.ownNodeConfig;
          var ownNodeType = _ref48.ownNodeType;
          if (
            ownNodeConfig !== undefined &&
            ownNodeType === "overflow" &&
            ownNodeConfig["extends"] === _ElementNode4
          ) {
            result = true;
            break;
          }
        }
        overflowCache.set(klass, result);
      }
      return result;
    }
    var overflowCache = new WeakMap();
    function isOverflowNode(node) {
      return isOverflowClass(node.constructor);
    }
    function isInlineChild(node) {
      if ($isTextNode(node) || $isLineBreakNode(node) || isOverflowNode(node)) {
        return true;
      }
      try {
        return node.isInline();
      } catch (_e) {
        return true;
      }
    }

    function INTERNAL_isInlineContent(node) {
      return isInlineChild(node);
    }

    function isInlineLeaf(node) {
      return (
        $isTextNode(node) ||
        $isLineBreakNode(node) ||
        ($isDecoratorNode(node) && isInlineChild(node))
      );
    }
    function allows(children, child) {
      if (isOverflowNode(child)) {
        return true;
      }
      if (children === "inline") {
        return isInlineChild(child);
      }
      if (children === "block") {
        return !isInlineChild(child);
      }
      if (isInlineChild(child)) {
        return children.includes("inline");
      }
      for (var entry of children) {
        if (entry !== "inline" && child instanceof entry) {
          return true;
        }
      }
      return false;
    }

    function effectiveChildren(node) {
      return $isRootOrShadowRoot(node)
        ? "block"
        : cachedNodeStructure(node.constructor).children;
    }

    function isJoinableParagraph(holderChildren, node) {
      return (
        $isParagraphNode(node) &&
        !node.isShadowRoot() &&
        node.getChildren().every(function (c) {
          return allows(holderChildren, c);
        })
      );
    }

    function descend(node, last) {
      var keys = [];
      for (
        var n = node;
        n !== null;
        n = $isElementNode(n)
          ? last
            ? n.getLastChild()
            : n.getFirstChild()
          : null
      ) {
        keys.push(n.getKey());
      }
      return keys;
    }

    function $saveAnchor(point) {
      if (point.type === "text") {
        return {
          offset: point.offset,
          text: point.key,
        };
      }
      var node = point.getNode();
      if (!$isElementNode(node)) {
        return null;
      }

      var offset = Math.min(point.offset, node.getChildrenSize());
      var prevNode = offset > 0 ? node.getChildAtIndex(offset - 1) : null;
      var nextNode = node.getChildAtIndex(offset);
      if (prevNode !== null && isInlineLeaf(prevNode)) {
        return {
          after: true,
          keys: [prevNode.getKey()],
        };
      }
      if (nextNode !== null && isInlineLeaf(nextNode)) {
        return {
          after: false,
          keys: [nextNode.getKey()],
        };
      }
      var prev = prevNode;
      var next = nextNode;
      var rule = effectiveChildren(node);
      if (
        rule === "inline" ||
        (Array.isArray(rule) && rule.includes("inline"))
      ) {
        while (prev !== null && isPassedOver(prev)) {
          prev = prev.getPreviousSibling();
        }
        while (next !== null && isPassedOver(next)) {
          next = next.getNextSibling();
        }
        if (prev === null && next === null) {
          prev = prevNode;
          next = nextNode;
        }
      }
      if (prev !== null && isInlineLeaf(prev)) {
        return {
          after: true,
          keys: [prev.getKey()],
        };
      }
      if (next !== null && isInlineLeaf(next)) {
        return {
          after: false,
          keys: [next.getKey()],
        };
      }
      if (next !== null) {
        return {
          after: false,
          keys: descend(next, false),
        };
      }
      if (prev !== null) {
        return {
          after: true,
          keys: descend(prev, true),
        };
      }
      return {
        inside: node.getKey(),
      };
    }

    function isPassedOver(node) {
      if (
        !$isElementNode(node) ||
        $isParagraphNode(node) ||
        isInlineChild(node)
      ) {
        return false;
      }
      var _holdsLeaf = function holdsLeaf(n) {
        return n.getChildren().some(function (c) {
          return !$isElementNode(c) || _holdsLeaf(c);
        });
      };
      return !_holdsLeaf(node);
    }
    var _Normalization = (function () {
      function Normalization() {
        this.path = (function () {
          return new Set();
        })();
        this.pathByParent = (function () {
          return new Map();
        })();
        this.touched = (function () {
          return new Set();
        })();
        this.substitutes = (function () {
          return new Map();
        })();
        this.written = (function () {
          return new Set();
        })();
        this.changed = false;
        this.full = false;
        this.explicit = false;
        this.wrapsAll = (function () {
          return new Set();
        })();
        this.childrenCache = (function () {
          return new Map();
        })();
      }
      var _proto8 = Normalization.prototype;
      _proto8.addPath = function addPath(node) {
        var key = node.getKey();
        this.path.add(key);
        var parent = node.getLatest().__parent;
        if (parent !== null) {
          var keys = this.pathByParent.get(parent);
          if (keys === undefined) {
            keys = new Set();
            this.pathByParent.set(parent, keys);
          }
          keys.add(key);
        }
      };
      _proto8.$children = function $children(parent) {
        if (this.full) {
          return parent.getChildren();
        }
        var parentKey = parent.getKey();
        var keys = this.pathByParent.get(parentKey);
        if (keys === undefined) {
          return [];
        }
        var cached = this.childrenCache.get(parentKey);
        if (cached !== undefined && cached.size === keys.size) {
          return cached.nodes;
        }
        var nodes = [];
        for (var key of keys) {
          var node = $getNodeByKey(key);
          if (node !== null && node.getLatest().__parent === parentKey) {
            nodes.push(node);
          }
        }
        this.childrenCache.set(parentKey, { nodes: nodes, size: keys.size });
        return nodes;
      };
      _proto8.addPathChain = function addPathChain(node) {
        for (var n = node; n !== null; n = n.getParent()) {
          var parent = n.getLatest().__parent;
          var keys =
            parent === null ? undefined : this.pathByParent.get(parent);
          if (keys !== undefined && keys.has(n.getKey())) {
            return;
          }
          this.addPath(n);
        }
      };
      _proto8.repath = function repath() {
        for (var _ref50 of Array.from(this.pathByParent)) {
          var parentKey = _ref50[0];
          var keys = _ref50[1];
          var parent = $getNodeByKey(parentKey);
          if (parent !== null && parent.isAttached()) {
            continue;
          }
          this.pathByParent["delete"](parentKey);
          for (var key of keys) {
            var node = $getNodeByKey(key);
            if (node !== null && node.isAttached()) {
              this.addPathChain(node);
            }
          }
        }
      };
      _proto8.movePath = function movePath(from, to) {
        var keys = this.pathByParent.get(from);
        if (keys !== undefined) {
          this.pathByParent["delete"](from);
          for (var key of keys) {
            var node = $getNodeByKey(key);
            if (node !== null) {
              this.addPath(node);
            }
          }
        }
        this.addPath(to);
      };
      _proto8.$resolve = function $resolve(anchor, depth) {
        if (depth === void 0) {
          depth = 0;
        }
        if ("text" in anchor) {
          var node = $getNodeByKey(anchor.text);
          return node !== null && node.isAttached()
            ? [anchor.text, anchor.offset, "text"]
            : null;
        }
        if ("inside" in anchor) {
          var _node7 = $getNodeByKey(anchor.inside);
          if (_node7 !== null && _node7.isAttached()) {
            return [anchor.inside, 0, "element"];
          }
          var substitute = this.substitutes.get(anchor.inside);
          return substitute !== undefined && depth < 16
            ? this.$resolve(substitute, depth + 1)
            : null;
        }

        var keys = anchor.keys,
          after = anchor.after;
        for (var i = keys.length - 1; i >= 0; i--) {
          var _node8 = $getNodeByKey(keys[i]);
          if (
            _node8 === null ||
            !_node8.isAttached() ||
            _node8.getParent() === null
          ) {
            var _substitute = this.substitutes.get(keys[i]);
            if (_substitute !== undefined && depth < 16) {
              return this.$resolve(_substitute, depth + 1);
            }
            continue;
          }

          var at = _node8;
          for (var level = 0; level < i; level++) {
            var parent = at.getParent();
            if (
              parent === null ||
              $isRootOrShadowRoot(parent) ||
              (after ? at.getNextSibling() : at.getPreviousSibling()) !== null
            ) {
              break;
            }
            at = parent;
          }
          if ($isTextNode(at)) {
            return [at.getKey(), after ? at.getTextContentSize() : 0, "text"];
          }
          return [
            at.getParentOrThrow().getKey(),
            at.getIndexWithinParent() + (after ? 1 : 0),
            "element",
          ];
        }
        return null;
      };
      return Normalization;
    })();

    function $append(parent, nodes) {
      if (nodes.length > 0) {
        _ElementNode4.prototype.splice.call(
          parent,
          parent.getChildrenSize(),
          0,
          nodes,
        );
      }
    }
    function $detach(node) {
      $removeNode(node, false, true);
    }

    function $canMergeAdjacent(a, b) {
      if (
        a.constructor !== b.constructor ||
        !$isElementNode(a) ||
        !$isElementNode(b)
      ) {
        return false;
      }
      var klass = a.constructor;
      var declared = cachedNodeStructure(klass);
      var config = declared.mergeAdjacent;
      if (config === undefined || declared.declaredBy.mergeAdjacent !== klass) {
        return false;
      }
      var ja;
      var jb;
      for (var entry of config.by) {
        if (typeof entry === "string") {
          ja = ja || a.exportJSON();
          jb = jb || b.exportJSON();
          var va = ja[entry];
          var vb = jb[entry];
          if (va !== vb && JSON.stringify(va) !== JSON.stringify(vb)) {
            return false;
          }
        } else if (!entry.isEqual($getState(a, entry), $getState(b, entry))) {
          return false;
        }
      }
      return true;
    }

    function $mergeInto(a, b, ctx) {
      var aLast = a.getLastChild();
      var bFirst = b.getFirstChild();
      ctx.substitutes.set(
        b.getKey(),
        aLast !== null
          ? {
              after: true,
              keys: descend(aLast, true),
            }
          : {
              inside: a.getKey(),
            },
      );
      $append(a, b.getChildren());
      $detach(b);
      ctx.movePath(b.getKey(), a);
      ctx.changed = true;
      ctx.written.add(a.getKey());
      if (aLast === null || bFirst === null) {
        return;
      }
      if ($isElementNode(aLast) && $canMergeAdjacent(aLast, bFirst)) {
        $mergeInto(aLast, bFirst, ctx);
        return;
      }

      var hook = a.INTERNAL_$afterStructureMerge;
      if (typeof hook === "function") {
        hook.call(a, aLast, bFirst);
        if (!ctx.full) {
          ctx.repath();
        }
      }
    }

    function $mergeRun(node, ctx) {
      var first = node;
      for (
        var prev = first.getPreviousSibling();
        prev !== null && $canMergeAdjacent(prev, first);
        prev = first.getPreviousSibling()
      ) {
        first = prev;
      }
      for (
        var next = first.getNextSibling();
        next !== null && $canMergeAdjacent(first, next);
        next = first.getNextSibling()
      ) {
        $mergeInto(first, next, ctx);
      }
      return first;
    }

    function $mergeChildren(parent, ctx, all) {
      if (all === void 0) {
        all = false;
      }
      if (all || ctx.full) {
        for (var c = parent.getFirstChild(); c !== null; ) {
          c = $mergeRun(c, ctx).getNextSibling();
        }
        return;
      }
      for (var child of ctx.$children(parent)) {
        var klass = child.constructor;
        if (
          cachedNodeStructure(klass).declaredBy.mergeAdjacent === klass &&
          child.getLatest().__parent === parent.getKey()
        ) {
          $mergeRun(child, ctx);
        }
      }
    }

    function $rebuild(holder, pieces, ctx) {
      ctx.changed = true;
      for (var child of holder.getChildren()) {
        $detach(child);
      }
      var placed = [];
      var holders = [];
      var preceding = [];
      var holderPlaced = false;
      for (var piece of pieces) {
        if ("lifted" in piece) {
          placed.push(piece.lifted);
          continue;
        }
        if (!piece.hadChildren) {
          continue;
        }
        var target = void 0;
        if (!holderPlaced) {
          holderPlaced = true;
          target = holder;
        } else {
          target = $copyNode(holder);
          var hook = target.INTERNAL_$afterStructureSplit;
          if (typeof hook === "function") {
            hook.call(target, holder, preceding);
          }
        }
        $append(target, piece.content);
        piece.holder = target;
        for (var node of piece.content) {
          preceding.push(node);
        }
        placed.push(target);
        holders.push(target);
      }
      var parent = holder.getParentOrThrow();
      ctx.written.add(parent.getKey());
      var at = placed.indexOf(holder);
      var anchor = holder;
      for (var i = at - 1; i >= 0; i--) {
        $insertSibling(anchor, "previous", placed[i], false);
        anchor = placed[i];
      }
      anchor = holder;
      for (var _i7 = at + 1; _i7 < placed.length; _i7++) {
        $insertSibling(anchor, "next", placed[_i7], false);
        anchor = placed[_i7];
      }
      for (var _node9 of placed) {
        ctx.addPath(_node9);
        ctx.touched.add(_node9.getKey());
      }
      if (at === -1) {
        if (placed.length > 0) {
          ctx.substitutes.set(holder.getKey(), {
            after: false,
            keys: descend(placed[0], false),
          });
        }
        $detach(holder);
      }
      return holders;
    }

    function liftsFromStructure(holder) {
      var hook = holder.INTERNAL_$liftsFromStructure;
      return typeof hook === "function" ? hook : null;
    }

    function inlineRuleKinds(holder, rule, children, explicit) {
      var inlineHolder = holder.isInline();
      var lifts = liftsFromStructure(holder);
      return children.map(function (c) {
        return allows(rule, c)
          ? lifts !== null && lifts.call(holder, c, explicit)
            ? "lift"
            : "keep"
          : !inlineHolder && isJoinableParagraph(rule, c)
            ? "join"
            : isInlineChild(c)
              ? "keep"
              : "lift";
      });
    }

    function classRuleKinds(rule, children) {
      var wrapper = rule[0];
      var wrapperChildren =
        wrapper === undefined ? undefined : declaredChildren(wrapper);
      return children.map(function (c) {
        return allows(rule, c)
          ? "keep"
          : wrapper !== undefined &&
              (wrapperChildren === undefined || allows(wrapperChildren, c))
            ? "wrap"
            : wrapper !== undefined &&
                wrapperChildren !== undefined &&
                isJoinableParagraph(wrapperChildren, c)
              ? "flatten"
              : isInlineChild(c)
                ? "keep"
                : "lift";
      });
    }

    function $wrapLiftedContent(block, holder, ctx) {
      var copies = [];
      var run = [];
      var flush = function flush() {
        if (run.length > 0) {
          var copy = $copyNode(holder);
          $insertSibling(run[0], "previous", copy, false);
          $append(copy, run);
          copies.push(copy);
          run = [];
        }
      };
      for (var child of block.getChildren()) {
        if (isInlineChild(child) && !isOverflowNode(child)) {
          run.push(child);
          continue;
        }
        flush();
        if ($isElementNode(child)) {
          $wrapLiftedContent(child, holder, ctx);
        }
      }
      flush();
      if (copies.length === 0) {
        return;
      }
      ctx.changed = true;
      ctx.written.add(block.getKey());
      var rule = effectiveChildren(block);
      if (
        rule !== undefined &&
        copies.some(function (copy) {
          return !allows(rule, copy);
        })
      ) {
        $applyRules(block, rule, true, ctx);
      }
    }

    function $applyInlineRule(holder, rule, ctx) {
      var inlineHolder = holder.isInline();
      var children = holder.getChildren();
      var kinds = inlineRuleKinds(holder, rule, children, ctx.explicit);
      if (
        kinds.every(function (k) {
          return k === "keep";
        })
      ) {
        return [holder];
      }
      var pieces = [];
      var emptyLines = [];
      var segment = {
        content: [],
        hadChildren: false,
        holder: null,
      };
      var last = "none";
      for (var i = 0; i < children.length; i++) {
        var child = children[i];
        var kind = kinds[i];
        if (kind === "lift") {
          if (inlineHolder && $isElementNode(child)) {
            $wrapLiftedContent(child, holder, ctx);
          }
          pieces.push(segment, {
            lifted: child,
          });
          segment = {
            content: [],
            hadChildren: false,
            holder: null,
          };
          last = "none";
          continue;
        }
        segment.hadChildren = true;
        if (kind === "join") {
          if (last === "inline" || last === "line") {
            segment.content.push($createLineBreakNode());
          }
          var content = child.getChildren();
          if (content.length === 0) {
            emptyLines.push({
              at: segment.content.length,
              paragraph: child,
              segment: segment,
            });
          }
          for (var node of content) {
            segment.content.push(node);
          }
          last = "line";
          continue;
        }
        var unit = isInlineChild(child) ? "inline" : "block";
        if (unit === "inline" && last === "line") {
          segment.content.push($createLineBreakNode());
        }
        segment.content.push(child);
        last = unit;
      }
      pieces.push(segment);
      var holders = $rebuild(holder, pieces, ctx);
      for (var _ref52 of emptyLines) {
        var paragraph = _ref52.paragraph;
        var s = _ref52.segment;
        var at = _ref52.at;

        var before = at > 0 ? s.content[at - 1] : undefined;
        var after = s.content[at];
        ctx.substitutes.set(
          paragraph.getKey(),
          before !== undefined
            ? {
                after: true,
                keys: descend(before, true),
              }
            : after !== undefined
              ? {
                  after: false,
                  keys: descend(after, false),
                }
              : {
                  inside: (s.holder || holder).getKey(),
                },
        );
      }
      return holders;
    }

    function $applyClassRule(holder, rule, ctx) {
      var wrapper = rule[0];
      var children = holder.getChildren();
      var kinds = classRuleKinds(rule, children);
      if (
        kinds.every(function (k) {
          return k === "keep";
        })
      ) {
        return [holder];
      }
      var pieces = [];
      var segment = {
        content: [],
        hadChildren: false,
        holder: null,
      };
      for (var i = 0; i < children.length; i++) {
        var child = children[i];
        var kind = kinds[i];
        if (kind === "lift") {
          pieces.push(segment, {
            lifted: child,
          });
          segment = {
            content: [],
            hadChildren: false,
            holder: null,
          };
          continue;
        }
        segment.hadChildren = true;
        if (kind === "keep") {
          segment.content.push(child);
        } else if (kind === "flatten") {
          var w = $create(wrapper);
          $append(w, child.getChildren());
          ctx.substitutes.set(child.getKey(), {
            inside: w.getKey(),
          });
          segment.content.push(w);
        } else {
          var run = [child];
          while (
            isInlineChild(child) &&
            i + 1 < children.length &&
            kinds[i + 1] === "wrap" &&
            isInlineChild(children[i + 1])
          ) {
            run.push(children[++i]);
          }
          var _w = $create(wrapper);
          $append(_w, run);
          segment.content.push(_w);
        }
      }
      pieces.push(segment);
      return $rebuild(holder, pieces, ctx);
    }

    function $wrapInlineRun(child, ctx) {
      var blocked = function blocked(n) {
        return n !== null && !allows("block", n);
      };
      if (!blocked(child)) {
        return;
      }
      var first = child;
      for (
        var p = first.getPreviousSibling();
        blocked(p);
        p = first.getPreviousSibling()
      ) {
        first = p;
      }
      var run = [first];
      for (var n = first.getNextSibling(); blocked(n); n = n.getNextSibling()) {
        run.push(n);
      }
      var w = first.createParentElementNode();
      $insertSibling(first, "previous", w, false);
      $append(w, run);
      ctx.changed = true;
      ctx.written.add(w.getKey());
      ctx.addPath(w);
      ctx.touched.add(w.getKey());
    }

    var ruleInputs = new WeakMap();

    function hasInstanceRuleInputs(klass) {
      var result = instanceRuleInputsCache.get(klass);
      if (result === undefined) {
        var proto = klass.prototype;
        result =
          proto.isShadowRoot !== _ElementNode4.prototype.isShadowRoot ||
          (proto.isInline !== _ElementNode4.prototype.isInline &&
            !isSynthesizedIsInline(proto.isInline));
        instanceRuleInputsCache.set(klass, result);
      }
      return result;
    }
    var instanceRuleInputsCache = new WeakMap();

    function $checksAllChildren(holder, ctx) {
      if (liftsFromStructure(holder) !== null) {
        return true;
      }
      if ($isRootNode(holder) || !hasInstanceRuleInputs(holder.constructor)) {
        return ctx.full;
      }
      var latest = holder.getLatest();
      var inputs =
        ($isRootOrShadowRoot(holder) ? 1 : 0) + (isInlineChild(holder) ? 2 : 0);
      var before = ruleInputs.get(latest);
      if (before === undefined) {
        var committed = $getEditor()
          .getEditorState()
          ._nodeMap.get(holder.getKey());
        before =
          committed === undefined ? undefined : ruleInputs.get(committed);
      }
      ruleInputs.set(latest, inputs);
      return ctx.full || before !== inputs;
    }

    function $applyRules(holder, rule, checksAll, ctx) {
      if (rule === "block" && checksAll && !$holdsInline(holder)) {
        return null;
      }
      var holderKey = holder.getKey();
      var children = checksAll
        ? holder.getChildren()
        : ctx.$children(holder).filter(function (c) {
            return c.getLatest().__parent === holderKey;
          });
      if (rule === "block") {
        for (var c of children) {
          if (c.getLatest().__parent === holderKey) {
            $wrapInlineRun(c, ctx);
          }
        }
        return null;
      }
      if (rule === "inline" || rule.includes("inline")) {
        return inlineRuleKinds(holder, rule, children, ctx.explicit).every(
          function (k) {
            return k === "keep";
          },
        )
          ? null
          : $applyInlineRule(holder, rule, ctx);
      }
      return classRuleKinds(rule, children).every(function (k) {
        return k === "keep";
      })
        ? null
        : $applyClassRule(holder, rule, ctx);
    }

    function $normalizeElement(node, ctx) {
      var rule = effectiveChildren(node);

      var checksAll =
        rule !== undefined &&
        ($checksAllChildren(node, ctx) ||
          (rule === "block" && ctx.wrapsAll.has(node.getKey())));
      if (!ctx.full && !ctx.pathByParent.has(node.getKey())) {
        if (
          node.isEmpty() &&
          !$isRootOrShadowRoot(node) &&
          isRemovedWhenEmpty(node)
        ) {
          $removeEmpty(node, ctx);
          return true;
        }
        if (!checksAll) {
          return false;
        }
      }
      $mergeChildren(node, ctx);
      var removedChild = false;
      for (var c of ctx.$children(node)) {
        if (
          $isElementNode(c) &&
          c.getLatest().__parent === node.getKey() &&
          $normalizeElement(c, ctx)
        ) {
          removedChild = true;
        }
      }
      if (
        node.isEmpty() &&
        !$isRootOrShadowRoot(node) &&
        (isRemovedWhenEmpty(node) || (removedChild && !node.canBeEmpty()))
      ) {
        $removeEmpty(node, ctx);
        return true;
      }
      var holders =
        rule === undefined ? null : $applyRules(node, rule, checksAll, ctx);
      if (holders === null) {
        $mergeChildren(node, ctx);
      } else {
        for (var holder of holders) {
          $mergeChildren(holder, ctx, true);
        }
      }
      return false;
    }

    function isRemovedWhenEmpty(node) {
      return (
        isOverflowNode(node) || (isInlineChild(node) && !node.canBeEmpty())
      );
    }

    function $removeEmpty(node, ctx) {
      var prev = node.getPreviousSibling();
      var next = node.getNextSibling();
      var parent = node.getParentOrThrow();
      ctx.substitutes.set(
        node.getKey(),
        prev !== null
          ? {
              after: true,
              keys: descend(prev, true),
            }
          : next !== null
            ? {
                after: false,
                keys: descend(next, false),
              }
            : {
                inside: parent.getKey(),
              },
      );
      $detach(node);

      for (var sibling of [prev, next]) {
        if (sibling !== null) {
          ctx.addPath(sibling);
          ctx.touched.add(sibling.getKey());
        }
      }
      ctx.changed = true;
      ctx.written.add(parent.getKey());
    }

    function isStructurallyStatic(klass) {
      var result = structurallyStaticCache.get(klass);
      if (result === undefined) {
        result =
          !hasInstanceRuleInputs(klass) &&
          cachedNodeStructure(klass).declaredBy.mergeAdjacent !== klass;
        structurallyStaticCache.set(klass, result);
      }
      return result;
    }
    var structurallyStaticCache = new WeakMap();

    function isStructurallyUnchanged(node, committed) {
      if (committed === undefined || !$isElementNode(node)) {
        return false;
      }
      var klass = node.constructor;
      if (committed.constructor !== klass || !isStructurallyStatic(klass)) {
        return false;
      }
      var n = node;
      var c = committed;
      return (
        c.__parent === n.__parent &&
        c.__prev === n.__prev &&
        c.__next === n.__next &&
        c.__first === n.__first &&
        c.__last === n.__last &&
        c.__size === n.__size
      );
    }

    function $normalizeDirty(dirty, full, committedNormalized) {
      var root = $getRoot();
      if (dirty.length === 0 && !full && !$holdsInline(root)) {
        return;
      }
      var ctx = new _Normalization();
      ctx.full = full;
      var rootKey = root.getKey();

      ctx.wrapsAll.add(rootKey);
      ctx.path.add(rootKey);
      var committed = committedNormalized
        ? $getEditor().getEditorState()._nodeMap
        : null;
      var chain = [];

      for (var key of full ? [] : dirty) {
        chain.length = 0;
        var attached = false;
        var node = $getNodeByKey(key);
        if ($isElementNode(node) && node.isShadowRoot()) {
          ctx.wrapsAll.add(key);
        }
        if (
          committed !== null &&
          node !== null &&
          isStructurallyUnchanged(node, committed.get(key))
        ) {
          continue;
        }
        for (var n = node; n !== null; n = n.getParent()) {
          if (ctx.path.has(n.getKey())) {
            attached = true;
            break;
          }
          chain.push(n);
        }
        if (attached) {
          for (var _n of chain) {
            ctx.addPath(_n);
          }
        }
      }
      dirty.length = 0;
      if (ctx.path.size > 1 || full || $holdsInline(root)) {
        $normalize(ctx, function () {
          $normalizeElement(root, ctx);
        });
      }
    }

    function isBlockElement(node) {
      if (!$isElementNode(node)) {
        return false;
      }
      try {
        return !node.isInline();
      } catch (_e) {
        return false;
      }
    }

    function $holdsInline(node) {
      for (var c = node.getFirstChild(); c !== null; c = c.getNextSibling()) {
        if (!isBlockElement(c) && !allows("block", c)) {
          return true;
        }
      }
      return false;
    }

    function $normalize(ctx, repair) {
      var selection = $getSelection();
      var saved = $isRangeSelection(selection)
        ? [selection.anchor, selection.focus].map(function (point) {
            return {
              anchor: $saveAnchor(point),
              point: point,
            };
          })
        : [];
      repair(ctx);
      for (var key of ctx.written) {
        var node = $getNodeByKey(key);
        if (node !== null && node.isAttached()) {
          for (var n = node; n !== null && !$isRootNode(n); n = n.getParent()) {
            n.markDirty();
          }
        }
      }
      if (ctx.changed) {
        for (var _ref54 of saved) {
          var point = _ref54.point;
          var anchor = _ref54.anchor;
          var at = anchor && ctx.$resolve(anchor);
          if (at) {
            point.set(at[0], at[1], at[2]);
          }
        }
      }
    }

    function INTERNAL_$normalizeNodeStructure(node) {
      if (!$isElementNode(node) || !node.isAttached()) {
        return;
      }
      var ctx = new _Normalization();
      ctx.full = true;
      ctx.explicit = true;
      var parent = node.getParent();
      $normalize(ctx, function () {
        if (parent === null || $isRootOrShadowRoot(node)) {
          $normalizeElement(node, ctx);
          return;
        }
        var parentKey = parent.getKey();
        ctx.touched.add(node.getKey());
        $normalizeElement(node, ctx);
        for (var key of Array.from(ctx.touched)) {
          var piece = $getNodeByKey(key);
          if (piece !== null && piece.getLatest().__parent === parentKey) {
            $mergeRun(piece, ctx);
          }
        }
      });
    }
    var structureRegistrations;

    function INTERNAL_registerNodeStructure(editor) {
      var registry =
        structureRegistrations || (structureRegistrations = new WeakMap());
      var registration = registry.get(editor);
      if (registration === undefined) {
        var dirty = [];
        var collected = new Set();
        var collect = function collect(node) {
          var key = node.__key;
          dirty.push(key);
          collected.add(key);
        };

        var unnormalized = new WeakSet([editor.getEditorState()]);

        var full = true;
        var $normalizeTransform = function $normalizeTransform() {
          var all = full;
          full = false;
          $normalizeDirty(
            dirty,
            all,
            !unnormalized.has($getEditor().getEditorState()),
          );
        };
        var disposeListener = editor.registerUpdateListener(function (_ref55) {
          var editorState = _ref55.editorState,
            dirtyElements = _ref55.dirtyElements,
            dirtyLeaves = _ref55.dirtyLeaves;
          var nodeMap = editorState._nodeMap;
          var skipped = function skipped(key) {
            return !collected.has(key) && nodeMap.has(key);
          };
          var complete = true;
          for (var _ref57 of dirtyElements) {
            var key = _ref57[0];
            var intentional = _ref57[1];
            if (intentional && key !== "root" && skipped(key)) {
              complete = false;
              break;
            }
          }
          if (complete) {
            for (var _key2 of dirtyLeaves) {
              if (skipped(_key2)) {
                complete = false;
                break;
              }
            }
          }
          collected.clear();
          if (!complete) {
            unnormalized.add(editorState);
          }
        });
        var added = [];
        var types = [];
        for (var _ref59 of editor._nodes) {
          var type = _ref59[0];
          var _ref58$ = _ref59[1];
          var klass = _ref58$.klass;
          var transforms = _ref58$.transforms;
          var fn = type === "root" ? $normalizeTransform : collect;
          transforms.add(fn);
          added.push([transforms, fn]);
          if (
            klass.prototype instanceof _ElementNode4 ||
            klass.prototype instanceof _DecoratorNode
          ) {
            types.push(type);
          }
        }
        registration = {
          dispose: function dispose() {
            disposeListener();
            for (var _ref61 of added) {
              var _transforms = _ref61[0];
              var _fn = _ref61[1];
              _transforms["delete"](_fn);
            }
          },
          refs: 0,
        };
        registry.set(editor, registration);
        markNodesWithTypesAsDirty(editor, types);
      }
      registration.refs++;
      var disposed = false;
      var current = registration;
      return function () {
        if (!disposed) {
          disposed = true;
          if (--current.refs === 0) {
            current.dispose();
            registry["delete"](editor);
          }
        }
      };
    }

    function INTERNAL_isNodeStructureEnforced(editor) {
      return (
        structureRegistrations !== undefined &&
        structureRegistrations.has(editor)
      );
    }

    function $isStructureEnforcedOnActiveEditor() {
      var editor = internalGetActiveEditor();
      return editor !== null && INTERNAL_isNodeStructureEnforced(editor);
    }

    function $isBlockContainer(node) {
      if (!$isElementNode(node)) {
        return false;
      }
      return (
        $isRootOrShadowRoot(node) ||
        (cachedNodeStructure(node.constructor).children === "block" &&
          !node.isInline() &&
          $isStructureEnforcedOnActiveEditor())
      );
    }

    function validateNodeStructure(klass) {
      var declared = cachedNodeStructure(klass);
      var name = klass.name || "node class";
      if (
        declared.mergeAdjacent !== undefined &&
        declared.declaredBy.mergeAdjacent === klass
      ) {
        var invalid = invalidMergeBy(
          klass,
          declared.mergeAdjacent,
          declared.derivedNames,
        );
        if (invalid !== null) {
          if (!(invalid.reason !== "unknown")) {
            formatDevErrorMessage(
              name +
                ": mergeAdjacent.by names " +
                invalid.entry +
                ", which is not a schema field of the class",
            );
          }
          if (!(invalid.reason !== "derived")) {
            formatDevErrorMessage(
              name +
                ": mergeAdjacent.by names " +
                invalid.entry +
                ", which is derived",
            );
          }
          {
            formatDevErrorMessage(
              name +
                ": mergeAdjacent.by names the derived NodeState " +
                invalid.entry,
            );
          }
        }
        var item = mergingChildNotInline(klass, declared.children);
        if (!(item === null)) {
          formatDevErrorMessage(
            name +
              ": a merging class that lists child classes must list classes that hold inline content (" +
              (item === null ? "" : item.name) +
              " does not)",
          );
        }
      }
      if (
        declared.inline !== undefined &&
        declared.declaredBy.inline === klass
      ) {
        var value = probeOwnIsInline(klass, Object.getPrototypeOf(klass));
        if (
          !(value === undefined || value === null || value === declared.inline)
        ) {
          formatDevErrorMessage(
            name +
              ": $config inline is " +
              String(declared.inline) +
              " but isInline() returns " +
              String(value),
          );
        }
      }
    }

    var JSON_NUMBER = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
    function num(v, d) {
      if (typeof v === "number") {
        return Number.isFinite(v) ? v : d;
      }
      if (typeof v !== "string" || !JSON_NUMBER.test(v)) {
        return d;
      }
      var n = Number(v);
      return Number.isFinite(n) ? n : d;
    }
    function numC(v, d, min, max, integer) {
      var n = num(v, d);
      return n >= min && n <= max && (false || Number.isInteger(n)) ? n : d;
    }

    function afterCloneElementNode(node, prevNode) {
      node.__dir = prevNode.__dir;
      node.__format = prevNode.__format;
      node.__indent = prevNode.__indent;
      node.__textFormat = prevNode.__textFormat;
      node.__textStyle = prevNode.__textStyle;
    }

    var GENERATED_ELEMENT = function GENERATED_ELEMENT(fields) {
      var ELEMENT_FORMAT_GETTER = getterTableOf(fields, "format");
      var ELEMENT_FORMAT_SETTER = setterTableOf(fields, "format");
      var ELEMENT_FORMAT_SETTER_DEFAULT = setterDefaultOf(fields, "format");

      function exportElementNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          direction: node.__dir,
          format: ELEMENT_FORMAT_GETTER[node.__format],
          indent: node.__indent,
          textFormat:
            textFormat !== 0 && shouldSerializeTextStyles
              ? textFormat
              : undefined,
          textStyle:
            textStyle !== "" && shouldSerializeTextStyles
              ? textStyle
              : undefined,
          type: node.__type,
          version: 1,
        };
      }

      function exportCompactElementNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = ELEMENT_FORMAT_GETTER[node.__format];
        if (format !== undefined && format !== "") {
          json.format = format;
        }
        var indent = node.__indent;
        if (indent !== undefined && indent !== 0) {
          json.indent = indent;
        }
        if (
          textFormat !== undefined &&
          textFormat !== 0 &&
          shouldSerializeTextStyles
        ) {
          json.textFormat = textFormat;
        }
        if (
          textStyle !== undefined &&
          textStyle !== "" &&
          shouldSerializeTextStyles
        ) {
          json.textStyle = textStyle;
        }
        return json;
      }

      function updateElementNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in ELEMENT_FORMAT_SETTER
            ? ELEMENT_FORMAT_SETTER[format]
            : ELEMENT_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        return node;
      }
      return {
        exportJSON: exportElementNode,
        exportCompactJSON: exportCompactElementNode,
        updateFromJSON: updateElementNode,
      };
    };

    function afterCloneTextNode(node, prevNode) {
      node.__detail = prevNode.__detail;
      node.__format = prevNode.__format;
      node.__mode = prevNode.__mode;
      node.__style = prevNode.__style;
      node.__text = prevNode.__text;
    }

    var GENERATED_TEXT = function GENERATED_TEXT(fields) {
      var TEXT_MODE_GETTER = getterTableOf(fields, "mode");
      var TEXT_DETAIL_ALIAS = aliasTableOf(fields, "detail", 0);
      var TEXT_FORMAT_ALIAS = aliasTableOf(fields, "format", 0);
      var TEXT_MODE_SETTER = setterTableOf(fields, "mode");
      var TEXT_MODE_SETTER_DEFAULT = setterDefaultOf(fields, "mode");

      function exportTextNode(node) {
        return {
          detail: node.__detail,
          format: node.__format,
          mode: TEXT_MODE_GETTER[node.__mode],
          style: node.__style,
          text: node.__text,
          type: node.__type,
          version: 1,
        };
      }

      function exportCompactTextNode(node) {
        var json = {
          type: node.__type,
        };
        var detail = node.__detail;
        if (detail !== undefined && detail !== 0) {
          json.detail = detail;
        }
        var format = node.__format;
        if (format !== undefined && format !== 0) {
          json.format = format;
        }
        var mode = TEXT_MODE_GETTER[node.__mode];
        if (mode !== undefined && mode !== "normal") {
          json.mode = mode;
        }
        var style = node.__style;
        if (style !== undefined && style !== "") {
          json.style = style;
        }
        var text = node.__text;
        if (text !== undefined && text !== "") {
          json.text = text;
        }
        return json;
      }

      function updateTextNode(node, json) {
        var detail = json.detail;
        node.__detail =
          typeof detail === "string" && detail in TEXT_DETAIL_ALIAS
            ? TEXT_DETAIL_ALIAS[detail]
            : num(detail, 0);
        var format = json.format;
        node.__format =
          typeof format === "string" && format in TEXT_FORMAT_ALIAS
            ? TEXT_FORMAT_ALIAS[format]
            : num(format, 0);
        var mode = json.mode;
        node.__mode =
          typeof mode === "string" && mode in TEXT_MODE_SETTER
            ? TEXT_MODE_SETTER[mode]
            : TEXT_MODE_SETTER_DEFAULT;
        var style = json.style;
        node.__style = typeof style === "string" ? style : "";
        var text = json.text;
        node.__text = typeof text === "string" ? text : "";
        return node;
      }
      return {
        exportJSON: exportTextNode,
        exportCompactJSON: exportCompactTextNode,
        updateFromJSON: updateTextNode,
        afterCloneFrom: afterCloneTextNode,
      };
    };

    var GENERATED_PARAGRAPH = function GENERATED_PARAGRAPH(fields) {
      var PARAGRAPH_FORMAT_GETTER = getterTableOf(fields, "format");
      var PARAGRAPH_FORMAT_SETTER = setterTableOf(fields, "format");
      var PARAGRAPH_FORMAT_SETTER_DEFAULT = setterDefaultOf(fields, "format");

      function exportParagraphNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          direction: node.__dir,
          format: PARAGRAPH_FORMAT_GETTER[node.__format],
          indent: node.__indent,
          textFormat:
            textFormat !== 0 && shouldSerializeTextStyles
              ? textFormat
              : undefined,
          textStyle:
            textStyle !== "" && shouldSerializeTextStyles
              ? textStyle
              : undefined,
          type: node.__type,
          version: 1,
        };
      }

      function exportCompactParagraphNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = PARAGRAPH_FORMAT_GETTER[node.__format];
        if (format !== undefined && format !== "") {
          json.format = format;
        }
        var indent = node.__indent;
        if (indent !== undefined && indent !== 0) {
          json.indent = indent;
        }
        if (
          textFormat !== undefined &&
          textFormat !== 0 &&
          shouldSerializeTextStyles
        ) {
          json.textFormat = textFormat;
        }
        if (
          textStyle !== undefined &&
          textStyle !== "" &&
          shouldSerializeTextStyles
        ) {
          json.textStyle = textStyle;
        }
        return json;
      }

      function updateParagraphNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in PARAGRAPH_FORMAT_SETTER
            ? PARAGRAPH_FORMAT_SETTER[format]
            : PARAGRAPH_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        return node;
      }
      return {
        exportJSON: exportParagraphNode,
        exportCompactJSON: exportCompactParagraphNode,
        updateFromJSON: updateParagraphNode,
      };
    };

    var GENERATED_LINEBREAK = function GENERATED_LINEBREAK() {
      function exportLineBreakNode(node) {
        return {
          type: node.__type,
          version: 1,
        };
      }

      function exportCompactLineBreakNode(node) {
        return {
          type: node.__type,
        };
      }
      return {
        exportJSON: exportLineBreakNode,
        exportCompactJSON: exportCompactLineBreakNode,
      };
    };

    var GENERATED_TAB = function GENERATED_TAB(fields) {
      var TAB_MODE_GETTER = getterTableOf(fields, "mode");
      var TAB_FORMAT_ALIAS = aliasTableOf(fields, "format", 0);

      function exportTabNode(node) {
        return {
          detail: node.__detail,
          mode: TAB_MODE_GETTER[node.__mode],
          text: node.__text,
          format: node.__format,
          style: node.__style,
          type: node.__type,
          version: 1,
        };
      }

      function exportCompactTabNode(node) {
        var json = {
          type: node.__type,
        };
        var format = node.__format;
        if (format !== undefined && format !== 0) {
          json.format = format;
        }
        var style = node.__style;
        if (style !== undefined && style !== "") {
          json.style = style;
        }
        return json;
      }

      function updateTabNode(node, json) {
        var format = json.format;
        node.__format =
          typeof format === "string" && format in TAB_FORMAT_ALIAS
            ? TAB_FORMAT_ALIAS[format]
            : num(format, 0);
        var style = json.style;
        node.__style = typeof style === "string" ? style : "";
        return node;
      }
      return {
        exportJSON: exportTabNode,
        exportCompactJSON: exportCompactTabNode,
        updateFromJSON: updateTabNode,
      };
    };

    function formatGetterTable() {
      return babelHelpers["extends"]({}, ELEMENT_FORMAT_TO_TYPE, {
        0: "",
      });
    }

    function formatSetterTable() {
      return babelHelpers["extends"]({}, ELEMENT_TYPE_TO_FORMAT, {
        "": 0,
      });
    }
    var FORMAT_GETTER_TABLE = formatGetterTable();
    var FORMAT_SETTER_TABLE = formatSetterTable();

    var elementNodeSchema = nodeSchema()({
      direction: withField(enumValue([null, "ltr", "rtl"]), {
        field: "__dir",
      }),

      format: withField(
        enumValue(["", "left", "start", "center", "right", "end", "justify"]),
        {
          field: "__format",
          getter: "getFormatType",
          getterTable: FORMAT_GETTER_TABLE,
          setter: "setFormat",
          setterTable: FORMAT_SETTER_TABLE,
        },
      ),

      indent: withField(
        numberValue(0, {
          integer: true,
          min: 0,
        }),
        {
          field: "__indent",
        },
      ),

      textFormat: withAccessors(numberValue(), {
        getter: {
          field: "__textFormat",
          method: "getSerializedTextFormat",
          when: "shouldSerializeTextStyles",
        },
        setter: {
          field: "__textFormat",
        },
      }),
      textStyle: withAccessors(stringValue(), {
        getter: {
          field: "__textStyle",
          method: "getSerializedTextStyle",
          when: "shouldSerializeTextStyles",
        },
        setter: {
          field: "__textStyle",
        },
      }),
    });

    function $normalizeShadowRootChildren(node) {
      if (
        $isRootOrShadowRoot(node) &&
        !INTERNAL_isNodeStructureEnforced(getActiveEditor())
      ) {
        var children = node.getChildren();
        if (
          !children.some(function (child) {
            return child.isInline();
          })
        ) {
          return;
        }

        var selection = $getSelection();
        var elementPoints = $isRangeSelection(selection)
          ? [selection.anchor, selection.focus].filter(function (point) {
              return point.type === "element" && point.key === node.__key;
            })
          : [];
        var pointChildren = elementPoints.map(function (point) {
          return point.offset < children.length
            ? [children[point.offset], 0]
            : [children[children.length - 1], 1];
        });
        var block = null;
        for (var child of children) {
          if (!child.isInline()) {
            block = null;
            continue;
          }
          if (block === null) {
            block = child.createParentElementNode();
            child.insertBefore(block);
          }
          block.append(child);
        }
        elementPoints.forEach(function (point, i) {
          var _pointChildren$i = pointChildren[i],
            child = _pointChildren$i[0],
            after = _pointChildren$i[1];
          point.set(
            child.getParentOrThrow().getKey(),
            child.getIndexWithinParent() + after,
            "element",
          );
        });
      }
    }
    var _ElementNode4 = (function (_LexicalNode) {
      function ElementNode(key) {
        var _this;
        _this = _LexicalNode.call(this, key) || this;
        _this.__first = null;
        _this.__last = null;
        _this.__size = 0;
        _this.__format = 0;
        _this.__style = "";
        _this.__indent = 0;
        _this.__dir = null;
        _this.__textFormat = 0;
        _this.__textStyle = "";
        _this.__slotHost = null;
        _this.__slots = null;
        return _this;
      }
      babelHelpers.inheritsLoose(ElementNode, _LexicalNode);
      var _proto9 = ElementNode.prototype;
      _proto9.$config = function $config() {
        return this.config(Symbol["for"]("ElementNode"), {
          $transform: $normalizeShadowRootChildren,
          extends: _LexicalNode5,
          generated: GENERATED_ELEMENT,
          json: elementNodeSchema,
        });
      };
      _proto9.afterCloneFrom = function afterCloneFrom(prevNode) {
        _LexicalNode.prototype.afterCloneFrom.call(this, prevNode);
        if (this.__key === prevNode.__key) {
          this.__first = prevNode.__first;
          this.__last = prevNode.__last;
          this.__size = prevNode.__size;
          this.__slotHost = prevNode.__slotHost;
          if (!(this.__slotHost === null || this.__parent === null)) {
            formatDevErrorMessage(
              "ElementNode: node " +
                this.__key +
                " is both slotted into host " +
                String(this.__slotHost) +
                " and a child of parent " +
                String(this.__parent) +
                "; __slotHost and __parent are mutually exclusive",
            );
          }

          this.__slots = prevNode.__slots;
        }

        this.__style = prevNode.__style;

        afterCloneElementNode(this, prevNode);
      };
      _proto9.getFormat = function getFormat() {
        var self = this.getLatest();
        return self.__format;
      };
      _proto9.getFormatType = function getFormatType() {
        var format = this.getFormat();
        return ELEMENT_FORMAT_TO_TYPE[format] || "";
      };
      _proto9.getStyle = function getStyle() {
        var self = this.getLatest();
        return self.__style;
      };
      _proto9.getIndent = function getIndent() {
        var self = this.getLatest();
        return self.__indent;
      };
      _proto9.getChildren = function getChildren() {
        return $collectSiblingNodes(this.getFirstChild(), "next");
      };
      _proto9.getChildrenKeys = function getChildrenKeys() {
        var children = [];
        var child = this.getFirstChild();
        while (child !== null) {
          children.push(child.__key);
          child = child.getNextSibling();
        }
        return children;
      };
      _proto9.getChildrenSize = function getChildrenSize() {
        var self = this.getLatest();
        return self.__size;
      };
      _proto9.isEmpty = function isEmpty() {
        return this.getChildrenSize() === 0 && $getSlotNames(this).length === 0;
      };
      _proto9.isDirty = function isDirty() {
        var editor = getActiveEditor();
        var dirtyElements = editor._dirtyElements;
        return dirtyElements !== null && dirtyElements.has(this.__key);
      };
      _proto9.isLastChild = function isLastChild() {
        var self = this.getLatest();
        var parentLastChild = this.getParentOrThrow().getLastChild();
        return parentLastChild !== null && parentLastChild.is(self);
      };
      _proto9.getAllTextNodes = function getAllTextNodes() {
        var textNodes = [];

        for (var name of $getSlotNames(this)) {
          var slot = $getSlot(this, name);
          if ($isElementNode(slot)) {
            for (var textNode of slot.getAllTextNodes()) {
              textNodes.push(textNode);
            }
          }
        }
        var child = this.getFirstChild();
        while (child !== null) {
          if ($isTextNode(child)) {
            textNodes.push(child);
          }
          if ($isElementNode(child)) {
            for (var _textNode of child.getAllTextNodes()) {
              textNodes.push(_textNode);
            }
          }
          child = child.getNextSibling();
        }
        return textNodes;
      };
      _proto9.getFirstDescendant = function getFirstDescendant() {
        var node = this.getFirstChild();
        while ($isElementNode(node)) {
          var child = node.getFirstChild();
          if (child === null) {
            break;
          }
          node = child;
        }
        return node;
      };
      _proto9.getLastDescendant = function getLastDescendant() {
        var node = this.getLastChild();
        while ($isElementNode(node)) {
          var child = node.getLastChild();
          if (child === null) {
            break;
          }
          node = child;
        }
        return node;
      };
      _proto9.getDescendantByIndex = function getDescendantByIndex(index) {
        var atEnd = index >= this.getChildrenSize();
        var child = atEnd ? this.getLastChild() : this.getChildAtIndex(index);
        return (
          ($isElementNode(child) &&
            (atEnd ? child.getLastDescendant() : child.getFirstDescendant())) ||
          child
        );
      };
      _proto9.getFirstChild = function getFirstChild() {
        var self = this.getLatest();
        var firstKey = self.__first;
        return firstKey === null ? null : $getNodeByKey(firstKey);
      };
      _proto9.getFirstChildOrThrow = function getFirstChildOrThrow() {
        var firstChild = this.getFirstChild();
        if (firstChild === null) {
          {
            formatDevErrorMessage(
              "Expected node " + this.__key + " to have a first child.",
            );
          }
        }
        return firstChild;
      };
      _proto9.getLastChild = function getLastChild() {
        var self = this.getLatest();
        var lastKey = self.__last;
        return lastKey === null ? null : $getNodeByKey(lastKey);
      };
      _proto9.getLastChildOrThrow = function getLastChildOrThrow() {
        var lastChild = this.getLastChild();
        if (lastChild === null) {
          {
            formatDevErrorMessage(
              "Expected node " + this.__key + " to have a last child.",
            );
          }
        }
        return lastChild;
      };
      _proto9.getChildAtIndex = function getChildAtIndex(index) {
        var size = this.getChildrenSize();
        var node;
        var i;
        if (index < size / 2) {
          node = this.getFirstChild();
          i = 0;
          while (node !== null && i <= index) {
            if (i === index) {
              return node;
            }
            node = node.getNextSibling();
            i++;
          }
          return null;
        }
        node = this.getLastChild();
        i = size - 1;
        while (node !== null && i >= index) {
          if (i === index) {
            return node;
          }
          node = node.getPreviousSibling();
          i--;
        }
        return null;
      };
      _proto9.getTextContent = function getTextContent() {
        var textContent = $getSlotsTextContent(this);
        var children = this.getChildren();
        var childrenLength = children.length;
        for (var i = 0; i < childrenLength; i++) {
          var child = children[i];
          textContent += child.getTextContent();
          if (
            $isElementNode(child) &&
            i !== childrenLength - 1 &&
            !child.isInline()
          ) {
            textContent += DOUBLE_LINE_BREAK;
          }
        }
        return textContent;
      };
      _proto9.getTextContentSize = function getTextContentSize() {
        var textContentSize = $getSlotsTextContentSize(this);
        var children = this.getChildren();
        var childrenLength = children.length;
        for (var i = 0; i < childrenLength; i++) {
          var child = children[i];
          textContentSize += child.getTextContentSize();
          if (
            $isElementNode(child) &&
            i !== childrenLength - 1 &&
            !child.isInline()
          ) {
            textContentSize += DOUBLE_LINE_BREAK.length;
          }
        }
        return textContentSize;
      };
      _proto9.getDirection = function getDirection() {
        var self = this.getLatest();
        return self.__dir;
      };
      _proto9.getTextFormat = function getTextFormat() {
        var self = this.getLatest();
        return self.__textFormat;
      };
      _proto9.hasFormat = function hasFormat(type) {
        if (type !== "") {
          var formatFlag = ELEMENT_TYPE_TO_FORMAT[type];
          return (this.getFormat() & formatFlag) !== 0;
        }
        return false;
      };
      _proto9.hasTextFormat = function hasTextFormat(type) {
        var formatFlag = TEXT_TYPE_TO_FORMAT[type];
        return (this.getTextFormat() & formatFlag) !== 0;
      };
      _proto9.getFormatFlags = function getFormatFlags(type, alignWithFormat) {
        var self = this.getLatest();
        var format = self.__textFormat;
        return toggleTextFormatType(format, type, alignWithFormat);
      };
      _proto9.getTextStyle = function getTextStyle() {
        var self = this.getLatest();
        return self.__textStyle;
      };
      _proto9.select = function select(_anchorOffset, _focusOffset) {
        errorOnReadOnly();
        var selection = $getSelection();
        var anchorOffset = _anchorOffset;
        var focusOffset = _focusOffset;
        var childrenCount = this.getChildrenSize();
        if (!this.canBeEmpty()) {
          if (_anchorOffset === 0 && _focusOffset === 0) {
            var firstChild = this.getFirstChild();
            if ($isTextNode(firstChild) || $isElementNode(firstChild)) {
              return firstChild.select(0, 0);
            }
          } else if (
            (_anchorOffset === undefined || _anchorOffset === childrenCount) &&
            (_focusOffset === undefined || _focusOffset === childrenCount)
          ) {
            var lastChild = this.getLastChild();
            if ($isTextNode(lastChild) || $isElementNode(lastChild)) {
              return lastChild.select();
            }
          }
        }
        if (anchorOffset === undefined) {
          anchorOffset = childrenCount;
        }
        if (focusOffset === undefined) {
          focusOffset = childrenCount;
        }
        var key = this.__key;
        if (!$isRangeSelection(selection)) {
          return $internalMakeRangeSelection(
            key,
            anchorOffset,
            key,
            focusOffset,
            "element",
            "element",
          );
        } else {
          selection.anchor.set(key, anchorOffset, "element");
          selection.focus.set(key, focusOffset, "element");
          selection.dirty = true;
        }
        return selection;
      };
      _proto9.selectStart = function selectStart() {
        var firstNode = this.getFirstDescendant();
        return firstNode ? firstNode.selectStart() : this.select();
      };
      _proto9.selectEnd = function selectEnd() {
        var lastNode = this.getLastDescendant();
        return lastNode ? lastNode.selectEnd() : this.select();
      };
      _proto9.clear = function clear() {
        var writableSelf = this.getWritable();
        var children = this.getChildren();
        children.forEach(function (child) {
          return child.remove();
        });
        return writableSelf;
      };
      _proto9.append = function append() {
        for (
          var _len = arguments.length,
            nodesToAppend = new Array(_len),
            _key3 = 0;
          _key3 < _len;
          _key3++
        ) {
          nodesToAppend[_key3] = arguments[_key3];
        }
        return this.splice(this.getChildrenSize(), 0, nodesToAppend);
      };
      _proto9.setDirection = function setDirection(direction) {
        var self = this.getWritable();
        self.__dir = direction;
        return self;
      };
      _proto9.setFormat = function setFormat(type) {
        var self = this.getWritable();
        self.__format = type !== "" ? ELEMENT_TYPE_TO_FORMAT[type] || 0 : 0;
        return self;
      };
      _proto9.setStyle = function setStyle(style) {
        var self = this.getWritable();
        self.__style = style || "";
        return self;
      };
      _proto9.setTextFormat = function setTextFormat(type) {
        var self = this.getWritable();
        self.__textFormat = type;
        return self;
      };
      _proto9.setTextStyle = function setTextStyle(style) {
        var self = this.getWritable();
        self.__textStyle = style;
        return self;
      };
      _proto9.setIndent = function setIndent(indentLevel) {
        var self = this.getWritable();
        self.__indent = indentLevel;
        return self;
      };
      _proto9.splice = function splice(start, deleteCount, nodesToInsert) {
        if (!!$isEphemeral(this)) {
          formatDevErrorMessage(
            "ElementNode.splice: Ephemeral nodes can not mutate their children (key " +
              this.__key +
              " type " +
              this.__type +
              ")",
          );
        }
        var oldSize = this.getChildrenSize();
        var writableSelf = this.getWritable();
        if (!(start + deleteCount <= oldSize)) {
          formatDevErrorMessage(
            "ElementNode.splice: start + deleteCount > oldSize (" +
              String(start) +
              " + " +
              String(deleteCount) +
              " > " +
              String(oldSize) +
              ")",
          );
        }

        for (var nodeToInsert of nodesToInsert) {
          $errorOnSlotCycleChild(writableSelf, nodeToInsert);
        }
        var writableSelfKey = writableSelf.__key;
        var nodesToInsertKeys = [];
        var nodesToRemoveKeys = [];
        var nodeAfterRange = this.getChildAtIndex(start + deleteCount);
        var nodeBeforeRange = null;
        var newSize = oldSize - deleteCount + nodesToInsert.length;
        if (start !== 0) {
          if (start === oldSize) {
            nodeBeforeRange = this.getLastChild();
          } else {
            var node = this.getChildAtIndex(start);
            if (node !== null) {
              nodeBeforeRange = node.getPreviousSibling();
            }
          }
        }
        if (deleteCount > 0) {
          nodesToRemoveKeys = $detachSiblingRange(
            writableSelf,
            nodeBeforeRange === null
              ? this.getFirstChild()
              : nodeBeforeRange.getNextSibling(),
            deleteCount,
            nodeBeforeRange,
          );
        }

        var writablePrevNode =
          nodesToInsert.length > 0 && nodeBeforeRange !== null
            ? nodeBeforeRange.getWritable()
            : null;
        for (var _nodeToInsert of nodesToInsert) {
          if (writablePrevNode !== null && _nodeToInsert.is(writablePrevNode)) {
            nodeBeforeRange = writablePrevNode.getPreviousSibling();
            writablePrevNode = nodeBeforeRange && nodeBeforeRange.getWritable();
          }
          if (nodeAfterRange !== null && _nodeToInsert.is(nodeAfterRange)) {
            nodeAfterRange = nodeAfterRange.getNextSibling();
          }
          var writableNodeToInsert = _nodeToInsert.getWritable();
          if (writableNodeToInsert.__parent === writableSelfKey) {
            newSize--;
          }
          $detachNode(writableNodeToInsert);
          var nodeKeyToInsert = _nodeToInsert.__key;

          $insertNodeBetween(
            writableSelf,
            writableNodeToInsert,
            writablePrevNode,
            nodeAfterRange && nodeAfterRange.getWritable(),
          );
          if (_nodeToInsert.__key === writableSelfKey) {
            {
              formatDevErrorMessage("append: attempting to append self");
            }
          }
          nodesToInsertKeys.push(nodeKeyToInsert);
          writablePrevNode = writableNodeToInsert;
        }
        writableSelf.__size = newSize;

        if (nodesToRemoveKeys.length) {
          var selection = $getSelection();
          if ($isRangeSelection(selection)) {
            var nodesToRemoveKeySet = new Set(nodesToRemoveKeys);
            var nodesToInsertKeySet = new Set(nodesToInsertKeys);
            for (var point of [selection.anchor, selection.focus]) {
              if (
                isPointRemoved(point, nodesToRemoveKeySet, nodesToInsertKeySet)
              ) {
                moveSelectionPointToSibling(
                  point,
                  point.getNode(),
                  this,
                  nodeBeforeRange,
                  nodeAfterRange,
                );
              }
            }

            if (
              newSize === 0 &&
              !this.canBeEmpty() &&
              !$isRootOrShadowRoot(this)
            ) {
              this.remove();
            }
          }
        }
        return writableSelf;
      };
      _proto9.getDOMSlot = function getDOMSlot(element) {
        return new _ElementDOMSlot(element);
      };
      _proto9.exportDOM = function exportDOM(editor) {
        var _LexicalNode$prototyp = _LexicalNode.prototype.exportDOM.call(
            this,
            editor,
          ),
          element = _LexicalNode$prototyp.element;
        if (isHTMLElement(element)) {
          var indent = this.getIndent();
          if (indent > 0) {
            element.style.paddingInlineStart = indent * 40 + "px";

            element.setAttribute("data-lexical-indent", String(indent));
          }
          var direction = this.getDirection();
          if (direction) {
            element.dir = direction;
          }
        }
        return {
          element: element,
        };
      };
      _proto9.shouldSerializeTextStyles = function shouldSerializeTextStyles() {
        if ($isRootOrShadowRoot(this)) {
          return false;
        }
        return !$hasTextChild(this, this.isInline());
      };
      _proto9.getSerializedTextFormat = function getSerializedTextFormat() {
        var textFormat = this.getTextFormat();
        return textFormat !== 0 && this.shouldSerializeTextStyles()
          ? textFormat
          : undefined;
      };
      _proto9.getSerializedTextStyle = function getSerializedTextStyle() {
        var textStyle = this.getTextStyle();
        return textStyle !== "" && this.shouldSerializeTextStyles()
          ? textStyle
          : undefined;
      };
      _proto9.insertNewAfter = function insertNewAfter(
        selection,
        restoreSelection,
      ) {
        return null;
      };
      _proto9.canIndent = function canIndent() {
        return true;
      };
      _proto9.collapseAtStart = function collapseAtStart(selection) {
        return false;
      };
      _proto9.excludeFromCopy = function excludeFromCopy(destination) {
        return false;
      };
      _proto9.canReplaceWith = function canReplaceWith(replacement) {
        return true;
      };
      _proto9.canInsertAfter = function canInsertAfter(node) {
        return true;
      };
      _proto9.canBeEmpty = function canBeEmpty() {
        return true;
      };
      _proto9.canInsertTextBefore = function canInsertTextBefore() {
        return true;
      };
      _proto9.canInsertTextAfter = function canInsertTextAfter() {
        return true;
      };
      _proto9.isInline = function isInline() {
        return false;
      };
      _proto9.isShadowRoot = function isShadowRoot() {
        return false;
      };
      _proto9.canMergeWith = function canMergeWith(node) {
        return false;
      };
      _proto9.extractWithChild = function extractWithChild(
        child,
        selection,
        destination,
      ) {
        return false;
      };
      _proto9.canMergeWhenEmpty = function canMergeWhenEmpty() {
        return false;
      };
      _proto9.reconcileObservedMutation = function reconcileObservedMutation(
        dom,
        editor,
      ) {
        var _this14 = this;

        editor.read("latest", function () {
          var slot = $getDOMSlot(_this14, dom, editor);
          var element = slot.element;

          if (slot.after && slot.after.parentNode !== element) {
            slot = slot.withAfter(null);
          }
          if (slot.before && slot.before.parentNode !== element) {
            slot = slot.withBefore(null);
          }

          var lineBreak = slot.getManagedLineBreak();
          if (lineBreak) {
            slot.insertManagedLineBreak(lineBreak.nodeName === "IMG");
          }
          var currentDOM = slot.getFirstChild();
          for (var key of _this14.getChildrenKeys()) {
            var correctDOM = editor.getElementByKey(key);
            if (!correctDOM) {
              continue;
            }

            var nextDOM = currentDOM;
            var nextKey = void 0;
            while (
              nextDOM &&
              !(nextKey = getNodeKeyFromDOMNode(nextDOM, editor)) &&
              isDOMUnmanaged(nextDOM)
            ) {
              nextDOM = nextDOM.nextSibling;
            }
            if (nextDOM !== correctDOM) {
              element.insertBefore(
                correctDOM,
                nextKey ? nextDOM : currentDOM || slot.getInsertionAnchor(),
              );
            }
            currentDOM = correctDOM.nextSibling;
          }
          $reconcileDecoratorBoundaryAnchors(_this14, dom, slot);
        });
      };
      return ElementNode;
    })(_LexicalNode5);

    function $isElementNode(node) {
      return node instanceof _ElementNode4;
    }

    function $hasTextChild(element, deep) {
      if (deep) {
        return $hasTextInside(element, $getTextInsideCache());
      }
      for (
        var child = element.getFirstChild();
        child !== null;
        child = child.getNextSibling()
      ) {
        if ($isTextNode(child)) {
          return true;
        }
      }
      return false;
    }

    function $hasTextInside(element, cache) {
      var key = element.getKey();
      var cached = cache !== null ? cache.get(key) : undefined;
      if (cached !== undefined) {
        return cached;
      }
      var found = false;
      for (
        var child = element.getFirstChild();
        child !== null && !found;
        child = child.getNextSibling()
      ) {
        found =
          $isTextNode(child) ||
          ($isElementNode(child) && $hasTextInside(child, cache));
      }
      if (cache !== null) {
        cache.set(key, found);
      }
      return found;
    }
    function isPointRemoved(point, nodesToRemoveKeySet, nodesToInsertKeySet) {
      var node = point.getNode();
      while (node) {
        var nodeKey = node.__key;
        if (
          nodesToRemoveKeySet.has(nodeKey) &&
          !nodesToInsertKeySet.has(nodeKey)
        ) {
          return true;
        }
        node = node.getParent();
      }
      return false;
    }
    var _DecoratorNode = (function (_LexicalNode2) {
      function DecoratorNode(key) {
        var _this2;
        _this2 = _LexicalNode2.call(this, key) || this;
        _this2.__slotHost = null;
        _this2.__slots = null;
        return _this2;
      }
      babelHelpers.inheritsLoose(DecoratorNode, _LexicalNode2);
      var _proto0 = DecoratorNode.prototype;
      _proto0.afterCloneFrom = function afterCloneFrom(prevNode) {
        _LexicalNode2.prototype.afterCloneFrom.call(this, prevNode);
        if (this.__key === prevNode.__key) {
          this.__slotHost = prevNode.__slotHost;
          if (!(this.__slotHost === null || this.__parent === null)) {
            formatDevErrorMessage(
              "DecoratorNode: node " +
                this.__key +
                " is both slotted into host " +
                String(this.__slotHost) +
                " and a child of parent " +
                String(this.__parent) +
                "; __slotHost and __parent are mutually exclusive",
            );
          }

          this.__slots = prevNode.__slots;
        }
      };
      _proto0.decorate = function decorate(editor, config) {
        return null;
      };
      _proto0.isIsolated = function isIsolated() {
        return false;
      };
      _proto0.isInline = function isInline() {
        return true;
      };
      _proto0.isKeyboardSelectable = function isKeyboardSelectable() {
        return true;
      };
      return DecoratorNode;
    })(_LexicalNode5);

    function $isDecoratorNode(node) {
      return node instanceof _DecoratorNode;
    }

    function $getCachedText(node) {
      var cachedText = node.getLatest().__cachedText;
      return cachedText !== null &&
        (isCurrentlyReadOnlyMode() ||
          getActiveEditor()._dirtyType === NO_DIRTY_NODES)
        ? cachedText
        : null;
    }
    var _RootNode = (function (_ElementNode) {
      function RootNode() {
        var _this3;
        _this3 = _ElementNode.call(this, "root") || this;
        _this3.__cachedText = null;
        return _this3;
      }
      babelHelpers.inheritsLoose(RootNode, _ElementNode);
      var _proto1 = RootNode.prototype;
      _proto1.$config = function $config() {
        return this.config("root", { extends: _ElementNode4 });
      };
      _proto1.getTopLevelElementOrThrow = function getTopLevelElementOrThrow() {
        {
          formatDevErrorMessage(
            "getTopLevelElementOrThrow: root nodes are not top level elements",
          );
        }
      };
      _proto1.getTextContent = function getTextContent() {
        var cachedText = $getCachedText(this);
        return cachedText !== null
          ? cachedText
          : _ElementNode.prototype.getTextContent.call(this);
      };
      _proto1.getTextContentSize = function getTextContentSize() {
        var cachedText = $getCachedText(this);
        return cachedText !== null
          ? cachedText.length
          : _ElementNode.prototype.getTextContentSize.call(this);
      };
      _proto1.remove = function remove() {
        {
          formatDevErrorMessage("remove: cannot be called on root nodes");
        }
      };
      _proto1.replace = function replace(node) {
        {
          formatDevErrorMessage("replace: cannot be called on root nodes");
        }
      };
      _proto1.insertBefore = function insertBefore(nodeToInsert) {
        {
          formatDevErrorMessage("insertBefore: cannot be called on root nodes");
        }
      };
      _proto1.insertAfter = function insertAfter(nodeToInsert) {
        {
          formatDevErrorMessage("insertAfter: cannot be called on root nodes");
        }
      };
      _proto1.updateDOM = function updateDOM(prevNode, dom) {
        return false;
      };
      _proto1.splice = function splice(start, deleteCount, nodesToInsert) {
        for (var node of nodesToInsert) {
          if (!($isElementNode(node) || $isDecoratorNode(node))) {
            formatDevErrorMessage(
              "rootNode.splice: Only element or decorator nodes can be inserted to the root node",
            );
          }
        }
        return _ElementNode.prototype.splice.call(
          this,
          start,
          deleteCount,
          nodesToInsert,
        );
      };
      RootNode.importJSON = function importJSON(serializedNode) {
        return $getRoot().updateFromJSON(serializedNode);
      };
      _proto1.collapseAtStart = function collapseAtStart() {
        return true;
      };
      return RootNode;
    })(_ElementNode4);

    function $createRootNode() {
      return new _RootNode();
    }

    function $isRootNode(node) {
      return node instanceof _RootNode;
    }

    var IMPORTANT_FLAG = "!important";

    function getStyleObjectFromCSS(css) {
      var styles = {};
      if (!css) {
        return styles;
      }
      var currentProperty = "";
      var currentValue = "";
      var currentQuote = null;
      var inComment = false;
      var isEscaped = false;
      var isParsingValue = false;
      var parenthesisDepth = 0;
      var length = css.length;

      var chunkStart = -1;

      var keptEndsWithSlash = false;
      for (var i = 0; i < length; i++) {
        var char = css[i];
        if (inComment) {
          if (char === "*" && css[i + 1] === "/") {
            inComment = false;
            i++;
            if (keptEndsWithSlash && css[i + 1] === "*") {
              if (isParsingValue) {
                currentValue += " ";
              } else {
                currentProperty += " ";
              }
            }
          }
          continue;
        }
        if (isEscaped) {
          if (chunkStart === -1) {
            chunkStart = i;
          }
          isEscaped = false;
          continue;
        }
        if (currentQuote !== null) {
          if (chunkStart === -1) {
            chunkStart = i;
          }
          if (char === "\\") {
            isEscaped = true;
          } else if (char === currentQuote) {
            currentQuote = null;
          }
          continue;
        }
        if (char === "/" && css[i + 1] === "*") {
          if (chunkStart !== -1) {
            keptEndsWithSlash = css[i - 1] === "/";
            if (isParsingValue) {
              currentValue += css.slice(chunkStart, i);
            } else {
              currentProperty += css.slice(chunkStart, i);
            }
            chunkStart = -1;
          }
          inComment = true;
          i++;
          continue;
        }
        if (char === '"' || char === "'") {
          if (chunkStart === -1) {
            chunkStart = i;
          }
          currentQuote = char;
          continue;
        }
        if (char === "(") {
          if (chunkStart === -1) {
            chunkStart = i;
          }
          parenthesisDepth++;
          continue;
        }
        if (char === ")") {
          if (chunkStart === -1) {
            chunkStart = i;
          }
          parenthesisDepth = Math.max(0, parenthesisDepth - 1);
          continue;
        }
        if (!isParsingValue && char === ":" && parenthesisDepth === 0) {
          if (chunkStart !== -1) {
            currentProperty += css.slice(chunkStart, i);
            chunkStart = -1;
          }
          isParsingValue = true;
          continue;
        }
        if (char === ";" && parenthesisDepth === 0) {
          if (chunkStart !== -1) {
            if (isParsingValue) {
              currentValue += css.slice(chunkStart, i);
            } else {
              currentProperty += css.slice(chunkStart, i);
            }
            chunkStart = -1;
          }
          var _property = currentProperty.trim();
          var _value2 = currentValue.trim();
          if (_property !== "" && _value2 !== "") {
            styles[_property] = _value2;
          }
          currentProperty = "";
          currentValue = "";
          isParsingValue = false;
          continue;
        }
        if (chunkStart === -1) {
          chunkStart = i;
        }
      }
      if (chunkStart !== -1) {
        var end = isEscaped ? length - 1 : length;
        if (isParsingValue) {
          currentValue += css.slice(chunkStart, end);
        } else {
          currentProperty += css.slice(chunkStart, end);
        }
      }

      if (isParsingValue) {
        if (currentQuote !== null) {
          currentValue += currentQuote;
        }
        currentValue += ")".repeat(parenthesisDepth);
      }
      var property = currentProperty.trim();
      var value = currentValue.trim();
      if (property !== "" && value !== "") {
        styles[property] = value;
      }
      return styles;
    }
    function setDOMStyleProperty(domStyle, property, value) {
      var trimmedValue = value.trimEnd();
      var flagStart = trimmedValue.length - IMPORTANT_FLAG.length;
      var hasImportant =
        flagStart >= 0 &&
        trimmedValue.slice(flagStart).toLowerCase() === IMPORTANT_FLAG;
      if (hasImportant) {
        domStyle.setProperty(
          property,
          trimmedValue.slice(0, flagStart).trim(),
          "important",
        );
      } else {
        domStyle.setProperty(property, value, "");
      }
    }

    function setDOMStyleObject(domStyle, styleObject) {
      for (var property in styleObject) {
        var value = styleObject[property];
        if (value == null) {
          domStyle.removeProperty(property);
        } else {
          setDOMStyleProperty(domStyle, property, value);
        }
      }
    }

    function setDOMStyleFromCSS(domStyle, cssText, prevCSSText) {
      if (prevCSSText === void 0) {
        prevCSSText = "";
      }
      if (cssText === prevCSSText) {
        return;
      }
      var prevCSS = getStyleObjectFromCSS(prevCSSText);
      var nextCSS = getStyleObjectFromCSS(cssText);
      for (var property in nextCSS) {
        delete prevCSS[property];
        setDOMStyleProperty(domStyle, property, nextCSS[property]);
      }
      for (var _property2 in prevCSS) {
        domStyle.removeProperty(_property2);
      }
    }

    var textNodeSchema = nodeSchema()({
      detail: withField(aliasedValue(numberValue(), DETAIL_TYPE_TO_DETAIL), {
        field: "__detail",
      }),
      format: withField(aliasedValue(numberValue(), TEXT_TYPE_TO_FORMAT), {
        field: "__format",
      }),

      mode: withField(enumValue(["normal", "token", "segmented"]), {
        field: "__mode",
        getterTable: TEXT_TYPE_TO_MODE,
        setterTable: TEXT_MODE_TO_TYPE,
      }),
      style: withField(stringValue(), {
        field: "__style",
      }),

      text: withField(stringValue(), {
        field: "__text",
        getter: "getTextContent",
        setter: "setTextContent",
      }),
    });
    function getElementOuterTag(node, format) {
      if (format & IS_CODE) {
        return "code";
      }
      if (format & IS_HIGHLIGHT) {
        return "mark";
      }
      if (format & IS_SUBSCRIPT) {
        return "sub";
      }
      if (format & IS_SUPERSCRIPT) {
        return "sup";
      }
      return null;
    }
    function getElementInnerTag(node, format) {
      if (format & IS_BOLD) {
        return "strong";
      }
      if (format & IS_ITALIC) {
        return "em";
      }
      return "span";
    }
    function setTextThemeClassNames(
      tag,
      prevFormat,
      nextFormat,
      dom,
      textClassNames,
    ) {
      var domClassList = dom.classList;

      var classNames = getCachedClassNameArray(textClassNames, "base");
      if (classNames !== undefined) {
        domClassList.add.apply(domClassList, Array.from(classNames));
      }

      classNames = getCachedClassNameArray(
        textClassNames,
        "underlineStrikethrough",
      );
      var hasUnderlineStrikethrough = false;
      var prevUnderlineStrikethrough =
        prevFormat & IS_UNDERLINE && prevFormat & IS_STRIKETHROUGH;
      var nextUnderlineStrikethrough =
        nextFormat & IS_UNDERLINE && nextFormat & IS_STRIKETHROUGH;
      if (classNames !== undefined) {
        if (nextUnderlineStrikethrough) {
          hasUnderlineStrikethrough = true;
          if (!prevUnderlineStrikethrough) {
            domClassList.add.apply(domClassList, Array.from(classNames));
          }
        } else if (prevUnderlineStrikethrough) {
          domClassList.remove.apply(domClassList, Array.from(classNames));
        }
      }
      for (var key in TEXT_TYPE_TO_FORMAT) {
        var format = key;
        var flag = TEXT_TYPE_TO_FORMAT[format];
        classNames = getCachedClassNameArray(textClassNames, key);
        if (classNames !== undefined) {
          if (nextFormat & flag) {
            if (
              hasUnderlineStrikethrough &&
              (key === "underline" || key === "strikethrough")
            ) {
              if (prevFormat & flag) {
                domClassList.remove.apply(domClassList, Array.from(classNames));
              }
              continue;
            }
            if (
              (prevFormat & flag) === 0 ||
              (prevUnderlineStrikethrough && key === "underline") ||
              key === "strikethrough"
            ) {
              domClassList.add.apply(domClassList, Array.from(classNames));
            }
          } else if (prevFormat & flag) {
            domClassList.remove.apply(domClassList, Array.from(classNames));
          }
        }
      }
      removeEmptyDOMAttribute(dom, "class");
    }
    function diffComposedText(a, b) {
      var aLength = a.length;
      var bLength = b.length;
      var left = 0;
      var right = 0;
      while (left < aLength && left < bLength && a[left] === b[left]) {
        left++;
      }
      while (
        right + left < aLength &&
        right + left < bLength &&
        a[aLength - right - 1] === b[bLength - right - 1]
      ) {
        right++;
      }
      return [left, aLength - left - right, b.slice(left, bLength - right)];
    }
    function $setTextContent(nextText, dom, node) {
      var isComposing = node.isComposing();

      var suffix = isComposing ? COMPOSITION_SUFFIX : "";
      var text = nextText + suffix;

      var editor = $getEditor();
      var slot = $getEditorDOMRenderConfig(editor).$getDOMSlot(
        node,
        dom,
        editor,
      );
      var firstChild = slot.getFirstChild();
      if (firstChild === null || firstChild.nodeType !== Node.TEXT_NODE) {
        slot.insertChild($getDocument().createTextNode(text));
        return;
      }
      var textChild = firstChild;
      var nodeValue = textChild.nodeValue;
      if (nodeValue === text) {
        return;
      }
      if (isComposing || IS_FIREFOX || IS_CHROME) {
        var _diffComposedText = diffComposedText(nodeValue, text),
          index = _diffComposedText[0],
          remove = _diffComposedText[1],
          insert = _diffComposedText[2];
        textChild.replaceData(index, remove, insert);
      } else {
        textChild.nodeValue = text;
      }
    }
    function $createTextInnerDOM(
      innerDOM,
      node,
      innerTag,
      format,
      text,
      config,
    ) {
      $setTextContent(text, innerDOM, node);
      var theme = config.theme;

      var textClassNames = theme.text;
      if (textClassNames !== undefined) {
        setTextThemeClassNames(innerTag, 0, format, innerDOM, textClassNames);
      }
    }
    function $wrapElementWith(element, tag) {
      var el = $getDocument().createElement(tag);
      el.appendChild(element);
      return el;
    }

    function $isInlineFormattable(node) {
      return node != null && node.__isInlineFormattable === true;
    }

    function $recordTextSplit(source, parts, textBefore) {
      var editor = getActiveEditor();
      if (!editor._recordTextEdits) {
        return;
      }
      var prevNodeMap = editor._editorState._nodeMap;
      var editorState = getActiveEditorState();
      var splitNodes =
        editorState._splitNodes || (editorState._splitNodes = new WeakMap());
      var splits = splitNodes.get(prevNodeMap);
      if (splits === undefined) {
        splits = new Map();
        splitNodes.set(prevNodeMap, splits);
      }

      var from = splits.get(source);
      var starts = [];
      var offset = 0;
      for (var part of parts) {
        if (part.__key !== source) {
          splits.set(
            part.__key,
            from === undefined ? [source, offset] : [from[0], from[1] + offset],
          );
        }
        starts.push(offset);
        offset += part.__text.length;
      }
      $textEditLog(editor).push([
        "split",
        source,
        parts.map(function (part) {
          return part.__key;
        }),
        starts,
        textBefore,
      ]);
    }

    function $textEditLog(editor) {
      var prevNodeMap = editor._editorState._nodeMap;
      var editorState = getActiveEditorState();
      var textEdits =
        editorState._textEdits || (editorState._textEdits = new WeakMap());
      var log = textEdits.get(prevNodeMap);
      if (log === undefined) {
        log = [];
        textEdits.set(prevNodeMap, log);
      }
      return log;
    }

    var textEditSuspended = null;
    var textEditSplice = null;

    function $recordTextContent(node, text) {
      var editor = getActiveEditor();
      var key = node.__key;
      if (!editor._recordTextEdits || textEditSuspended === key) {
        return;
      }
      var before = node.__text;
      var splice = textEditSplice;
      if (
        splice !== null &&
        splice[0] === key &&
        before.slice(0, splice[1]) +
          splice[3] +
          before.slice(splice[1] + splice[2]) ===
          text
      ) {
        $textEditLog(editor).push([
          "splice",
          key,
          splice[1],
          splice[2],
          splice[3],
          before,
        ]);
      } else {
        $textEditLog(editor).push(["set", key, before, text]);
      }
    }

    function $recordTextInserted(node) {
      var editor = getActiveEditor();
      if (editor._recordTextEdits) {
        $textEditLog(editor).push([
          "splice",
          node.__key,
          0,
          0,
          node.__text,
          "",
        ]);
      }
    }

    function $recordDeleted(node) {
      var editor = getActiveEditor();
      if (editor._recordTextEdits) {
        $textEditLog(editor).push(["delete", node.__key]);
      }
    }

    function $setTextContentSpliced(node, offset, delCount, text) {
      var content = node.getTextContent();
      var next =
        content.slice(0, offset) + text + content.slice(offset + delCount);
      if (
        !getActiveEditor()._recordTextEdits ||
        !Number.isInteger(offset) ||
        !Number.isInteger(delCount) ||
        offset < 0 ||
        offset > content.length ||
        delCount < 0
      ) {
        return node.setTextContent(next);
      }
      var prev = textEditSplice;
      textEditSplice = [
        node.__key,
        offset,
        Math.min(delCount, content.length - offset),
        text,
      ];
      try {
        return node.setTextContent(next);
      } finally {
        textEditSplice = prev;
      }
    }

    function INTERNAL_$recordTextMove(from, to, count, fn) {
      var editor = getActiveEditor();
      if (!editor._recordTextEdits) {
        fn();
        return;
      }
      var fromKey = from.__key;
      var toKey = to.__key;
      var adjacent = to.getLatest().__next === fromKey;
      var log = $textEditLog(editor);
      var start = log.length;
      fn();
      if (!adjacent || log.length !== start + 2) {
        return;
      }
      var set = log[start];
      var next = log[start + 1];
      if (set[0] !== "set" || set[1] !== toKey) {
        return;
      }
      var toBefore = set[2];
      var head = set[3].slice(toBefore.length);
      if (head.length !== count || count === 0 || toBefore + head !== set[3]) {
        return;
      }
      if (next[0] === "set") {
        if (next[1] === fromKey && next[2] === head + next[3]) {
          log.splice(start, 2, [
            "move",
            fromKey,
            toKey,
            count,
            next[2],
            toBefore,
          ]);
        }
      } else if (
        next[0] === "detach" &&
        next[1] === fromKey &&
        from.getLatest().__text === head
      ) {
        log.splice(start, 1, ["move", fromKey, toKey, count, head, toBefore]);
      }
    }

    function INTERNAL_$recordTextRetype(prev, next) {
      var editor = getActiveEditor();
      if (!editor._recordTextEdits) {
        return;
      }
      var p = prev.getLatest();
      var n = next.getLatest();
      var log = $textEditLog(editor);
      var detach = log[log.length - 2];
      var attach = log[log.length - 1];
      if (
        p.__key !== n.__key &&
        p.__text === n.__text &&
        detach !== undefined &&
        detach[0] === "detach" &&
        detach[1] === p.__key &&
        attach[0] === "attach" &&
        attach[1] === n.__key &&
        attach[2] === detach[2] &&
        p.__parent === null &&
        n.__parent === attach[2]
      ) {
        log.push(["retype", p.__key, n.__key, n.__text]);
      }
    }
    var _TextNode2 = (function (_LexicalNode3) {
      function TextNode(text, key) {
        var _this4;
        if (text === void 0) {
          text = "";
        }
        _this4 = _LexicalNode3.call(this, key) || this;
        _this4.__text = text;
        _this4.__format = 0;
        _this4.__style = "";
        _this4.__mode = 0;
        _this4.__detail = 0;
        return _this4;
      }
      babelHelpers.inheritsLoose(TextNode, _LexicalNode3);
      var _proto10 = TextNode.prototype;
      _proto10.$config = function $config() {
        return this.config("text", {
          extends: _LexicalNode5,
          generated: GENERATED_TEXT,
          importDOM: {
            "#text": function text() {
              return { conversion: $convertTextDOMNode, priority: 0 };
            },
            b: function b() {
              return {
                conversion: convertBringAttentionToElement,
                priority: 0,
              };
            },
            code: function code() {
              return { conversion: convertTextFormatElement, priority: 0 };
            },
            em: function em() {
              return { conversion: convertTextFormatElement, priority: 0 };
            },
            i: function i() {
              return { conversion: convertTextFormatElement, priority: 0 };
            },
            mark: function mark() {
              return { conversion: convertTextFormatElement, priority: 0 };
            },
            s: function s() {
              return { conversion: convertTextFormatElement, priority: 0 };
            },
            span: function span() {
              return { conversion: convertSpanElement, priority: 0 };
            },
            strong: function strong() {
              return { conversion: convertTextFormatElement, priority: 0 };
            },
            sub: function sub() {
              return { conversion: convertTextFormatElement, priority: 0 };
            },
            sup: function sup() {
              return { conversion: convertTextFormatElement, priority: 0 };
            },
            u: function u() {
              return { conversion: convertTextFormatElement, priority: 0 };
            },
          },
          json: textNodeSchema,
        });
      };
      _proto10.getFormat = function getFormat() {
        var self = this.getLatest();
        return self.__format;
      };
      _proto10.getDetail = function getDetail() {
        var self = this.getLatest();
        return self.__detail;
      };
      _proto10.getMode = function getMode() {
        var self = this.getLatest();
        return TEXT_TYPE_TO_MODE[self.__mode];
      };
      _proto10.getStyle = function getStyle() {
        var self = this.getLatest();
        return self.__style;
      };
      _proto10.isToken = function isToken() {
        var self = this.getLatest();
        return self.__mode === IS_TOKEN;
      };
      _proto10.isComposing = function isComposing() {
        return this.__key === $getCompositionKey();
      };
      _proto10.isSegmented = function isSegmented() {
        var self = this.getLatest();
        return self.__mode === IS_SEGMENTED;
      };
      _proto10.isDirectionless = function isDirectionless() {
        var self = this.getLatest();
        return (self.__detail & IS_DIRECTIONLESS) !== 0;
      };
      _proto10.isUnmergeable = function isUnmergeable() {
        var self = this.getLatest();
        return (self.__detail & IS_UNMERGEABLE) !== 0;
      };
      _proto10.hasFormat = function hasFormat(type) {
        var formatFlag = TEXT_TYPE_TO_FORMAT[type];
        return (this.getFormat() & formatFlag) !== 0;
      };
      _proto10.isSimpleText = function isSimpleText() {
        var self = this.getLatest();
        return self.__type === "text" && self.__mode === 0;
      };
      _proto10.getTextContent = function getTextContent() {
        var self = this.getLatest();
        return self.__text;
      };
      _proto10.getFormatFlags = function getFormatFlags(type, alignWithFormat) {
        var self = this.getLatest();
        var format = self.__format;
        return toggleTextFormatType(format, type, alignWithFormat);
      };
      _proto10.canHaveFormat = function canHaveFormat() {
        return true;
      };
      _proto10.isInline = function isInline() {
        return true;
      };
      _proto10.createDOM = function createDOM(config, editor) {
        var format = this.__format;
        var outerTag = getElementOuterTag(this, format);
        var innerTag = getElementInnerTag(this, format);
        var tag = outerTag === null ? innerTag : outerTag;
        var dom = $getDocument().createElement(tag);
        var innerDOM = dom;
        if (this.hasFormat("code")) {
          dom.setAttribute("spellcheck", "false");
        }
        if (outerTag !== null) {
          innerDOM = $getDocument().createElement(innerTag);
          dom.appendChild(innerDOM);
        }
        var text = this.__text;
        $createTextInnerDOM(innerDOM, this, innerTag, format, text, config);
        var style = this.__style;
        if (style !== "") {
          setDOMStyleFromCSS(dom.style, style);
        }
        return dom;
      };
      _proto10.updateDOM = function updateDOM(prevNode, dom, config) {
        var nextText = this.__text;
        var prevFormat = prevNode.__format;
        var nextFormat = this.__format;
        var prevOuterTag = getElementOuterTag(this, prevFormat);
        var nextOuterTag = getElementOuterTag(this, nextFormat);
        var prevInnerTag = getElementInnerTag(this, prevFormat);
        var nextInnerTag = getElementInnerTag(this, nextFormat);
        var prevTag = prevOuterTag === null ? prevInnerTag : prevOuterTag;
        var nextTag = nextOuterTag === null ? nextInnerTag : nextOuterTag;
        if (prevTag !== nextTag) {
          return true;
        }
        if (prevOuterTag === nextOuterTag && prevInnerTag !== nextInnerTag) {
          var prevInnerDOM = dom.firstChild;
          if (prevInnerDOM == null) {
            {
              formatDevErrorMessage(
                "updateDOM: prevInnerDOM is null or undefined",
              );
            }
          }
          var nextInnerDOM = $getDocument().createElement(nextInnerTag);
          $createTextInnerDOM(
            nextInnerDOM,
            this,
            nextInnerTag,
            nextFormat,
            nextText,
            config,
          );
          dom.replaceChild(nextInnerDOM, prevInnerDOM);
          return false;
        }
        var innerDOM = dom;
        if (nextOuterTag !== null) {
          if (prevOuterTag !== null) {
            innerDOM = dom.firstChild;
            if (innerDOM == null) {
              {
                formatDevErrorMessage(
                  "updateDOM: innerDOM is null or undefined",
                );
              }
            }
          }
        }
        $setTextContent(nextText, innerDOM, this);
        var theme = config.theme;

        var textClassNames = theme.text;
        if (textClassNames !== undefined && prevFormat !== nextFormat) {
          setTextThemeClassNames(
            nextInnerTag,
            prevFormat,
            nextFormat,
            innerDOM,
            textClassNames,
          );
        }
        var prevStyle = prevNode.__style;
        var nextStyle = this.__style;
        if (prevStyle !== nextStyle) {
          setDOMStyleFromCSS(dom.style, nextStyle, prevStyle);
          removeEmptyDOMAttribute(dom, "style");
        }
        return false;
      };
      _proto10.exportDOM = function exportDOM(editor) {
        var _LexicalNode3$prototy = _LexicalNode3.prototype.exportDOM.call(
            this,
            editor,
          ),
          element = _LexicalNode3$prototy.element;
        if (!isHTMLElement(element)) {
          formatDevErrorMessage(
            "Expected TextNode createDOM to always return a HTMLElement",
          );
        }
        element.style.whiteSpace = "pre-wrap";

        if (this.hasFormat("lowercase")) {
          element.style.textTransform = "lowercase";
        } else if (this.hasFormat("uppercase")) {
          element.style.textTransform = "uppercase";
        } else if (this.hasFormat("capitalize")) {
          element.style.textTransform = "capitalize";
        }

        if (this.hasFormat("bold")) {
          element = $wrapElementWith(element, "b");
        }
        if (this.hasFormat("italic")) {
          element = $wrapElementWith(element, "i");
        }
        if (this.hasFormat("strikethrough")) {
          element = $wrapElementWith(element, "s");
        }
        if (this.hasFormat("underline")) {
          element = $wrapElementWith(element, "u");
        }
        return {
          element: element,
        };
      };
      _proto10.selectionTransform = function selectionTransform(
        prevSelection,
        nextSelection,
      ) {
        return;
      };
      _proto10.setFormat = function setFormat(format) {
        var self = this.getWritable();
        self.__format =
          typeof format === "string" ? TEXT_TYPE_TO_FORMAT[format] : format;
        return self;
      };
      _proto10.setDetail = function setDetail(detail) {
        var self = this.getWritable();
        self.__detail =
          typeof detail === "string" ? DETAIL_TYPE_TO_DETAIL[detail] : detail;
        return self;
      };
      _proto10.setStyle = function setStyle(style) {
        var self = this.getWritable();
        self.__style = style;
        return self;
      };
      _proto10.toggleFormat = function toggleFormat(type) {
        var format = this.getFormat();
        var newFormat = toggleTextFormatType(format, type, null);
        return this.setFormat(newFormat);
      };
      _proto10.toggleDirectionless = function toggleDirectionless() {
        var self = this.getWritable();
        self.__detail ^= IS_DIRECTIONLESS;
        return self;
      };
      _proto10.toggleUnmergeable = function toggleUnmergeable() {
        var self = this.getWritable();
        self.__detail ^= IS_UNMERGEABLE;
        return self;
      };
      _proto10.setMode = function setMode(type) {
        var mode = TEXT_MODE_TO_TYPE[type];
        if (this.getLatest().__mode === mode) {
          return this;
        }
        var self = this.getWritable();
        self.__mode = mode;
        return self;
      };
      _proto10.setTextContent = function setTextContent(text) {
        if (this.getLatest().__text === text) {
          return this;
        }
        var self = this.getWritable();
        $recordTextContent(self, text);
        self.__text = text;
        return self;
      };
      _proto10.select = function select(_anchorOffset, _focusOffset) {
        errorOnReadOnly();
        var anchorOffset = _anchorOffset;
        var focusOffset = _focusOffset;
        var selection = $getSelection();
        var text = this.getTextContent();
        var key = this.__key;
        if (typeof text === "string") {
          var lastOffset = text.length;
          if (anchorOffset === undefined) {
            anchorOffset = lastOffset;
          }
          if (focusOffset === undefined) {
            focusOffset = lastOffset;
          }
        } else {
          anchorOffset = 0;
          focusOffset = 0;
        }
        if (!$isRangeSelection(selection)) {
          return $internalMakeRangeSelection(
            key,
            anchorOffset,
            key,
            focusOffset,
            "text",
            "text",
          );
        } else {
          var compositionKey = $getCompositionKey();
          if (
            compositionKey === selection.anchor.key ||
            compositionKey === selection.focus.key
          ) {
            $setCompositionKey(key);
          }
          selection.setTextNodeRange(this, anchorOffset, this, focusOffset);
        }
        return selection;
      };
      _proto10.selectStart = function selectStart() {
        return this.select(0, 0);
      };
      _proto10.selectEnd = function selectEnd() {
        var size = this.getTextContentSize();
        return this.select(size, size);
      };
      _proto10.spliceText = function spliceText(
        offset,
        delCount,
        newText,
        moveSelection,
      ) {
        var writableSelf = this.getWritable();
        var text = writableSelf.__text;
        var handledTextLength = newText.length;
        var index = offset;
        if (index < 0) {
          index = handledTextLength + index;
          if (index < 0) {
            index = 0;
          }
        }
        var selection = $getSelection();
        if (moveSelection && $isRangeSelection(selection)) {
          var newOffset = offset + handledTextLength;
          selection.setTextNodeRange(
            writableSelf,
            newOffset,
            writableSelf,
            newOffset,
          );
        }
        var updatedText =
          text.slice(0, index) + newText + text.slice(index + delCount);
        var editor = getActiveEditor();
        if (editor._recordTextEdits) {
          $textEditLog(editor).push(
            Number.isInteger(index) &&
              Number.isInteger(delCount) &&
              delCount >= 0
              ? [
                  "splice",
                  writableSelf.__key,
                  Math.min(index, text.length),
                  Math.max(0, Math.min(delCount, text.length - index)),
                  newText,
                  text,
                ]
              : ["set", writableSelf.__key, text, updatedText],
          );
        }
        writableSelf.__text = updatedText;
        return writableSelf;
      };
      _proto10.canInsertTextBefore = function canInsertTextBefore() {
        return true;
      };
      _proto10.canInsertTextAfter = function canInsertTextAfter() {
        return true;
      };
      _proto10.splitText = function splitText() {
        errorOnReadOnly();
        var self = this.getLatest();
        var textContent = self.getTextContent();
        if (textContent === "") {
          return [];
        }
        var key = self.__key;
        var compositionKey = $getCompositionKey();
        var textLength = textContent.length;
        for (
          var _len2 = arguments.length,
            splitOffsets = new Array(_len2),
            _key4 = 0;
          _key4 < _len2;
          _key4++
        ) {
          splitOffsets[_key4] = arguments[_key4];
        }
        splitOffsets.sort(function (a, b) {
          return a - b;
        });
        splitOffsets.push(textLength);
        var parts = [];
        var splitOffsetsLength = splitOffsets.length;
        for (
          var start = 0, offsetIndex = 0;
          start < textLength && offsetIndex <= splitOffsetsLength;
          offsetIndex++
        ) {
          var end = splitOffsets[offsetIndex];
          if (end > start) {
            parts.push(textContent.slice(start, end));
            start = end;
          }
        }
        var partsLength = parts.length;
        if (partsLength === 1) {
          return [self];
        }
        var firstPart = parts[0];
        var parent = self.getParent();
        var writableNode;
        var format = self.getFormat();
        var style = self.getStyle();
        var detail = self.__detail;
        var hasReplacedSelf = false;

        var startTextPoint = null;
        var endTextPoint = null;
        var selection = $getSelection();
        if ($isRangeSelection(selection)) {
          var _ref62 = selection.isBackward()
              ? [selection.focus, selection.anchor]
              : [selection.anchor, selection.focus],
            startPoint = _ref62[0],
            endPoint = _ref62[1];
          if (startPoint.type === "text" && startPoint.key === key) {
            startTextPoint = startPoint;
          }
          if (endPoint.type === "text" && endPoint.key === key) {
            endTextPoint = endPoint;
          }
        }
        if (self.isSegmented()) {
          writableNode = $createTextNode(firstPart);
          writableNode.__format = format;
          writableNode.__style = style;
          writableNode.__detail = detail;
          writableNode.__state = $cloneNodeState(self, writableNode);
          hasReplacedSelf = true;
        } else {
          var suspended = textEditSuspended;
          textEditSuspended = key;
          try {
            writableNode = self.setTextContent(firstPart);
          } finally {
            textEditSuspended = suspended;
          }
        }

        var splitNodes = [writableNode];
        for (var i = 1; i < partsLength; i++) {
          var part = parts[i];
          var sibling = $createTextNode(part);
          sibling.__format = format;
          sibling.__style = style;
          sibling.__detail = detail;
          sibling.__state = $cloneNodeState(self, sibling);
          var siblingKey = sibling.__key;
          if (compositionKey === key) {
            $setCompositionKey(siblingKey);
          }
          splitNodes.push(sibling);
        }
        $recordTextSplit(key, splitNodes, textContent);

        var originalStartOffset = startTextPoint ? startTextPoint.offset : null;
        var originalEndOffset = endTextPoint ? endTextPoint.offset : null;
        var startOffset = 0;
        for (var node of splitNodes) {
          if (!(startTextPoint || endTextPoint)) {
            break;
          }
          var endOffset = startOffset + node.getTextContentSize();
          if (
            startTextPoint !== null &&
            originalStartOffset !== null &&
            originalStartOffset <= endOffset &&
            originalStartOffset >= startOffset
          ) {
            startTextPoint.set(
              node.getKey(),
              originalStartOffset - startOffset,
              "text",
            );
            if (originalStartOffset < endOffset) {
              startTextPoint = null;
            }
          }
          if (
            endTextPoint !== null &&
            originalEndOffset !== null &&
            originalEndOffset <= endOffset &&
            originalEndOffset >= startOffset
          ) {
            endTextPoint.set(
              node.getKey(),
              originalEndOffset - startOffset,
              "text",
            );
            break;
          }
          startOffset = endOffset;
        }

        if (parent !== null) {
          internalMarkSiblingsAsDirty(this);
          var writableParent = parent.getWritable();
          var insertionIndex = this.getIndexWithinParent();
          if (hasReplacedSelf) {
            writableParent.splice(insertionIndex, 0, splitNodes);
            this.remove();
          } else {
            writableParent.splice(insertionIndex, 1, splitNodes);
          }
          if ($isRangeSelection(selection)) {
            $updateElementSelectionOnCreateDeleteNode(
              selection,
              parent,
              insertionIndex,
              partsLength - 1,
            );
          }
        }
        return splitNodes;
      };
      _proto10.mergeWithSibling = function mergeWithSibling(target) {
        var isBefore = target === this.getPreviousSibling();
        if (!isBefore && target !== this.getNextSibling()) {
          {
            formatDevErrorMessage(
              "mergeWithSibling: sibling must be a previous or next sibling",
            );
          }
        }
        var key = this.__key;
        var targetKey = target.__key;
        var text = this.__text;
        var textLength = text.length;
        var compositionKey = $getCompositionKey();
        if (compositionKey === targetKey) {
          $setCompositionKey(key);
        }
        var selection = $getSelection();
        if ($isRangeSelection(selection)) {
          var anchor = selection.anchor;
          var focus = selection.focus;
          if (anchor !== null && anchor.key === targetKey) {
            adjustPointOffsetForMergedSibling(
              anchor,
              isBefore,
              key,
              target,
              textLength,
            );
          }
          if (focus !== null && focus.key === targetKey) {
            adjustPointOffsetForMergedSibling(
              focus,
              isBefore,
              key,
              target,
              textLength,
            );
          }
        }
        var targetText = target.__text;
        var newText = isBefore ? targetText + text : text + targetText;
        var suspended = textEditSuspended;
        textEditSuspended = key;
        try {
          this.setTextContent(newText);
        } finally {
          textEditSuspended = suspended;
        }
        var editor = getActiveEditor();
        if (editor._recordTextEdits) {
          $textEditLog(editor).push([
            "merge",
            key,
            targetKey,
            isBefore,
            text,
            targetText,
          ]);
        }
        var writableSelf = this.getWritable();
        target.remove();
        return writableSelf;
      };
      _proto10.isTextEntity = function isTextEntity() {
        return false;
      };
      return babelHelpers.createClass(TextNode, [
        {
          key: "__isInlineFormattable",
          get: function get() {
            return true;
          },
        },
      ]);
    })(_LexicalNode5);

    function convertSpanElement(domNode) {
      var span = domNode;
      var style = span.style;
      return {
        forChild: applyTextFormatFromStyle(style),
        node: null,
      };
    }
    function convertBringAttentionToElement(domNode) {
      var b = domNode;

      var hasNormalFontWeight = b.style.fontWeight === "normal";
      return {
        forChild: applyTextFormatFromStyle(
          b.style,
          hasNormalFontWeight ? undefined : "bold",
        ),
        node: null,
      };
    }
    var preParentCache = new WeakMap();
    function isNodePre(node) {
      if (!isHTMLElement(node)) {
        return false;
      } else if (node.nodeName === "PRE") {
        return true;
      }
      var whiteSpace = node.style.whiteSpace;
      return typeof whiteSpace === "string" && whiteSpace.startsWith("pre");
    }
    function findParentPreDOMNode(node) {
      var cached;
      var parent = node.parentNode;
      var visited = [node];
      while (
        parent !== null &&
        (cached = preParentCache.get(parent)) === undefined &&
        !isNodePre(parent)
      ) {
        visited.push(parent);
        parent = parent.parentNode;
      }
      var resultNode = cached === undefined ? parent : cached;
      for (var i = 0; i < visited.length; i++) {
        preParentCache.set(visited[i], resultNode);
      }
      return resultNode;
    }
    function $convertTextDOMNode(domNode) {
      var domNode_ = domNode;
      var parentDom = domNode.parentElement;
      if (!(parentDom !== null)) {
        formatDevErrorMessage("Expected parentElement of Text not to be null");
      }
      var textContent = domNode_.textContent || "";

      if (findParentPreDOMNode(domNode_) !== null) {
        return {
          node: $generateNodesFromRawText(textContent),
        };
      }
      textContent = textContent.replace(/\r/g, "").replace(/[ \t\n]+/g, " ");
      if (textContent === "") {
        return {
          node: null,
        };
      }
      if (textContent[0] === " ") {
        var previousText = domNode_;
        var isStartOfLine = true;
        while (
          previousText !== null &&
          (previousText = findTextInLine(previousText, false)) !== null
        ) {
          var previousTextContent = previousText.textContent || "";
          if (previousTextContent.length > 0) {
            if (/[ \t\n]$/.test(previousTextContent)) {
              textContent = textContent.slice(1);
            }
            isStartOfLine = false;
            break;
          }
        }
        if (isStartOfLine) {
          textContent = textContent.slice(1);
        }
      }
      if (textContent[textContent.length - 1] === " ") {
        var nextText = domNode_;
        var isEndOfLine = true;
        while (
          nextText !== null &&
          (nextText = findTextInLine(nextText, true)) !== null
        ) {
          var nextTextContent = (nextText.textContent || "").replace(
            /^( |\t|\r?\n)+/,
            "",
          );
          if (nextTextContent.length > 0) {
            isEndOfLine = false;
            break;
          }
        }
        if (isEndOfLine) {
          textContent = textContent.slice(0, textContent.length - 1);
        }
      }
      if (textContent === "") {
        return {
          node: null,
        };
      }
      return {
        node: $createTextNode(textContent),
      };
    }
    function findTextInLine(text, forward) {
      var node = text;
      while (true) {
        var sibling = void 0;
        while (
          (sibling = forward ? node.nextSibling : node.previousSibling) === null
        ) {
          var parentElement = node.parentElement;
          if (parentElement === null) {
            return null;
          }
          node = parentElement;
        }
        node = sibling;
        if (isHTMLElement(node)) {
          var display = node.style.display;
          if (
            (display === "" && !isInlineDomNode(node)) ||
            (display !== "" && !display.startsWith("inline"))
          ) {
            return null;
          }
        }
        var descendant = node;
        while (
          (descendant = forward ? node.firstChild : node.lastChild) !== null
        ) {
          node = descendant;
        }
        if (isDOMTextNode(node)) {
          return node;
        } else if (node.nodeName === "BR") {
          return null;
        }
      }
    }
    var nodeNameToTextFormat = {
      code: "code",
      em: "italic",
      i: "italic",
      mark: "highlight",
      s: "strikethrough",
      strong: "bold",
      sub: "subscript",
      sup: "superscript",
      u: "underline",
    };
    function convertTextFormatElement(domNode) {
      var format = nodeNameToTextFormat[domNode.nodeName.toLowerCase()];
      if (format === undefined) {
        return {
          node: null,
        };
      }
      return {
        forChild: applyTextFormatFromStyle(domNode.style, format),
        node: null,
      };
    }

    function $createTextNode(text) {
      if (text === void 0) {
        text = "";
      }
      return $applyNodeReplacement(new _TextNode2(text));
    }

    function $isTextNode(node) {
      return node instanceof _TextNode2;
    }
    function applyTextFormatFromStyle(style, shouldApply) {
      var fontWeight = style.fontWeight;
      var textDecoration = style.textDecoration.split(" ");

      var hasBoldFontWeight = fontWeight === "700" || fontWeight === "bold";

      var hasLinethroughTextDecoration =
        textDecoration.includes("line-through");

      var hasItalicFontStyle = style.fontStyle === "italic";

      var hasUnderlineTextDecoration = textDecoration.includes("underline");

      var verticalAlign = style.verticalAlign;

      var textTransform = style.textTransform;
      return function (lexicalNode) {
        if (!$isTextNode(lexicalNode) && !$isInlineFormattable(lexicalNode)) {
          return lexicalNode;
        }
        if (hasBoldFontWeight && !lexicalNode.hasFormat("bold")) {
          lexicalNode.toggleFormat("bold");
        }
        if (
          hasLinethroughTextDecoration &&
          !lexicalNode.hasFormat("strikethrough")
        ) {
          lexicalNode.toggleFormat("strikethrough");
        }
        if (hasItalicFontStyle && !lexicalNode.hasFormat("italic")) {
          lexicalNode.toggleFormat("italic");
        }
        if (hasUnderlineTextDecoration && !lexicalNode.hasFormat("underline")) {
          lexicalNode.toggleFormat("underline");
        }
        if (verticalAlign === "sub" && !lexicalNode.hasFormat("subscript")) {
          lexicalNode.toggleFormat("subscript");
        }
        if (
          verticalAlign === "super" &&
          !lexicalNode.hasFormat("superscript")
        ) {
          lexicalNode.toggleFormat("superscript");
        }
        if (
          (textTransform === "lowercase" ||
            textTransform === "uppercase" ||
            textTransform === "capitalize") &&
          !lexicalNode.hasFormat(textTransform)
        ) {
          lexicalNode.toggleFormat(textTransform);
        }
        if (shouldApply && !lexicalNode.hasFormat(shouldApply)) {
          lexicalNode.toggleFormat(shouldApply);
        }
        return lexicalNode;
      };
    }

    function $caretFromPoint(point, direction) {
      var type = point.type,
        key = point.key,
        offset = point.offset;
      var node = $getNodeByKeyOrThrow(point.key);
      if (type === "text") {
        if (!$isTextNode(node)) {
          formatDevErrorMessage(
            "$caretFromPoint: Node with type " +
              node.getType() +
              " and key " +
              key +
              " that does not inherit from TextNode encountered for text point",
          );
        }
        return $getTextPointCaret(node, direction, offset);
      }
      if (!$isElementNode(node)) {
        formatDevErrorMessage(
          "$caretFromPoint: Node with type " +
            node.getType() +
            " and key " +
            key +
            " that does not inherit from ElementNode encountered for element point",
        );
      }
      return $getChildCaretAtIndex(node, point.offset, direction);
    }

    function $setPointFromCaret(point, caret) {
      var origin = caret.origin,
        direction = caret.direction;
      var isNext = direction === "next";
      if ($isTextPointCaret(caret)) {
        point.set(origin.getKey(), caret.offset, "text");
      } else if ($isSiblingCaret(caret)) {
        if ($isTextNode(origin)) {
          point.set(
            origin.getKey(),
            $getTextNodeOffset(origin, direction),
            "text",
          );
        } else {
          point.set(
            origin.getParentOrThrow().getKey(),
            origin.getIndexWithinParent() + (isNext ? 1 : 0),
            "element",
          );
        }
      } else {
        if (!($isChildCaret(caret) && $isElementNode(origin))) {
          formatDevErrorMessage("$setPointFromCaret: exhaustiveness check");
        }
        point.set(
          origin.getKey(),
          isNext ? 0 : origin.getChildrenSize(),
          "element",
        );
      }
    }

    function $setSelectionFromCaretRange(caretRange) {
      var currentSelection = $getSelection();
      var selection = $isRangeSelection(currentSelection)
        ? currentSelection
        : $createRangeSelection();
      $updateRangeSelectionFromCaretRange(selection, caretRange);
      $setSelection(selection);
      return selection;
    }

    function $updateRangeSelectionFromCaretRange(selection, caretRange) {
      $setPointFromCaret(selection.anchor, caretRange.anchor);
      $setPointFromCaret(selection.focus, caretRange.focus);
    }

    function $caretRangeFromSelection(selection) {
      var anchor = selection.anchor,
        focus = selection.focus;
      var anchorCaret = $caretFromPoint(anchor, "next");
      var focusCaret = $caretFromPoint(focus, "next");
      var direction =
        $comparePointCaretNext(anchorCaret, focusCaret) <= 0
          ? "next"
          : "previous";
      return $getCaretRange(
        $getCaretInDirection(anchorCaret, direction),
        $getCaretInDirection(focusCaret, direction),
      );
    }

    function $rewindSiblingCaret(caret) {
      var direction = caret.direction,
        origin = caret.origin;

      var rewindOrigin = $getSiblingCaret(
        origin,
        flipDirection(direction),
      ).getNodeAtCaret();
      return rewindOrigin
        ? $getSiblingCaret(rewindOrigin, direction)
        : $getChildCaret(origin.getParentOrThrow(), direction);
    }
    function $getAnchorCandidates(anchor, rootMode) {
      if (rootMode === void 0) {
        rootMode = "root";
      }

      var carets = [anchor];
      for (
        var parent = $isChildCaret(anchor)
          ? anchor.getParentCaret(rootMode)
          : anchor.getSiblingCaret();
        parent !== null;
        parent = parent.getParentCaret(rootMode)
      ) {
        carets.push($rewindSiblingCaret(parent));
      }
      return carets;
    }
    function $isCaretAttached(caret) {
      return !!caret && caret.origin.isAttached();
    }

    function $removeTextFromCaretRange(initialRange, sliceMode) {
      if (sliceMode === void 0) {
        sliceMode = "removeEmptySlices";
      }
      if (initialRange.isCollapsed()) {
        return initialRange;
      }

      var rootMode = "root";
      var nextDirection = "next";
      var sliceState = sliceMode;
      var range = $getCaretRangeInDirection(initialRange, nextDirection);

      var rangeContainer = range.anchor.origin;
      while (rangeContainer !== null && !$isRootOrShadowRoot(rangeContainer)) {
        rangeContainer = rangeContainer.getParent();
      }

      var rangeContainerChild = $isElementNode(rangeContainer)
        ? rangeContainer.getFirstChild()
        : null;
      var anchorCandidates = $getAnchorCandidates(range.anchor, rootMode);
      var focusCandidates = $getAnchorCandidates(
        range.focus.getFlipped(),
        rootMode,
      );

      var seenStart = new Set();

      var removedNodes = [];
      for (var caret of range.iterNodeCarets(rootMode)) {
        if ($isChildCaret(caret)) {
          seenStart.add(caret.origin.getKey());
        } else if ($isSiblingCaret(caret)) {
          var origin = caret.origin;
          if (!$isElementNode(origin) || seenStart.has(origin.getKey())) {
            removedNodes.push(origin);
          }
        }
      }

      var removedParents = new Set();
      for (var node of removedNodes) {
        var parent = node.getParent();

        if (parent !== null && !seenStart.has(parent.getKey())) {
          removedParents.add(parent);
        }
        $recordDeleted(node);
        $removeFromParent(node);
      }

      for (var _parent of removedParents) {
        if (
          !_parent.canBeEmpty() &&
          !$isRootOrShadowRoot(_parent) &&
          _parent.isEmpty() &&
          _parent.isAttached()
        ) {
          _parent.remove();
        }
      }

      for (var slice of range.getTextSlices()) {
        if (!slice) {
          continue;
        }
        var _origin = slice.caret.origin;
        var contentSize = _origin.getTextContentSize();
        var caretBefore = $rewindSiblingCaret(
          $getSiblingCaret(_origin, nextDirection),
        );
        var mode = _origin.getMode();
        if (
          (Math.abs(slice.distance) === contentSize &&
            sliceState === "removeEmptySlices") ||
          (mode === "token" && slice.distance !== 0)
        ) {
          $recordDeleted(_origin);
          caretBefore.remove();
        } else if (slice.distance !== 0) {
          sliceState = "removeEmptySlices";
          var nextCaret = slice.removeTextSlice();
          var sliceOrigin = slice.caret.origin;
          if (mode === "segmented") {
            var src = nextCaret.origin;
            var plainTextNode = $createTextNode(src.getTextContent())
              .setStyle(src.getStyle())
              .setFormat(src.getFormat())
              .setDetail(src.getDetail());

            $carryNodeState(src, plainTextNode);
            caretBefore.replaceOrInsert(plainTextNode);
            nextCaret = $getTextPointCaret(
              plainTextNode,
              nextDirection,
              nextCaret.offset,
            );
          }
          if (sliceOrigin.is(anchorCandidates[0].origin)) {
            anchorCandidates[0] = nextCaret;
          }
          if (sliceOrigin.is(focusCandidates[0].origin)) {
            focusCandidates[0] = nextCaret.getFlipped();
          }
        }
      }

      var anchorCandidate = $getAttachedCaret(anchorCandidates);
      var focusCandidate = $getAttachedCaret(focusCandidates);

      var mergeTargets = $getBlockMergeTargets(
        anchorCandidate,
        focusCandidate,
        seenStart,
      );
      if (mergeTargets) {
        var anchorBlock = mergeTargets[0],
          focusBlock = mergeTargets[1];

        $getChildCaret(anchorBlock, "previous").splice(
          0,
          focusBlock.getChildren(),
        );

        var _parent2 = focusBlock.getParent();
        focusBlock.remove(true);
        while (_parent2 && _parent2.isEmpty()) {
          var element = _parent2;
          _parent2 = _parent2.getParent();
          element.remove(true);
        }
      } else if (focusCandidate) {
        var _focusBlock = $getBlockFromCaret(focusCandidate);
        var focusBlockParent = _focusBlock && _focusBlock.getParent();
        var topmostShadowRoot =
          _focusBlock && _focusBlock.getParents().findLast($isShadowRootNode);
        if (
          _focusBlock &&
          focusBlockParent &&
          !$isRootNode(focusBlockParent) &&
          _focusBlock.isEmpty() &&
          seenStart.has(_focusBlock.getKey()) &&
          $getSlotNames(_focusBlock).length === 0 &&
          (!topmostShadowRoot || seenStart.has(topmostShadowRoot.getKey()))
        ) {
          _focusBlock.remove(true);
          var _parent3 = focusBlockParent;
          while (_parent3 && !$isRootNode(_parent3) && _parent3.isEmpty()) {
            var grandparent = _parent3.getParent();
            if (
              grandparent &&
              $isRootNode(grandparent) &&
              grandparent.getChildrenSize() <= 1 &&
              _parent3.canBeEmpty()
            ) {
              break;
            }
            var _element = _parent3;
            _parent3 = grandparent;
            _element.remove(true);
          }
        }
      }

      if (
        $restoreEmptyContainerParagraph(rangeContainer, rangeContainerChild) ===
          null &&
        rangeContainer !== null &&
        !rangeContainer.isAttached()
      ) {
        $restoreEmptyContainerParagraph($getRoot(), null);
      }

      var bestCandidate = $getAttachedCaret(
        [anchorCandidate, focusCandidate].concat(
          Array.from(anchorCandidates),
          Array.from(focusCandidates),
        ),
      );
      if (bestCandidate) {
        var anchor = $getCaretInDirection(
          bestCandidate,
          initialRange.direction,
        );
        return $getCollapsedCaretRange(anchor);
      }
      {
        formatDevErrorMessage(
          "$removeTextFromCaretRange: selection was lost, could not find a new anchor given candidates with keys: " +
            JSON.stringify(
              anchorCandidates.map(function (n) {
                return n.origin.__key;
              }),
            ),
        );
      }
    }

    function $getAttachedCaret(candidates) {
      var candidate = candidates.find($isCaretAttached);
      return candidate && $normalizeCaret(candidate);
    }
    function $getBlockFromCaret(caret) {
      if ($isChildCaret(caret)) {
        var origin = caret.origin;
        if (INTERNAL_$isBlock(origin)) {
          return origin;
        }
      } else {
        var parent = caret.getParentAtCaret();
        if (parent && INTERNAL_$isBlock(parent)) {
          return parent;
        }
      }
      return null;
    }

    function $getBlockMergeTargets(anchor, focus, seenStart) {
      var anchorParent = anchor && anchor.getParentAtCaret();
      var focusParent = focus && focus.getParentAtCaret();
      var common =
        anchorParent &&
        focusParent &&
        $getCommonAncestor(anchorParent, focusParent);
      if (!common || common.type !== "branch") {
        return null;
      }
      var $getBlock = function $getBlock(parent, selectedOnly) {
        var block;

        for (
          var node = parent;
          node && !node.is(common.commonAncestor);
          node = node.getParent()
        ) {
          if ($isRootOrShadowRoot(node)) {
            return;
          }
          if (
            (!selectedOnly || seenStart.has(node.__key)) &&
            INTERNAL_$isBlock(node)
          ) {
            block = node;
          }
        }
        return block;
      };
      var anchorBlock = $getBlock(anchorParent, false);
      var focusBlock = anchorBlock && $getBlock(focusParent, true);

      return anchorBlock && focusBlock && $getSlotNames(focusBlock).length === 0
        ? [anchorBlock, focusBlock]
        : null;
    }

    function $getDeepestChildOrSelf(initialCaret) {
      var caret = initialCaret;
      while ($isChildCaret(caret)) {
        var adjacent = $getAdjacentChildCaret(caret);
        if (!$isChildCaret(adjacent)) {
          break;
        }
        caret = adjacent;
      }
      return caret;
    }

    function $normalizeCaret(initialCaret) {
      var caret = $getDeepestChildOrSelf(initialCaret.getLatest());
      var direction = caret.direction;
      if ($isTextNode(caret.origin)) {
        return $isTextPointCaret(caret)
          ? caret
          : $getTextPointCaret(caret.origin, direction, direction);
      }
      var adj = caret.getAdjacentCaret();
      return $isSiblingCaret(adj) && $isTextNode(adj.origin)
        ? $getTextPointCaret(adj.origin, direction, flipDirection(direction))
        : caret;
    }

    function $isExtendableTextPointCaret(caret) {
      return (
        $isTextPointCaret(caret) &&
        caret.offset !== $getTextNodeOffset(caret.origin, caret.direction)
      );
    }

    function $getCaretRangeInDirection(range, direction) {
      if (range.direction === direction) {
        return range;
      }
      return $getCaretRange(
        $getCaretInDirection(range.focus, direction),
        $getCaretInDirection(range.anchor, direction),
      );
    }

    function $getChildCaretAtIndex(parent, index, direction) {
      var size = parent.getChildrenSize();
      var offset = index > 0 ? Math.min(Math.ceil(index), size) : 0;
      var originIndex = offset - (direction === "next" ? 1 : 0);
      var origin =
        originIndex < 0 || originIndex >= size
          ? null
          : parent.getChildAtIndex(originIndex);
      return origin === null
        ? $getChildCaret(parent, direction)
        : $getSiblingCaret(origin, direction);
    }

    function $getAdjacentSiblingOrParentSiblingCaret(startCaret, rootMode) {
      if (rootMode === void 0) {
        rootMode = "root";
      }
      var depthDiff = 0;
      var caret = startCaret;
      var nextCaret = $getAdjacentChildCaret(caret);
      while (nextCaret === null) {
        depthDiff--;
        nextCaret = caret.getParentCaret(rootMode);
        if (!nextCaret) {
          return null;
        }
        caret = nextCaret;
        nextCaret = $getAdjacentChildCaret(caret);
      }
      return nextCaret && [nextCaret, depthDiff];
    }
    function $splitTextPointCaret(textPointCaret) {
      var origin = textPointCaret.origin,
        offset = textPointCaret.offset,
        direction = textPointCaret.direction;
      if (offset === $getTextNodeOffset(origin, direction)) {
        return textPointCaret.getSiblingCaret();
      } else if (
        offset === $getTextNodeOffset(origin, flipDirection(direction))
      ) {
        return $rewindSiblingCaret(textPointCaret.getSiblingCaret());
      }
      var _origin$splitText = origin.splitText(offset),
        textNode = _origin$splitText[0];
      if (!$isTextNode(textNode)) {
        formatDevErrorMessage(
          "$splitTextPointCaret: splitText must return at least one TextNode",
        );
      }
      return $getCaretInDirection(
        $getSiblingCaret(textNode, "next"),
        direction,
      );
    }

    function $getTextPointCaretSliceForNode(slices, node) {
      for (var slice of slices) {
        if (slice !== null && slice.caret.origin.is(node)) {
          return slice;
        }
      }
    }

    function $splitTextPointCaretSlice(slice, selection) {
      if (selection === void 0) {
        selection = null;
      }
      var origin = slice.caret.origin;
      var _slice$getSliceIndice = slice.getSliceIndices(),
        start = _slice$getSliceIndice[0],
        end = _slice$getSliceIndice[1];
      if (start === end) {
        return null;
      }
      if (start === 0 && end === origin.getTextContentSize()) {
        return origin;
      }
      var parent = origin.getParent();

      var index =
        selection && parent && $selectionTouchesElement(selection, parent)
          ? origin.getIndexWithinParent()
          : -1;

      var points = selection
        ? [selection.anchor, selection.focus].map(function (point) {
            return [
              point,
              point.key === origin.__key && point.type === "text"
                ? point.offset - start
                : parent !== null &&
                    point.key === parent.__key &&
                    point.offset === index
                  ? 0
                  : null,
            ];
          })
        : [];
      var splitNodes = origin.splitText(start, end);
      var node = splitNodes[start === 0 ? 0 : 1];
      if (parent && selection && selection !== $getSelection()) {
        $updateElementSelectionOnCreateDeleteNode(
          selection,
          parent,
          index,
          splitNodes.length - 1,
        );
      }
      for (var _ref64 of points) {
        var point = _ref64[0];
        var offset = _ref64[1];
        if (offset !== null) {
          point.set(node.__key, offset, "text");
        }
      }
      return node;
    }
    function $alwaysSplit(_node, _edge) {
      return true;
    }

    function $splitAtPointCaretNext(pointCaret, _temp) {
      var _ref65 = _temp === void 0 ? {} : _temp,
        _ref65$$copyElementNo = _ref65.$copyElementNode,
        $copyElementNode =
          _ref65$$copyElementNo === void 0 ? $copyNode : _ref65$$copyElementNo,
        _ref65$$splitTextPoin = _ref65.$splitTextPointCaretNext,
        $splitTextPointCaretNext =
          _ref65$$splitTextPoin === void 0
            ? $splitTextPointCaret
            : _ref65$$splitTextPoin,
        _ref65$rootMode = _ref65.rootMode,
        rootMode = _ref65$rootMode === void 0 ? "shadowRoot" : _ref65$rootMode,
        _ref65$$shouldSplit = _ref65.$shouldSplit,
        $shouldSplit =
          _ref65$$shouldSplit === void 0 ? $alwaysSplit : _ref65$$shouldSplit,
        _ref65$removeEmptyDes = _ref65.removeEmptyDestination,
        removeEmptyDestination =
          _ref65$removeEmptyDes === void 0 ? false : _ref65$removeEmptyDes;
      if ($isTextPointCaret(pointCaret)) {
        return $splitTextPointCaretNext(pointCaret);
      }
      var parentCaret = pointCaret.getParentCaret(rootMode);
      if (parentCaret) {
        var origin = parentCaret.origin;
        if ($isChildCaret(pointCaret)) {
          var beforeParentCaret = $rewindSiblingCaret(parentCaret);
          if (removeEmptyDestination && origin.isEmpty()) {
            origin.remove();
            return beforeParentCaret;
          }
          if (!(origin.canBeEmpty() && $shouldSplit(origin, "first"))) {
            return beforeParentCaret;
          }
        }
        var siblings = $getAdjacentNodes(pointCaret);
        if (
          siblings.length > 0 ||
          (!removeEmptyDestination &&
            origin.canBeEmpty() &&
            $shouldSplit(origin, "last"))
        ) {
          parentCaret.insert($copyElementNode(origin).splice(0, 0, siblings));
        }
      }
      return parentCaret;
    }

    function $insertNodeToNearestRootAtCaret(node, caret, options) {
      var insertCaret = $getCaretInDirection(caret, "next");

      if ($isTextPointCaret(insertCaret)) {
        if (insertCaret.offset === 0) {
          insertCaret = $getSiblingCaret(
            insertCaret.origin,
            "previous",
          ).getFlipped();
        } else if (
          insertCaret.offset === insertCaret.origin.getTextContentSize()
        ) {
          insertCaret = $getSiblingCaret(insertCaret.origin, "next");
        }
      }

      if (insertCaret.origin.is(node)) {
        if (!$isSiblingCaret(insertCaret)) {
          formatDevErrorMessage(
            "$insertNodeToNearestRootAtCaret node " +
              node.getKey() +
              " of type " +
              node.getType() +
              " can not be inserted into itself",
          );
        }
        insertCaret = $rewindSiblingCaret(insertCaret);
      }

      if (
        node.is(insertCaret.getNodeAtCaret()) ||
        node.is(insertCaret.getFlipped().getNodeAtCaret())
      ) {
        node.remove(true);
      }
      var stopsAtContainers =
        options === undefined ||
        options.rootMode === undefined ||
        options.rootMode === "shadowRoot";
      for (
        var nextCaret = insertCaret;
        nextCaret;
        nextCaret = $splitAtPointCaretNext(nextCaret, options)
      ) {
        insertCaret = nextCaret;

        if (
          stopsAtContainers &&
          !$isTextPointCaret(insertCaret) &&
          $isBlockContainer(
            $isChildCaret(insertCaret)
              ? insertCaret.origin
              : insertCaret.origin.getParent(),
          )
        ) {
          break;
        }
      }
      if (!!$isTextPointCaret(insertCaret)) {
        formatDevErrorMessage(
          "$insertNodeToNearestRootAtCaret: An unattached TextNode can not be split",
        );
      }
      insertCaret.insert(
        node.isInline() ? $createParagraphNode().append(node) : node,
      );
      return $getCaretInDirection(
        $getSiblingCaret(node.getLatest(), "next"),
        caret.direction,
      );
    }

    function $isBlockFullySelected(blockNode, selectionOrRange) {
      var range = $getCaretRangeInDirection(
        $isRangeSelection(selectionOrRange)
          ? $caretRangeFromSelection(selectionOrRange)
          : selectionOrRange,
        "next",
      );

      var anchorFrame = $getSlotFrame(range.anchor.origin);
      var blockFrame = $getSlotFrame(blockNode.getLatest());
      if (
        anchorFrame === null ? blockFrame !== null : !anchorFrame.is(blockFrame)
      ) {
        return false;
      }
      var blockStart = $normalizeCaret($getChildCaret(blockNode, "next"));
      var blockEnd = $getCaretInDirection(
        $normalizeCaret($getChildCaret(blockNode, "previous")),
        "next",
      );
      return (
        $comparePointCaretNext(range.anchor, blockStart) <= 0 &&
        $comparePointCaretNext(range.focus, blockEnd) >= 0
      );
    }
    var _ParagraphNode = (function (_ElementNode2) {
      function ParagraphNode() {
        return _ElementNode2.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(ParagraphNode, _ElementNode2);
      var _proto11 = ParagraphNode.prototype;
      _proto11.$config = function $config() {
        return this.config("paragraph", {
          children: "inline",
          extends: _ElementNode4,
          generated: GENERATED_PARAGRAPH,
          importDOM: {
            p: function p() {
              return {
                conversion: $convertParagraphElement,
                priority: 0,
              };
            },
          },
        });
      };
      _proto11.createDOM = function createDOM(config) {
        var dom = $getDocument().createElement("p");
        var classNames = getCachedClassNameArray(config.theme, "paragraph");
        if (classNames !== undefined) {
          var domClassList = dom.classList;
          domClassList.add.apply(domClassList, Array.from(classNames));
        }
        return dom;
      };
      _proto11.updateDOM = function updateDOM(prevNode, dom, config) {
        return false;
      };
      _proto11.exportDOM = function exportDOM(editor) {
        var _ElementNode2$prototy = _ElementNode2.prototype.exportDOM.call(
            this,
            editor,
          ),
          element = _ElementNode2$prototy.element;
        if (isHTMLElement(element)) {
          if (this.isEmpty()) {
            element.append($getDocument().createElement("br"));
          }
          var formatType = this.getFormatType();
          if (formatType) {
            element.style.textAlign = formatType;
          }
        }
        return {
          element: element,
        };
      };
      _proto11.exportJSON = function exportJSON(compact) {
        if (compact === void 0) {
          compact = false;
        }
        var json = _ElementNode2.prototype.exportJSON.call(this, compact);

        if (json.textFormat === undefined || json.textStyle === undefined) {
          var firstTextNode = this.getChildren().find($isTextNode);
          var textFormat = firstTextNode
            ? firstTextNode.getFormat()
            : this.getTextFormat();
          var textStyle = firstTextNode
            ? firstTextNode.getStyle()
            : this.getTextStyle();
          if (!compact || textFormat !== 0) {
            json.textFormat = textFormat;
          }
          if (!compact || textStyle !== "") {
            json.textStyle = textStyle;
          }
        }
        return json;
      };
      _proto11.extractWithChild = function extractWithChild(
        child,
        selection,
        destination,
      ) {
        if (!$isRangeSelection(selection)) {
          return false;
        }

        if (
          this.getFormatType() === "" &&
          this.getIndent() === 0 &&
          this.getStyle() === ""
        ) {
          return false;
        }

        if ($isBlockFullySelected(this, selection)) {
          var textContent = this.getTextContent();
          return (
            textContent !== "" && selection.getTextContent() === textContent
          );
        }
        return false;
      };
      _proto11.insertNewAfter = function insertNewAfter(
        rangeSelection,
        restoreSelection,
      ) {
        var newElement = $createParagraphNode();
        newElement.setTextFormat(rangeSelection.format);
        newElement.setTextStyle(rangeSelection.style);
        var direction = this.getDirection();
        newElement.setDirection(direction);
        newElement.setFormat(this.getFormatType());
        newElement.setStyle(this.getStyle());
        this.insertAfter(newElement, restoreSelection);
        return newElement;
      };
      _proto11.collapseAtStart = function collapseAtStart() {
        if (
          this.getChildren().every(function (node) {
            return $isTextNode(node) && !/\S/.test(node.getTextContent());
          })
        ) {
          var nextSibling = this.getNextSibling();
          if (nextSibling !== null) {
            this.selectNext();
            this.remove();
            return true;
          }
          var prevSibling = this.getPreviousSibling();
          if (prevSibling !== null) {
            this.selectPrevious();
            this.remove();
            return true;
          }
        }
        return false;
      };
      return ParagraphNode;
    })(_ElementNode4);

    function $convertParagraphElement(element) {
      var node = $createParagraphNode();
      $setFormatFromDOM(node, element);
      setNodeIndentFromDOM(element, node);

      if (node.getFormatType() === "") {
        var align = element.getAttribute("align");
        if (align) {
          if (align && align in ELEMENT_TYPE_TO_FORMAT) {
            node.setFormat(align);
          }
        }
      }
      $setDirectionFromDOM(node, element);
      return {
        node: node,
      };
    }

    function $createParagraphNode() {
      return $applyNodeReplacement(new _ParagraphNode());
    }

    function $isParagraphNode(node) {
      return node instanceof _ParagraphNode;
    }

    var tabNodeSchema = nodeSchema()({
      detail: withAccessors(numberValue(IS_UNMERGEABLE), {
        getter: {
          field: "__detail",
        },
        setter: null,
      }),
      mode: withAccessors(enumValue(["normal"]), {
        getter: {
          field: "__mode",

          getterTable: {
            0: "normal",
          },
        },
        setter: null,
      }),
      text: withAccessors(stringValue("\t"), {
        getter: {
          field: "__text",
          method: "getTextContent",
        },
        setter: null,
      }),
    });
    var _TabNode = (function (_TextNode) {
      function TabNode(key) {
        var _this5;
        if (key === void 0) {
          key = undefined;
        }
        _this5 = _TextNode.call(this, "\t", key) || this;
        _this5.__detail = IS_UNMERGEABLE;
        return _this5;
      }
      babelHelpers.inheritsLoose(TabNode, _TextNode);
      var _proto12 = TabNode.prototype;
      _proto12.$config = function $config() {
        return this.config("tab", {
          extends: _TextNode2,
          generated: GENERATED_TAB,
          json: tabNodeSchema,
        });
      };
      _proto12.createDOM = function createDOM(config) {
        var dom = _TextNode.prototype.createDOM.call(this, config);
        var classNames = getCachedClassNameArray(config.theme, "tab");
        if (classNames !== undefined) {
          var domClassList = dom.classList;
          domClassList.add.apply(domClassList, Array.from(classNames));
        }
        return dom;
      };
      _proto12.setTextContent = function setTextContent(_text) {
        return _TextNode.prototype.setTextContent.call(this, "\t");
      };
      _proto12.spliceText = function spliceText(
        offset,
        delCount,
        newText,
        moveSelection,
      ) {
        if (
          !(
            (newText === "" && delCount === 0) ||
            (newText === "\t" && delCount === 1)
          )
        ) {
          formatDevErrorMessage("TabNode does not support spliceText");
        }
        return this;
      };
      _proto12.setDetail = function setDetail(detail) {
        if (!(detail === IS_UNMERGEABLE)) {
          formatDevErrorMessage("TabNode does not support setDetail");
        }
        return this;
      };
      _proto12.setMode = function setMode(type) {
        if (!(type === "normal")) {
          formatDevErrorMessage("TabNode does not support setMode");
        }
        return this;
      };
      _proto12.canInsertTextBefore = function canInsertTextBefore() {
        return false;
      };
      _proto12.canInsertTextAfter = function canInsertTextAfter() {
        return false;
      };
      return TabNode;
    })(_TextNode2);

    function $createTabNode() {
      return $applyNodeReplacement(new _TabNode());
    }

    function $isTabNode(node) {
      return node instanceof _TabNode;
    }

    var pendingNodeToClone = null;
    function setPendingNodeToClone(pendingNode) {
      pendingNodeToClone = pendingNode;
    }
    function getPendingNodeToClone() {
      var node = pendingNodeToClone;
      pendingNodeToClone = null;
      return node;
    }

    var INTERNAL_SKIP_AFTER_CLONE_FROM = Symbol(
      "INTERNAL_SKIP_AFTER_CLONE_FROM",
    );
    var keyCounter = 1;

    function resetRandomKey() {
      keyCounter = 1;
    }
    function generateRandomKey() {
      return "" + keyCounter++;
    }

    function getRegisteredNodeOrThrow(editor, nodeType) {
      var registeredNode = getRegisteredNode(editor, nodeType);
      if (registeredNode === undefined) {
        {
          formatDevErrorMessage(
            "registeredNode: Type " + nodeType + " not found",
          );
        }
      }
      return registeredNode;
    }

    function getRegisteredNode(editor, nodeType) {
      return editor._nodes.get(nodeType);
    }

    var scheduleMicroTask =
      typeof queueMicrotask === "function"
        ? queueMicrotask
        : function (fn) {
            Promise.resolve().then(fn);
          };

    function $isSelectionCapturedInDecoratorInput(
      anchorDOM,
      preResolvedActiveElement,
    ) {
      var activeElement =
        preResolvedActiveElement !== undefined
          ? preResolvedActiveElement
          : (function () {
              var root = anchorDOM.getRootNode();
              return isDOMDocumentNode(root) || isDOMShadowRoot(root)
                ? getActiveElementDeep(root)
                : null;
            })();
      if (!isHTMLElement(activeElement)) {
        return false;
      }

      if (activeElement.hasAttribute("data-lexical-slot")) {
        return false;
      }
      var nearestNode = $getNearestNodeFromDOMNode(activeElement);
      var nodeName = activeElement.nodeName;
      return (
        $isLexicalNode(nearestNode) &&
        (nodeName === "INPUT" ||
          nodeName === "TEXTAREA" ||
          (activeElement.contentEditable === "true" &&
            getEditorPropertyFromDOMNode(activeElement) == null))
      );
    }

    function $isEventFromEmbeddedInput(event) {
      var target = event === null ? null : getComposedEventTarget(event);
      return isDOMNode(target) && $isSelectionCapturedInDecoratorInput(target);
    }

    var isSelectionCapturedInDecoratorInput =
      $isSelectionCapturedInDecoratorInput;

    function isSelectionWithinEditor(editor, anchorDOM, focusDOM) {
      var rootElement = editor.getRootElement();
      if (!rootElement) {
        return false;
      }
      try {
        if (
          !anchorDOM ||
          !rootElement.contains(anchorDOM) ||
          !rootElement.contains(focusDOM)
        ) {
          return false;
        }
      } catch (_error) {
        return false;
      }
      return (
        getNearestEditorFromDOMNode(anchorDOM) === editor &&
        editor.read("latest", function () {
          return !$isSelectionCapturedInDecoratorInput(anchorDOM);
        })
      );
    }

    function isLexicalEditor(editor) {
      return editor instanceof _LexicalEditor;
    }

    function getNearestEditorFromDOMNode(node) {
      var currentNode = node;
      while (currentNode != null) {
        var editor = getEditorPropertyFromDOMNode(currentNode);
        if (isLexicalEditor(editor)) {
          return editor;
        }
        currentNode = getParentElement(currentNode);
      }
      return null;
    }

    function getEditorPropertyFromDOMNode(node) {
      return node ? node.__lexicalEditor : null;
    }

    function isEditorFocusHost(editor, rootElement, element) {
      return (
        element === rootElement ||
        (element !== null &&
          rootElement.contains(element) &&
          getEditorPropertyFromDOMNode(element) === editor)
      );
    }

    function getTextDirection(text) {
      var strong = STRONG_DIRECTION_REGEX.exec(text);
      if (strong === null) {
        return null;
      }
      return RTL_REGEX.test(strong[0]) ? "rtl" : "ltr";
    }

    function $isTokenOrTab(node) {
      return $isTabNode(node) || node.isToken();
    }

    function $isTokenOrSegmented(node) {
      return $isTokenOrTab(node) || node.isSegmented();
    }

    function isDOMTextNode(node) {
      return isDOMNode(node) && node.nodeType === DOM_TEXT_TYPE;
    }

    function isDOMDocumentNode(node) {
      return isDOMNode(node) && node.nodeType === DOM_DOCUMENT_TYPE;
    }

    function getDOMTextNode(element) {
      var node = element;
      while (node != null) {
        if (isDOMTextNode(node)) {
          return node;
        }
        node = node.firstChild;
      }
      return null;
    }

    function toggleTextFormatType(format, type, alignWithFormat) {
      var activeFormat = TEXT_TYPE_TO_FORMAT[type];
      if (
        alignWithFormat !== null &&
        (format & activeFormat) === (alignWithFormat & activeFormat)
      ) {
        return format;
      }
      var newFormat = format ^ activeFormat;
      if (type === "subscript") {
        newFormat &= ~TEXT_TYPE_TO_FORMAT.superscript;
      } else if (type === "superscript") {
        newFormat &= ~TEXT_TYPE_TO_FORMAT.subscript;
      } else if (type === "lowercase") {
        newFormat &= ~TEXT_TYPE_TO_FORMAT.uppercase;
        newFormat &= ~TEXT_TYPE_TO_FORMAT.capitalize;
      } else if (type === "uppercase") {
        newFormat &= ~TEXT_TYPE_TO_FORMAT.lowercase;
        newFormat &= ~TEXT_TYPE_TO_FORMAT.capitalize;
      } else if (type === "capitalize") {
        newFormat &= ~TEXT_TYPE_TO_FORMAT.lowercase;
        newFormat &= ~TEXT_TYPE_TO_FORMAT.uppercase;
      }
      return newFormat;
    }

    function $isLeafNode(node) {
      return (
        $isTextNode(node) || $isLineBreakNode(node) || $isDecoratorNode(node)
      );
    }
    function $setNodeKey(node, existingKey) {
      var pendingNode = getPendingNodeToClone();
      existingKey = existingKey || (pendingNode && pendingNode.__key);
      if (existingKey != null) {
        {
          errorOnNodeKeyConstructorMismatch(node, existingKey, pendingNode);
        }
        node.__key = existingKey;
        return;
      }
      errorOnReadOnly();
      errorOnInfiniteTransforms();
      var editor = getActiveEditor();
      var editorState = getActiveEditorState();
      var key = generateRandomKey();
      editorState._nodeMap.set(key, node);

      if ($isElementNode(node)) {
        editor._dirtyElements.set(key, true);
      } else {
        editor._dirtyLeaves.add(key);
      }
      editor._cloneNotNeeded.set(key, node);

      if (editor._dirtyType === NO_DIRTY_NODES) {
        editor._dirtyType = HAS_DIRTY_NODES;
      }
      node.__key = key;
    }
    function errorOnNodeKeyConstructorMismatch(node, existingKey, pendingNode) {
      var editorState = internalGetActiveEditorState();
      if (!editorState) {
        return;
      }
      var existingNode = editorState._nodeMap.get(existingKey);
      if (pendingNode) {
        if (!(existingKey === pendingNode.__key)) {
          formatDevErrorMessage(
            "Lexical node with constructor " +
              node.constructor.name +
              " (type " +
              node.getType() +
              ") has an incorrect clone implementation, got " +
              String(existingKey) +
              " for nodeKey when expecting " +
              pendingNode.__key,
          );
        }
      }
      if (existingNode && existingNode.constructor !== node.constructor) {
        if (node.constructor.name !== existingNode.constructor.name) {
          {
            formatDevErrorMessage(
              "Lexical node with constructor " +
                node.constructor.name +
                " attempted to re-use key from node in active editor state with constructor " +
                existingNode.constructor.name +
                ". Keys must not be re-used when the type is changed.",
            );
          }
        } else {
          {
            formatDevErrorMessage(
              "Lexical node with constructor " +
                node.constructor.name +
                " attempted to re-use key from node in active editor state with different constructor with the same name (possibly due to invalid Hot Module Replacement). Keys must not be re-used when the type is changed.",
            );
          }
        }
      }
    }
    function internalMarkParentElementsAsDirty(
      parentKey,
      nodeMap,
      dirtyElements,
    ) {
      var nextParentKey = parentKey;
      while (nextParentKey !== null) {
        if (dirtyElements.has(nextParentKey)) {
          return;
        }
        var node = nodeMap.get(nextParentKey);
        if (node === undefined) {
          break;
        }
        dirtyElements.set(nextParentKey, false);

        nextParentKey =
          node.__parent !== null
            ? node.__parent
            : $isSlotChild(node)
              ? node.__slotHost
              : null;
      }
    }

    function $markSlotsUsed() {
      getActiveEditor()._slotsUsed = true;
      getActiveEditorState()._slotsUsed = true;
    }

    function $removeFromParent(node) {
      $detachNode(node.getParent() === null ? node : node.getWritable());
    }

    var removeFromParent = $removeFromParent;

    function internalMarkNodeAsDirty(node) {
      errorOnInfiniteTransforms();
      if (!!$isEphemeral(node)) {
        formatDevErrorMessage(
          "internalMarkNodeAsDirty: Ephemeral nodes must not be marked as dirty (key " +
            node.__key +
            " type " +
            node.__type +
            ")",
        );
      }

      var parent =
        node.__parent !== null
          ? node.__parent
          : $isSlotChild(node)
            ? node.__slotHost
            : null;
      var editorState = getActiveEditorState();
      var editor = getActiveEditor();
      var nodeMap = editorState._nodeMap;
      var dirtyElements = editor._dirtyElements;
      if (parent !== null) {
        internalMarkParentElementsAsDirty(parent, nodeMap, dirtyElements);
      }
      var key = node.__key;

      if (editor._dirtyType === NO_DIRTY_NODES) {
        editor._dirtyType = HAS_DIRTY_NODES;
      }
      if ($isElementNode(node)) {
        dirtyElements.set(key, true);
      } else {
        editor._dirtyLeaves.add(key);
      }
    }
    function internalMarkSiblingsAsDirty(node) {
      var previousNode = node.getPreviousSibling();
      var nextNode = node.getNextSibling();
      if (previousNode !== null) {
        internalMarkNodeAsDirty(previousNode);
      }
      if (nextNode !== null) {
        internalMarkNodeAsDirty(nextNode);
      }
    }

    function $setCompositionKey(compositionKey) {
      errorOnReadOnly();
      var editor = getActiveEditor();
      var previousCompositionKey = editor._compositionKey;
      if (compositionKey !== previousCompositionKey) {
        editor._compositionKey = compositionKey;
        editor._compositionMergeHeld = null;
        if (previousCompositionKey !== null) {
          var node = $getNodeByKey(previousCompositionKey);
          if (node !== null) {
            node.getWritable();
          }
        }
        if (compositionKey !== null) {
          var _node0 = $getNodeByKey(compositionKey);
          if (_node0 !== null) {
            _node0.getWritable();
          }
        }
      }
    }
    function $getCompositionKey() {
      if (isCurrentlyReadOnlyMode()) {
        return null;
      }
      var editor = getActiveEditor();
      return editor._compositionKey;
    }

    function $isEmptyCompositionTarget(node) {
      return (
        !IS_IOS &&
        (IS_SAFARI || IS_APPLE_WEBKIT) &&
        node.__text === "" &&
        node.__key === getActiveEditor()._compositionKey
      );
    }

    function $getNodeByKey(key, _editorState) {
      var editorState = _editorState || getActiveEditorState();
      var node = editorState._nodeMap.get(key);
      if (node === undefined) {
        return null;
      }
      return node;
    }

    function $getNodeFromDOMNode(dom, editorState) {
      var editor = getActiveEditor();
      var key = getNodeKeyFromDOMNode(dom, editor);
      if (key !== undefined) {
        return $getNodeByKey(key, editorState);
      }
      return null;
    }
    function setNodeKeyOnDOMNode(dom, editor, key) {
      var prop = "__lexicalKey_" + editor._key;
      dom[prop] = key;
    }
    function clearNodeKeyOnDOMNode(dom, editor) {
      var prop = "__lexicalKey_" + editor._key;
      delete dom[prop];
    }
    function getNodeKeyFromDOMNode(dom, editor) {
      var prop = "__lexicalKey_" + editor._key;
      return dom[prop];
    }

    function $getNearestNodeFromDOMNode(startingDOM, editorState) {
      var dom = startingDOM;
      while (dom != null) {
        var node = $getNodeFromDOMNode(dom, editorState);
        if (node !== null) {
          return node;
        }
        dom = getParentElement(dom);
      }
      return null;
    }
    function cloneDecorators(editor) {
      var currentDecorators = editor._decorators;
      var pendingDecorators = Object.assign({}, currentDecorators);
      editor._pendingDecorators = pendingDecorators;
      return pendingDecorators;
    }
    function getEditorStateTextContent(editorState, editor) {
      return editor.read(editorState, function () {
        return $getRoot().getTextContent();
      });
    }
    function markNodesWithTypesAsDirty(editor, types) {
      var cachedMap = getCachedTypeToNodeMap(editor.getEditorState());
      var dirtyNodeMaps = [];
      for (var type of types) {
        var nodeMap = cachedMap.get(type);
        if (nodeMap) {
          dirtyNodeMaps.push(nodeMap);
        }
      }

      if (dirtyNodeMaps.length === 0) {
        return;
      }
      editor.update(
        function () {
          for (var _nodeMap of dirtyNodeMaps) {
            for (var nodeKey of _nodeMap.keys()) {
              var latest = $getNodeByKey(nodeKey);
              if (latest) {
                latest.markDirty();
              }
            }
          }
        },
        editor._pendingEditorState === null
          ? {
              tag: HISTORY_MERGE_TAG,
            }
          : undefined,
      );
    }

    function $getRoot() {
      return internalGetRoot(getActiveEditorState());
    }

    function $restoreEmptyContainerParagraph(container, removedChild) {
      if (
        !$isRootOrShadowRoot(container) ||
        !container.isAttached() ||
        ($isRootNode(container)
          ? container.getChildrenSize() !== 0
          : !container.isEmpty()) ||
        !(
          $isRootNode(container) ||
          (removedChild !== null && INTERNAL_$isBlock(removedChild))
        )
      ) {
        return null;
      }
      var paragraph = $createParagraphNode();
      container.append(paragraph);
      return paragraph;
    }
    function internalGetRoot(editorState) {
      return editorState._nodeMap.get("root");
    }

    function $setSelection(selection) {
      errorOnReadOnly();
      var editorState = getActiveEditorState();
      if (selection !== null) {
        {
          if (Object.isFrozen(selection)) {
            {
              formatDevErrorMessage(
                "$setSelection called on frozen selection object. Ensure selection is cloned before passing in.",
              );
            }
          }
        }
        selection.dirty = true;
        selection.setCachedNodes(null);

        if ($isRangeSelection(selection) && getActiveEditor()._slotsUsed) {
          $clampRangeSelectionToSlotFrame(selection);
        }
      }
      editorState._selection = selection;
    }

    function $flushMutations(rerenderText) {
      errorOnReadOnly();
      var editor = getActiveEditor();
      flushRootMutations(editor, rerenderText);
    }
    function $getNodeFromDOM(dom) {
      var editor = getActiveEditor();
      var nodeKey = getNodeKeyFromDOMTree(dom, editor);
      if (nodeKey === null) {
        return null;
      }
      return $getNodeByKey(nodeKey);
    }
    function getNodeKeyFromDOMTree(dom, editor) {
      var node = dom;
      while (node != null) {
        var key = getNodeKeyFromDOMNode(node, editor);
        if (key !== undefined) {
          return key;
        }
        node = getParentElement(node);
      }
      return null;
    }

    function doesContainSurrogatePair(str) {
      return /[\uD800-\uDBFF][\uDC00-\uDFFF]/g.test(str);
    }
    function getEditorsToPropagate(editor) {
      var editorsToPropagate = [];
      for (
        var currentEditor = editor;
        currentEditor !== null;
        currentEditor = currentEditor._parentEditor
      ) {
        editorsToPropagate.push(currentEditor);
      }
      return editorsToPropagate;
    }
    var serverUIDCounter = 0;

    function createUID() {
      if (!CAN_USE_DOM) {
        return "s" + (++serverUIDCounter).toString(36);
      }
      return Math.random()
        .toString(36)
        .replace(/[^a-z]+/g, "")
        .substring(0, 5);
    }
    function getAnchorTextFromDOM(anchorNode) {
      return isDOMTextNode(anchorNode) ? anchorNode.nodeValue : null;
    }
    function $updateSelectedTextFromDOM(isCompositionEnd, editor, data) {
      var domSelection = getDOMSelection(getWindow(editor));
      if (domSelection === null) {
        return;
      }
      var points = getDOMSelectionPoints(domSelection, editor._rootElement);
      var anchorNode = points.anchorNode;
      var anchorOffset = points.anchorOffset,
        focusOffset = points.focusOffset;
      if (anchorNode !== null) {
        var textContent = getAnchorTextFromDOM(anchorNode);
        var node = $getNearestNodeFromDOMNode(anchorNode);
        if (textContent !== null && $isTextNode(node)) {
          if (
            (textContent === COMPOSITION_SUFFIX ||
              textContent === COMPOSITION_START_CHAR) &&
            data
          ) {
            var offset = data.length;
            textContent = data;
            anchorOffset = offset;
            focusOffset = offset;
          }
          if (textContent !== null) {
            $updateTextNodeFromDOMContent(
              node,
              textContent,
              anchorOffset,
              focusOffset,
              isCompositionEnd,
            );
          }
        }
      }
    }
    function $updateTextNodeFromDOMContent(
      textNode,
      textContent,
      anchorOffset,
      focusOffset,
      compositionEnd,
    ) {
      var node = textNode;
      if (node.isAttached() && (compositionEnd || !node.isDirty())) {
        var isComposing = node.isComposing();
        var isSafariComposition = !IS_IOS && (IS_SAFARI || IS_APPLE_WEBKIT);
        if (node.isToken() && isComposing) {
          return;
        }
        var normalizedTextContent = textContent;
        if (isComposing || compositionEnd) {
          if (
            textContent.endsWith(COMPOSITION_SUFFIX) &&
            (!isSafariComposition || textContent !== node.getTextContent())
          ) {
            normalizedTextContent = textContent.slice(
              0,
              -COMPOSITION_SUFFIX.length,
            );
          }
          if (compositionEnd && !isSafariComposition) {
            var char = COMPOSITION_START_CHAR;
            var index;
            while ((index = normalizedTextContent.indexOf(char)) !== -1) {
              normalizedTextContent =
                normalizedTextContent.slice(0, index) +
                normalizedTextContent.slice(index + char.length);
              if (anchorOffset !== null && anchorOffset > index) {
                anchorOffset = Math.max(index, anchorOffset - char.length);
              }
              if (focusOffset !== null && focusOffset > index) {
                focusOffset = Math.max(index, focusOffset - char.length);
              }
            }
          }
        }
        var prevTextContent = node.getTextContent();
        if (compositionEnd || normalizedTextContent !== prevTextContent) {
          var selection = $getSelection();
          if (normalizedTextContent === "") {
            if (isComposing && !compositionEnd && isSafariComposition) {
              $setTextContentWithSelection(node, "", selection);
              return;
            }
            $setCompositionKey(null);
            if (!IS_SAFARI && !IS_IOS && !IS_APPLE_WEBKIT) {
              var editor = getActiveEditor();
              $setTextContentWithSelection(node, "", selection);
              setTimeout(function () {
                editor.update(function () {
                  if (node.isAttached() && node.getTextContent() === "") {
                    node.remove();
                  }
                });
              }, 20);
            } else {
              node.remove();
            }
            return;
          }
          var parent = node.getParent();
          var prevSelection = $getPreviousSelection();
          var prevTextContentSize = node.getTextContentSize();
          var compositionKey = $getCompositionKey();
          var nodeKey = node.getKey();
          if (
            (node.isToken() && !isComposing) ||
            (compositionKey !== null &&
              nodeKey === compositionKey &&
              !isComposing) ||
            ($isRangeSelection(prevSelection) &&
              ((parent !== null &&
                !parent.canInsertTextBefore() &&
                prevSelection.anchor.offset === 0) ||
                (prevSelection.anchor.key === textNode.__key &&
                  prevSelection.anchor.offset === 0 &&
                  !node.canInsertTextBefore() &&
                  !isComposing) ||
                (prevSelection.focus.key === textNode.__key &&
                  prevSelection.focus.offset === prevTextContentSize &&
                  !node.canInsertTextAfter() &&
                  !isComposing)))
          ) {
            node.markDirty();
            return;
          }
          if (
            !$isRangeSelection(selection) ||
            anchorOffset === null ||
            focusOffset === null
          ) {
            $setTextContentWithSelection(
              node,
              normalizedTextContent,
              selection,
            );
            return;
          }
          selection.setTextNodeRange(node, anchorOffset, node, focusOffset);
          if (node.isSegmented()) {
            var originalTextContent = node.getTextContent();
            var replacement = $createTextNode(originalTextContent);
            node.replace(replacement);
            node = replacement;
          }
          $setTextContentWithSelection(node, normalizedTextContent, selection);
        }
      }
    }
    function $setTextContentWithSelection(node, textContent, selection) {
      node.setTextContent(textContent);
      if ($isRangeSelection(selection)) {
        var key = node.getKey();
        var pointMutated = false;
        for (var k of ["anchor", "focus"]) {
          var pt = selection[k];
          if (pt.type === "text" && pt.key === key) {
            pt.offset = $getTextNodeOffset(node, pt.offset, "clamp");
            pointMutated = true;
          }
        }
        if (pointMutated) {
          selection._cachedNodes = null;
          selection._cachedIsBackward = null;
        }
      }
    }
    function $previousSiblingDoesNotAcceptText(node) {
      var previousSibling = node.getPreviousSibling();
      return (
        ($isTextNode(previousSibling) ||
          ($isElementNode(previousSibling) && previousSibling.isInline())) &&
        !previousSibling.canInsertTextAfter()
      );
    }

    function $shouldInsertTextAfterOrBeforeTextNode(selection, node) {
      if (node.isSegmented()) {
        return true;
      }
      if (!selection.isCollapsed()) {
        return false;
      }
      var offset = selection.anchor.offset;
      var parent = node.getParentOrThrow();
      var isToken = $isTokenOrTab(node);
      if (offset === 0) {
        return (
          !node.canInsertTextBefore() ||
          (!parent.canInsertTextBefore() && !node.isComposing()) ||
          isToken ||
          $previousSiblingDoesNotAcceptText(node)
        );
      } else if (offset === node.getTextContentSize()) {
        return (
          !node.canInsertTextAfter() ||
          (!parent.canInsertTextAfter() && !node.isComposing()) ||
          isToken
        );
      } else {
        return false;
      }
    }

    function keyboardEventMaskForPlatform(mask, isApple) {
      var _babelHelpers$extends2;
      var otherKey = mask[CONTROL_OR_OTHER_KEY];
      return otherKey && isApple !== IS_APPLE
        ? babelHelpers["extends"](
            {},
            mask,
            ((_babelHelpers$extends2 = {
              ctrlKey: mask[otherKey],
            }),
            (_babelHelpers$extends2[otherKey] = mask.ctrlKey),
            _babelHelpers$extends2),
          )
        : mask;
    }
    function matchModifier(event, mask, prop) {
      var expected = mask[prop] || false;
      return expected === "any" || expected === event[prop];
    }

    function isModifierMatch(event, mask) {
      return (
        matchModifier(event, mask, "altKey") &&
        matchModifier(event, mask, "ctrlKey") &&
        matchModifier(event, mask, "shiftKey") &&
        matchModifier(event, mask, "metaKey")
      );
    }

    function isExactShortcutMatch(event, expectedKey, mask) {
      if (!isModifierMatch(event, mask)) {
        return false;
      }
      if (event.key.toLowerCase() === expectedKey.toLowerCase()) {
        return true;
      }
      if (expectedKey.length > 1) {
        return false;
      }
      if (event.key.length === 1 && event.key.charCodeAt(0) <= 127) {
        return false;
      }

      if (event.code.startsWith("Digit") && /^\d$/.test(expectedKey)) {
        return event.code === "Digit" + expectedKey;
      }
      var expectedCode = "Key" + expectedKey.toUpperCase();

      return event.code === expectedCode;
    }
    function isModifier(event) {
      return event.ctrlKey || event.shiftKey || event.altKey || event.metaKey;
    }

    function $getRootChildAncestor(node) {
      var current = node;
      while (current !== null) {
        var parent = current.getParent();
        if (parent === null) {
          return null;
        }
        if ($isRootNode(parent)) {
          return current;
        }
        current = parent;
      }
      return null;
    }
    function $normalizeSelectionForSelectAll(selection, container) {
      var anchor = selection.anchor,
        focus = selection.focus;
      var anchorKey = anchor.key;
      var anchorOffset = anchor.offset;
      var anchorType = anchor.type;
      var focusKey = focus.key;
      var focusOffset = focus.offset;
      var focusType = focus.type;
      $normalizeSelection(selection);

      if (!$isRootNode(container)) {
        return selection;
      }

      var anchorTop = $getRootChildAncestor(anchor.getNode());
      if (
        $isElementNode(anchorTop) &&
        anchorTop.isShadowRoot() &&
        anchorTop.is($getRootChildAncestor(focus.getNode()))
      ) {
        anchor.set(anchorKey, anchorOffset, anchorType);
        focus.set(focusKey, focusOffset, focusType);
      }
      return selection;
    }

    function $selectAll(selection) {
      var root = $getRoot();
      if ($isRangeSelection(selection)) {
        var anchor = selection.anchor;
        var focus = selection.focus;
        var anchorNode = anchor.getNode();

        if ($isRootNode(anchorNode)) {
          anchor.set(anchorNode.getKey(), 0, "element");
          focus.set(
            anchorNode.getKey(),
            anchorNode.getChildrenSize(),
            "element",
          );
          $normalizeSelectionForSelectAll(selection, anchorNode);
          return selection;
        }
        var topParent = anchorNode.getTopLevelElementOrThrow();

        var parent = topParent.getParent();
        if (parent === null) {
          if ($isElementNode(topParent)) {
            anchor.set(topParent.getKey(), 0, "element");
            focus.set(
              topParent.getKey(),
              topParent.getChildrenSize(),
              "element",
            );
            $normalizeSelectionForSelectAll(selection, topParent);
          }
          return selection;
        }

        anchor.set(parent.getKey(), 0, "element");
        focus.set(parent.getKey(), parent.getChildrenSize(), "element");
        $normalizeSelectionForSelectAll(selection, parent);
        return selection;
      } else {
        var newSelection = root.select(0, root.getChildrenSize());
        $setSelection($normalizeSelectionForSelectAll(newSelection, root));
        return newSelection;
      }
    }

    function removeEmptyDOMAttribute(dom, attributeName) {
      if (dom.getAttribute(attributeName) === "") {
        dom.removeAttribute(attributeName);
      }
    }
    function getCachedClassNameArray(classNamesTheme, classNameThemeType) {
      if (classNamesTheme.__lexicalClassNameCache === undefined) {
        classNamesTheme.__lexicalClassNameCache = {};
      }
      var classNamesCache = classNamesTheme.__lexicalClassNameCache;
      var cachedClassNames = classNamesCache[classNameThemeType];
      if (cachedClassNames !== undefined) {
        return cachedClassNames;
      }
      var classNames = classNamesTheme[classNameThemeType];

      if (typeof classNames === "string") {
        var classNamesArr = normalizeClassNames(classNames);
        classNamesCache[classNameThemeType] = classNamesArr;
        return classNamesArr;
      }
      return classNames;
    }
    function setMutatedNode(
      mutatedNodes,
      registeredNodes,
      mutationListeners,
      node,
      mutation,
    ) {
      if (mutationListeners.size === 0) {
        return;
      }
      var nodeType = node.__type;
      var nodeKey = node.__key;
      var registeredNode = registeredNodes.get(nodeType);
      if (registeredNode === undefined) {
        {
          formatDevErrorMessage("Type " + nodeType + " not in registeredNodes");
        }
      }
      var klass = registeredNode.klass;
      var mutatedNodesByType = mutatedNodes.get(klass);
      if (mutatedNodesByType === undefined) {
        mutatedNodesByType = new Map();
        mutatedNodes.set(klass, mutatedNodesByType);
      }
      var prevMutation = mutatedNodesByType.get(nodeKey);

      var isMove = prevMutation === "destroyed" && mutation === "created";
      if (prevMutation === undefined || isMove) {
        mutatedNodesByType.set(nodeKey, isMove ? "updated" : mutation);
      }
    }

    function $nodesOfType(klass) {
      var klassType = klass.getType();
      var editorState = getActiveEditorState();
      if (editorState._readOnly) {
        var _nodes = getCachedTypeToNodeMap(editorState).get(klassType);
        return _nodes ? Array.from(_nodes.values()) : [];
      }
      var nodes = editorState._nodeMap;
      var nodesOfType = [];
      for (var _ref67 of nodes) {
        var node = _ref67[1];
        if (
          node instanceof klass &&
          node.__type === klassType &&
          node.isAttached()
        ) {
          nodesOfType.push(node);
        }
      }
      return nodesOfType;
    }
    function resolveElement(element, isBackward, focusOffset) {
      var parent = element.getParent();
      var offset = focusOffset;
      var block = element;
      if (parent !== null) {
        if (isBackward && focusOffset === 0) {
          offset = block.getIndexWithinParent();
          block = parent;
        } else if (!isBackward && focusOffset === block.getChildrenSize()) {
          offset = block.getIndexWithinParent() + 1;
          block = parent;
        }
      }
      return block.getChildAtIndex(isBackward ? offset - 1 : offset);
    }

    function $getAdjacentNode(focus, isBackward) {
      var focusOffset = focus.offset;
      if (focus.type === "element") {
        var block = focus.getNode();
        return resolveElement(block, isBackward, focusOffset);
      } else {
        var focusNode = focus.getNode();
        if (
          (isBackward && focusOffset === 0) ||
          (!isBackward && focusOffset === focusNode.getTextContentSize())
        ) {
          var possibleNode = isBackward
            ? focusNode.getPreviousSibling()
            : focusNode.getNextSibling();
          if (possibleNode === null) {
            return resolveElement(
              focusNode.getParentOrThrow(),
              isBackward,
              focusNode.getIndexWithinParent() + (isBackward ? 0 : 1),
            );
          }
          return possibleNode;
        }
      }
      return null;
    }
    function isFirefoxClipboardEvents(editor) {
      var event = getWindow(editor).event;
      var inputType = event && event.inputType;
      return (
        inputType === "insertFromPaste" ||
        inputType === "insertFromPasteAsQuotation"
      );
    }
    function _dispatchCommand(editor, command) {
      return triggerCommandListeners(
        editor,
        command,
        arguments.length <= 2 ? undefined : arguments[2],
        editor,
      );
    }
    function getElementByKeyOrThrow(editor, key) {
      var element = editor._keyToDOMMap.get(key);
      if (element === undefined) {
        {
          formatDevErrorMessage(
            "Reconciliation: could not find DOM element for node key " + key,
          );
        }
      }
      return element;
    }

    function getParentElement(node) {
      var parentElement = node.assignedSlot || node.parentElement;
      if (parentElement !== null) {
        return parentElement;
      }

      var parentNode = node.parentNode;
      return isDOMShadowRoot(parentNode) ? parentNode.host : null;
    }

    function getDOMOwnerDocument(target) {
      return isDOMDocumentNode(target)
        ? target
        : isHTMLElement(target)
          ? target.ownerDocument
          : null;
    }

    function parseScrollPadding(value, clientWidth) {
      var length = parseFloat(value);
      if (!isFinite(length)) {
        return 0;
      }
      return value.endsWith("%") ? (length * clientWidth) / 100 : length;
    }

    function scrollIntoViewHorizontally(view, element, left, right) {
      var clientWidth = element.clientWidth;
      var maxScroll = element.scrollWidth - clientWidth;
      if (maxScroll <= 0) {
        return 0;
      }

      var style = view.getComputedStyle(element);
      if (style.overflowX !== "auto" && style.overflowX !== "scroll") {
        return 0;
      }
      var rect = element.getBoundingClientRect();

      var offsetWidth = element.offsetWidth;
      var scale =
        offsetWidth > 0 && Math.abs(rect.width - offsetWidth) > 1
          ? rect.width / offsetWidth
          : 1;
      var isRTL = style.direction === "rtl";

      var scrollportLeft = rect.left + element.clientLeft * scale;
      var viewLeft =
        scrollportLeft +
        parseScrollPadding(style.scrollPaddingLeft, clientWidth) * scale;
      var viewRight =
        scrollportLeft +
        (clientWidth -
          parseScrollPadding(style.scrollPaddingRight, clientWidth)) *
          scale;

      var caretLeft = left;
      var caretRight = Math.max(right, left + 1);
      if (caretRight - caretLeft > viewRight - viewLeft) {
        if (isRTL) {
          caretLeft = caretRight - 1;
        } else {
          caretRight = caretLeft + 1;
        }
      }
      var diff = 0;
      if (caretLeft < viewLeft) {
        diff = caretLeft - viewLeft;
      } else if (caretRight > viewRight) {
        diff = caretRight - viewRight;
      }
      if (diff === 0) {
        return 0;
      }
      var scrollLeft = element.scrollLeft;

      var unrounded = scrollLeft + diff / scale;
      var targetScrollLeft =
        diff > 0 ? Math.ceil(unrounded) : Math.floor(unrounded);

      var nextScrollLeft = isRTL
        ? Math.min(0, Math.max(-maxScroll, targetScrollLeft))
        : Math.max(0, Math.min(maxScroll, targetScrollLeft));

      var startOffset = scrollLeft * scale;
      if (
        Math.abs(nextScrollLeft) < Math.abs(scrollLeft) &&
        caretLeft + startOffset >= viewLeft &&
        caretRight + startOffset <= viewRight
      ) {
        nextScrollLeft = 0;
      }
      if (nextScrollLeft === scrollLeft) {
        return 0;
      }
      element.scrollLeft = nextScrollLeft;

      return (element.scrollLeft - scrollLeft) * scale;
    }

    function getCaretRect(range) {
      var rect = range.getBoundingClientRect();
      var startContainer = range.startContainer,
        startOffset = range.startOffset;
      if (
        !range.collapsed ||
        rect.width !== 0 ||
        rect.height !== 0 ||
        !isDOMTextNode(startContainer) ||
        startContainer.length === 0
      ) {
        return rect;
      }
      var characterRange = range.cloneRange();
      if (startOffset > 0) {
        characterRange.setStart(startContainer, startOffset - 1);
      } else {
        characterRange.setEnd(startContainer, 1);
      }
      return characterRange.getBoundingClientRect();
    }

    function scrollIntoViewIfNeeded(
      editor,
      selectionRect,
      rootElement,
      selectionNode,
    ) {
      if (selectionNode === void 0) {
        selectionNode = null;
      }
      var doc = getDOMOwnerDocument(rootElement);
      var defaultView = getDefaultView(doc);
      if (doc === null || defaultView === null) {
        return;
      }

      var rootRect = rootElement.getBoundingClientRect();
      if (selectionRect.bottom < rootRect.top) {
        return;
      }

      if (selectionNode !== null && selectionRect.height > 0) {
        var currentLeft = selectionRect.left,
          currentRight = selectionRect.right;
        var scroller = isHTMLElement(selectionNode)
          ? selectionNode
          : getParentElement(selectionNode);

        while (scroller !== null && rootElement.contains(scroller)) {
          var xOffset = scrollIntoViewHorizontally(
            defaultView,
            scroller,
            currentLeft,
            currentRight,
          );
          currentLeft -= xOffset;
          currentRight -= xOffset;
          scroller =
            scroller === rootElement ? null : getParentElement(scroller);
        }
      }
      var currentTop = selectionRect.top,
        currentBottom = selectionRect.bottom;
      var targetTop = 0;
      var targetBottom = 0;
      var element = rootElement;
      while (element !== null) {
        var isBodyElement = element === doc.body;
        if (isBodyElement) {
          var visualViewport = defaultView.visualViewport;
          if (visualViewport) {
            var offsetTop = visualViewport.offsetTop;
            targetTop = offsetTop;
            targetBottom = offsetTop + visualViewport.height;
          } else {
            targetTop = 0;
            targetBottom = getWindow(editor).innerHeight;
          }

          var computedStyle = defaultView.getComputedStyle(doc.documentElement);
          var scrollPaddingTop = parseFloat(computedStyle.scrollPaddingTop);
          var scrollPaddingBottom = parseFloat(
            computedStyle.scrollPaddingBottom,
          );
          if (isFinite(scrollPaddingTop)) {
            targetTop += scrollPaddingTop;
          }
          if (isFinite(scrollPaddingBottom)) {
            targetBottom -= scrollPaddingBottom;
          }
        } else {
          var targetRect =
            element === rootElement
              ? rootRect
              : element.getBoundingClientRect();
          targetTop = targetRect.top;
          targetBottom = targetRect.bottom;

          var clientHeight = element.clientHeight;
          if (element.scrollHeight > clientHeight) {
            var style = defaultView.getComputedStyle(element);
            if (style.overflowY === "auto" || style.overflowY === "scroll") {
              targetTop += parseScrollPadding(
                style.scrollPaddingTop,
                clientHeight,
              );
              targetBottom -= parseScrollPadding(
                style.scrollPaddingBottom,
                clientHeight,
              );
            }
          }
        }
        var diff = 0;
        if (currentTop < targetTop) {
          diff = -(targetTop - currentTop);
        } else if (currentBottom > targetBottom) {
          diff = currentBottom - targetBottom;
        }
        if (diff !== 0) {
          if (isBodyElement) {
            defaultView.scrollBy(0, diff);
          } else {
            var scrollTop = element.scrollTop;
            element.scrollTop += diff;
            var yOffset = element.scrollTop - scrollTop;
            currentTop -= yOffset;
            currentBottom -= yOffset;
          }
        }
        if (isBodyElement) {
          break;
        }
        element = getParentElement(element);
      }
    }

    function $hasUpdateTag(tag) {
      var editor = getActiveEditor();
      return editor._updateTags.has(tag);
    }

    function $addUpdateTag(tag) {
      errorOnReadOnly();
      var editor = getActiveEditor();
      editor._updateTags.add(tag);
    }

    function $onUpdate(updateFn) {
      errorOnReadOnly();
      var editor = getActiveEditor();
      editor._deferred.push(updateFn);
    }
    function $maybeMoveChildrenSelectionToParent(parentNode) {
      var selection = $getSelection();
      if (!$isRangeSelection(selection) || !$isElementNode(parentNode)) {
        return selection;
      }
      var anchor = selection.anchor,
        focus = selection.focus;
      var anchorNode = anchor.getNode();
      var focusNode = focus.getNode();
      if ($hasAncestor(anchorNode, parentNode)) {
        anchor.set(parentNode.__key, 0, "element");
      }
      if ($hasAncestor(focusNode, parentNode)) {
        focus.set(parentNode.__key, 0, "element");
      }
      return selection;
    }

    function $hasAncestor(child, targetNode) {
      var parent = child.getParent();
      while (parent !== null) {
        if (parent.is(targetNode)) {
          return true;
        }
        parent = parent.getParent();
      }
      return false;
    }
    function getDefaultView(domElem) {
      var ownerDoc = getDOMOwnerDocument(domElem);
      return ownerDoc ? ownerDoc.defaultView : null;
    }
    function getWindow(editor) {
      var windowObj = editor._window;
      if (windowObj === null) {
        {
          formatDevErrorMessage("window object not found");
        }
      }
      return windowObj;
    }

    function $isInlineElementOrDecoratorNode(node) {
      return (
        ($isElementNode(node) && node.isInline()) ||
        ($isDecoratorNode(node) && node.isInline())
      );
    }

    function $getNearestRootOrShadowRoot(node) {
      var current = node.getLatest();
      while (current !== null) {
        if ($getSlotHostKey(current) !== null && $isElementNode(current)) {
          return current;
        }
        var parent = current.getParentOrThrow();
        if ($isRootOrShadowRoot(parent)) {
          return parent;
        }
        current = parent;
      }
      return current;
    }

    function $isShadowRootNode(node) {
      return $isElementNode(node) && node.isShadowRoot();
    }

    function $isRootOrShadowRoot(node) {
      return $isRootNode(node) || $isShadowRootNode(node);
    }

    function $copyNode(node, skipReset) {
      if (skipReset === void 0) {
        skipReset = false;
      }
      var copy = node.constructor.clone(node, INTERNAL_SKIP_AFTER_CLONE_FROM);
      $setNodeKey(copy, null);
      copy.afterCloneFrom(node);
      if (!skipReset) {
        copy.resetOnCopyNodeFrom(node);
      }
      return copy;
    }

    function $deepCopy(node) {
      if (!!$isRootNode(node)) {
        formatDevErrorMessage(
          "$deepCopy: the RootNode cannot be copied, copy its children instead",
        );
      }
      return $parseSerializedNode($serializeForDeepCopy(node));
    }

    function $serializeForDeepCopy(node) {
      var serializedNode = $exportNodeJSON(node);
      if ($isElementNode(node)) {
        var children = [];
        $appendDeepCopyChildren(node, children);
        serializedNode.children = children;
      }
      var slotNames = $getSlotNames(node);
      if (slotNames.length > 0) {
        var slots = {};
        for (var name of slotNames) {
          var slotNode = $getSlot(node, name);
          if (!(slotNode !== null)) {
            formatDevErrorMessage(
              "$deepCopy: Node " +
                node.constructor.name +
                ' has slot "' +
                name +
                '" but it resolved to no node',
            );
          }
          slots[name] = $serializeForDeepCopy(slotNode);
        }
        serializedNode.$slots = slots;
      }
      return serializedNode;
    }
    function $appendDeepCopyChildren(parent, target) {
      for (var child of parent.getChildren()) {
        if ($isElementNode(child) && child.excludeFromCopy("clone")) {
          $appendDeepCopyChildren(child, target);
        } else {
          target.push($serializeForDeepCopy(child));
        }
      }
    }

    function $applyNodeReplacement(node) {
      var editor = getActiveEditor();
      var nodeType = node.getType();
      var registeredNode = getRegisteredNode(editor, nodeType);
      if (!(registeredNode !== undefined)) {
        formatDevErrorMessage(
          "$applyNodeReplacement node " +
            node.constructor.name +
            " with type " +
            nodeType +
            ' must be registered to the editor. You can do this by passing the node class via the "nodes" array in the editor config.',
        );
      }
      var replace = registeredNode.replace,
        replaceWithKlass = registeredNode.replaceWithKlass;
      if (replace !== null) {
        var replacementNode = replace(node);
        var replacementNodeKlass = replacementNode.constructor;
        if (replaceWithKlass !== null) {
          if (!(replacementNode instanceof replaceWithKlass)) {
            formatDevErrorMessage(
              "$applyNodeReplacement failed. Expected replacement node to be an instance of " +
                replaceWithKlass.name +
                " with type " +
                replaceWithKlass.getType() +
                " but returned " +
                replacementNodeKlass.name +
                " with type " +
                replacementNodeKlass.getType() +
                " from original node " +
                node.constructor.name +
                " with type " +
                nodeType,
            );
          }
        } else {
          if (
            !(
              replacementNode instanceof node.constructor &&
              replacementNodeKlass !== node.constructor
            )
          ) {
            formatDevErrorMessage(
              "$applyNodeReplacement failed. Ensure replacement node " +
                replacementNodeKlass.name +
                " with type " +
                replacementNodeKlass.getType() +
                " is a subclass of the original node " +
                node.constructor.name +
                " with type " +
                nodeType +
                ".",
            );
          }
        }
        if (!(replacementNode.__key !== node.__key)) {
          formatDevErrorMessage(
            "$applyNodeReplacement failed. Ensure that the key argument is *not* used in your replace function (from node " +
              node.constructor.name +
              " with type " +
              nodeType +
              " to node " +
              replacementNodeKlass.name +
              " with type " +
              replacementNodeKlass.getType() +
              "), Node keys must never be re-used except by the static clone method.",
          );
        }
        return replacementNode;
      }
      return node;
    }
    function errorOnInsertTextNodeOnRoot(node, insertNode) {
      var parentNode = node.getParent();
      if (
        $isRootNode(parentNode) &&
        !$isElementNode(insertNode) &&
        !$isDecoratorNode(insertNode)
      ) {
        {
          formatDevErrorMessage(
            "Only element or decorator nodes can be inserted in to the root node",
          );
        }
      }
    }

    function $getNodeByKeyOrThrow(key) {
      var node = $getNodeByKey(key);
      if (node === null) {
        {
          formatDevErrorMessage(
            "Expected node with key " +
              key +
              " to exist but it's not in the nodeMap.",
          );
        }
      }
      return node;
    }
    function $createBlockCursorElement(editorConfig) {
      var theme = editorConfig.theme;
      var element = $getDocument().createElement("div");
      element.contentEditable = "false";
      element.setAttribute("data-lexical-cursor", "true");
      var blockCursorTheme = theme.blockCursor;
      if (blockCursorTheme !== undefined) {
        if (typeof blockCursorTheme === "string") {
          var classNamesArr = normalizeClassNames(blockCursorTheme);

          blockCursorTheme = theme.blockCursor = classNamesArr;
        }
        if (blockCursorTheme !== undefined) {
          var _element$classList;
          (_element$classList = element.classList).add.apply(
            _element$classList,
            Array.from(blockCursorTheme),
          );
        }
      }
      return element;
    }

    function $needsBlockCursorBeside(node) {
      if (!node || node.isInline()) {
        return false;
      }
      if ($isDecoratorNode(node)) {
        return true;
      }
      if ($isElementNode(node)) {
        if (node.isShadowRoot()) {
          var parent = node.getParent();
          return !($isElementNode(parent) && parent.isShadowRoot());
        }
        return !node.canBeEmpty();
      }
      return false;
    }
    function removeDOMBlockCursorElement(
      blockCursorElement,
      editor,
      rootElement,
    ) {
      rootElement.style.removeProperty("caret-color");
      editor._blockCursorElement = null;
      var parentElement = blockCursorElement.parentElement;
      if (parentElement !== null) {
        parentElement.removeChild(blockCursorElement);
      }
    }
    function $updateDOMBlockCursorElement(editor, rootElement, nextSelection) {
      var blockCursorElement = editor._blockCursorElement;
      if (
        $isRangeSelection(nextSelection) &&
        nextSelection.isCollapsed() &&
        nextSelection.anchor.type === "element" &&
        rootElement.contains(getActiveElement(rootElement))
      ) {
        var anchor = nextSelection.anchor;
        var elementNode = anchor.getNode();
        var offset = anchor.offset;
        var elementNodeSize = elementNode.getChildrenSize();
        var isBlockCursor = false;
        var insertBeforeElement = null;
        if (offset === elementNodeSize) {
          var child = elementNode.getChildAtIndex(offset - 1);
          if ($needsBlockCursorBeside(child)) {
            isBlockCursor = true;
          }
        } else {
          var _child = elementNode.getChildAtIndex(offset);
          if (_child !== null && $needsBlockCursorBeside(_child)) {
            isBlockCursor = true;
            insertBeforeElement = editor.getElementByKey(_child.__key);
          }
        }
        if (isBlockCursor) {
          var slot = $getDOMSlot(
            elementNode,
            editor.getElementByKey(elementNode.__key),
            editor,
          );
          var elementDOM = slot.element;
          if (blockCursorElement === null) {
            editor._blockCursorElement = blockCursorElement =
              $createBlockCursorElement(editor._config);
          }
          rootElement.style.caretColor = "transparent";
          if (insertBeforeElement === null) {
            var before =
              slot.before !== null && slot.before.parentNode === elementDOM
                ? slot.before
                : null;
            elementDOM.insertBefore(blockCursorElement, before);
          } else {
            elementDOM.insertBefore(blockCursorElement, insertBeforeElement);
          }
          return;
        }
      }

      if (blockCursorElement !== null) {
        removeDOMBlockCursorElement(blockCursorElement, editor, rootElement);
      }
    }

    function getDOMSelection(targetWindow) {
      return !CAN_USE_DOM ? null : (targetWindow || window).getSelection();
    }

    function getDOMSelectionFromTarget(eventTarget) {
      var defaultView = getDefaultView(eventTarget);
      return defaultView ? defaultView.getSelection() : null;
    }

    function isDOMShadowRoot(node) {
      return isDocumentFragment(node) && "host" in node;
    }
    var EMPTY_SHADOW_ROOTS = [];

    function getDOMShadowRoots(node) {
      var root = node.getRootNode();
      if (root === node || !isDOMShadowRoot(root)) {
        return EMPTY_SHADOW_ROOTS;
      }
      var shadowRoots = [root];
      var current = root.host;
      for (;;) {
        var nextRoot = current.getRootNode();
        if (nextRoot === current || !isDOMShadowRoot(nextRoot)) {
          break;
        }
        shadowRoots.push(nextRoot);
        current = nextRoot.host;
      }
      return shadowRoots;
    }

    function* findAllLexicalElementsDeep(initialRoot) {
      var roots = [initialRoot];
      var root;
      while ((root = roots.pop())) {
        yield* root.querySelectorAll('[data-lexical-editor="true"]');

        var doc = isDOMDocumentNode(root) ? root : root.ownerDocument;
        var walker = doc.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
        var el = void 0;
        while ((el = walker.nextNode())) {
          if (el.shadowRoot) {
            roots.push(el.shadowRoot);
          }
        }
      }
    }

    function getRootOwnerDocument(rootElement) {
      return rootElement !== null ? rootElement.ownerDocument : document;
    }

    function $getDocument() {
      var editor = internalGetActiveEditor();
      return getRootOwnerDocument(editor !== null ? editor._rootElement : null);
    }

    function getComposedStaticRange(domSelection, rootElement) {
      if (
        rootElement === null ||
        typeof domSelection.getComposedRanges !== "function"
      ) {
        return null;
      }
      var shadowRoots = getDOMShadowRoots(rootElement);
      if (shadowRoots.length === 0) {
        return null;
      }

      var getComposedRanges = domSelection.getComposedRanges;
      try {
        var dictRange = getComposedRanges.call(domSelection, {
          shadowRoots: shadowRoots,
        })[0];
        if (dictRange !== undefined) {
          return dictRange;
        }
      } catch (_error) {}
      try {
        var variadicRange = getComposedRanges.apply(
          domSelection,
          shadowRoots,
        )[0];
        if (variadicRange !== undefined) {
          return variadicRange;
        }
      } catch (_error) {}
      return null;
    }

    function getDOMSelectionRange(domSelection, rootElement) {
      var staticRange = getComposedStaticRange(domSelection, rootElement);
      if (staticRange !== null) {
        var range = staticRangeToLiveRange(staticRange);
        if (range !== null) {
          return range;
        }
      }
      return domSelection.rangeCount > 0 ? domSelection.getRangeAt(0) : null;
    }

    function getDOMSelectionPoints(domSelection, rootElement) {
      var staticRange = getComposedStaticRange(domSelection, rootElement);
      if (staticRange === null) {
        return domSelection;
      }
      return staticRangeToPoints(staticRange, readDirection(domSelection));
    }

    function getDOMSelectionRangeAndPoints(domSelection, rootElement) {
      var _staticRangeToLiveRan;
      var staticRange = getComposedStaticRange(domSelection, rootElement);
      if (staticRange === null) {
        return {
          points: domSelection,
          range:
            domSelection.rangeCount > 0 ? domSelection.getRangeAt(0) : null,
        };
      }
      var range =
        (_staticRangeToLiveRan = staticRangeToLiveRange(staticRange)) != null
          ? _staticRangeToLiveRan
          : domSelection.rangeCount > 0
            ? domSelection.getRangeAt(0)
            : null;
      return {
        points: staticRangeToPoints(staticRange, readDirection(domSelection)),
        range: range,
      };
    }

    function staticRangeToLiveRange(staticRange) {
      var doc = staticRange.startContainer.ownerDocument;
      if (doc === null) {
        return null;
      }
      var range = doc.createRange();
      try {
        range.setStart(staticRange.startContainer, staticRange.startOffset);
        range.setEnd(staticRange.endContainer, staticRange.endOffset);
        return range;
      } catch (_error) {
        return null;
      }
    }

    function staticRangeToPoints(staticRange, direction) {
      var startContainer = staticRange.startContainer,
        startOffset = staticRange.startOffset,
        endContainer = staticRange.endContainer,
        endOffset = staticRange.endOffset;
      return direction === "backward"
        ? {
            anchorNode: endContainer,
            anchorOffset: endOffset,
            direction: direction,
            focusNode: startContainer,
            focusOffset: startOffset,
          }
        : {
            anchorNode: startContainer,
            anchorOffset: startOffset,
            direction: direction,
            focusNode: endContainer,
            focusOffset: endOffset,
          };
    }
    function readDirection(domSelection) {
      return domSelection.direction;
    }

    function getActiveElement(node) {
      var root = node.getRootNode();
      return isDOMDocumentNode(root) || isDOMShadowRoot(root)
        ? root.activeElement
        : null;
    }

    function getActiveElementDeep(root) {
      var active = root.activeElement;
      while (active !== null && active.shadowRoot !== null) {
        var inner = active.shadowRoot.activeElement;
        if (inner === null) {
          break;
        }
        active = inner;
      }
      return active;
    }

    function getComposedEventTarget(event) {
      var target = event.target;
      if (
        target !== null &&
        isHTMLElement(target) &&
        target.shadowRoot !== null &&
        typeof event.composedPath === "function"
      ) {
        var path = event.composedPath();
        if (path.length > 0) {
          return path[0];
        }
      }
      return target;
    }

    var ARGUMENTS_CHUNK = 8192;

    function $appendAll(parent, nodes) {
      if (nodes.length <= ARGUMENTS_CHUNK) {
        parent.append.apply(parent, Array.from(nodes));
        return;
      }
      for (var i = 0; i < nodes.length; i += ARGUMENTS_CHUNK) {
        parent.append.apply(
          parent,
          Array.from(nodes.slice(i, i + ARGUMENTS_CHUNK)),
        );
      }
    }

    function $splitNode(node, offset) {
      var startNode = node.getChildAtIndex(offset);
      if (startNode == null) {
        startNode = node;
      }
      if (!!$isRootOrShadowRoot(node)) {
        formatDevErrorMessage("Can not call $splitNode() on root element");
      }
      var _recurse2 = function recurse(currentNode) {
        var parent = currentNode.getParentOrThrow();
        var isParentRoot = $isRootOrShadowRoot(parent);

        var nodeToMove =
          currentNode === startNode && !isParentRoot
            ? currentNode
            : $copyNode(currentNode);
        if (isParentRoot) {
          if (!($isElementNode(currentNode) && $isElementNode(nodeToMove))) {
            formatDevErrorMessage("Children of a root must be ElementNode");
          }
          currentNode.insertAfter(nodeToMove);
          return [currentNode, nodeToMove, nodeToMove];
        } else {
          var _recurse = _recurse2(parent),
            _leftTree = _recurse[0],
            _rightTree = _recurse[1],
            newParent = _recurse[2];
          var nextSiblings = currentNode.getNextSiblings();
          $appendAll(newParent, [nodeToMove].concat(Array.from(nextSiblings)));
          return [_leftTree, _rightTree, nodeToMove];
        }
      };
      var _recurse3 = _recurse2(startNode),
        leftTree = _recurse3[0],
        rightTree = _recurse3[1];
      return [leftTree, rightTree];
    }

    function isHTMLAnchorElement(x) {
      return isHTMLElement(x) && x.tagName === "A";
    }

    function isHTMLTableRowElement(x) {
      return isHTMLElement(x) && x.tagName === "TR";
    }

    function isHTMLTableCellElement(x) {
      return isHTMLElement(x) && (x.tagName === "TD" || x.tagName === "TH");
    }

    function isHTMLElement(x) {
      return isDOMNode(x) && x.nodeType === DOM_ELEMENT_TYPE;
    }

    function isDOMNode(x) {
      return (
        typeof x === "object" &&
        x !== null &&
        "nodeType" in x &&
        typeof x.nodeType === "number"
      );
    }

    function isDocumentFragment(x) {
      return isDOMNode(x) && x.nodeType === DOM_DOCUMENT_FRAGMENT_TYPE;
    }
    var INLINE_TAG_RE =
      /^(a|abbr|acronym|b|bdi|bdo|big|cite|code|data|del|dfn|em|font|i|ins|kbd|label|mark|nobr|output|q|ruby|s|samp|small|span|strike|strong|sub|sup|time|u|tt|var|#text)$/i;

    function isInlineDomNode(node) {
      return isHTMLElement(node) && node.style.display.startsWith("inline")
        ? true
        : INLINE_TAG_RE.test(node.nodeName);
    }
    var BLOCK_TAG_RE =
      /^(address|article|aside|blockquote|canvas|dd|div|dl|dt|fieldset|figcaption|figure|footer|form|h1|h2|h3|h4|h5|h6|header|hr|li|main|nav|noscript|ol|p|pre|section|table|td|tfoot|ul|video)$/i;

    function isBlockDomNode(node) {
      return isHTMLElement(node) && node.style.display.startsWith("inline")
        ? false
        : BLOCK_TAG_RE.test(node.nodeName);
    }

    function INTERNAL_$isBlock(node) {
      if ($isDecoratorNode(node) && !node.isInline()) {
        return true;
      }
      if (!$isElementNode(node) || $isRootOrShadowRoot(node)) {
        return false;
      }
      var firstChild = node.getFirstChild();
      var isLeafElement =
        firstChild === null ||
        $isLineBreakNode(firstChild) ||
        $isTextNode(firstChild) ||
        firstChild.isInline();
      return !node.isInline() && node.canBeEmpty() !== false && isLeafElement;
    }

    function $getEditor() {
      return getActiveEditor();
    }

    function $getEditorDOMRenderConfig(editor) {
      if (editor === void 0) {
        editor = $getEditor();
      }
      return editor._config.dom || DEFAULT_EDITOR_DOM_CONFIG;
    }

    function $getDOMSlot(node, dom, editor) {
      if (editor === void 0) {
        editor = $getEditor();
      }
      var slot = $getEditorDOMRenderConfig(editor).$getDOMSlot(
        node,
        dom,
        editor,
      );
      if ($isElementNode(node)) {
        if (!$isElementDOMSlot(slot)) {
          formatDevErrorMessage(
            "$getDOMSlot: expected ElementDOMSlot for ElementNode (key " +
              node.getKey() +
              " type " +
              node.getType() +
              ")",
          );
        }
      }
      return slot;
    }

    function $getSlotContainer(host, name, editor) {
      if (editor === void 0) {
        editor = $getEditor();
      }
      var slot = $getSlot(host, name);
      if (slot === null) {
        return null;
      }
      var slotDom = editor.getElementByKey(slot.getKey());
      return slotDom !== null ? slotDom.parentElement : null;
    }

    function mountSlotContainer(editor, nodeKey, slotName, target) {
      var container = editor.read("latest", function () {
        var host = $getNodeByKey(nodeKey);
        return host !== null ? $getSlotContainer(host, slotName, editor) : null;
      });
      if (container !== null) {
        if (container.parentElement !== target) {
          target.appendChild(container);
        }
        container.style.display = "";
      }
      return container;
    }

    function unmountSlotContainer(editor, nodeKey, container) {
      container.style.display = "none";
      var hostDom = editor.getElementByKey(nodeKey);
      if (hostDom !== null && container.parentElement !== hostDom) {
        hostDom.insertBefore(container, hostDom.firstChild);
      }
    }

    function $isElementDOMSlot(slot) {
      return slot instanceof _ElementDOMSlot;
    }

    function $getDOMTextNode(node, dom, editor) {
      if (editor === void 0) {
        editor = $getEditor();
      }
      var slot = $getDOMSlot(node, dom, editor);
      return getDOMTextNode(slot.element);
    }
    var cachedSelectedKeys = new WeakMap();

    function $isKeyInSelectionNodes(selection, key) {
      var nodes = selection.getNodes();
      if (nodes === selection.getCachedNodes()) {
        var keys = cachedSelectedKeys.get(nodes);
        if (keys === null) {
          keys = new Set(
            nodes.map(function (node) {
              return node.__key;
            }),
          );
          cachedSelectedKeys.set(nodes, keys);
        } else if (keys === undefined) {
          cachedSelectedKeys.set(nodes, null);
        }
        if (keys) {
          return keys.has(key);
        }
      }
      return nodes.some(function (node) {
        return node.__key === key;
      });
    }

    var textInsideCache = new WeakMap();

    function $getTextInsideCache() {
      var editorState = getActiveEditorState();
      if (!editorState._readOnly) {
        var editor = internalGetActiveEditor();
        if (
          editor === null ||
          editor._pendingEditorState !== editorState ||
          editor._dirtyType !== NO_DIRTY_NODES ||
          !editor._editorState._readOnly
        ) {
          return exportMemo !== null && exportMemo.editorState === editorState
            ? exportMemo.holds
            : null;
        }
        editorState = editor._editorState;
      }
      var cache = textInsideCache.get(editorState);
      if (cache === undefined) {
        cache = new Map();
        textInsideCache.set(editorState, cache);
      }
      return cache;
    }

    var exportMemo = null;

    var exportWalk = false;

    function INTERNAL_$withExportMemo(f) {
      if (exportWalk) {
        return f();
      }
      var editorState = internalGetActiveEditorState();
      exportWalk = true;
      exportMemo =
        editorState !== null && !editorState._readOnly
          ? {
              editorState: editorState,
              holds: new Map(),
            }
          : null;
      try {
        return f();
      } finally {
        exportWalk = false;
        exportMemo = null;
      }
    }

    function internalStopExportMemo() {
      exportMemo = null;
    }

    var cachedNodeMaps = new WeakMap();
    var EMPTY_TYPE_TO_NODE_MAP = new Map();
    function getCachedTypeToNodeMap(editorState) {
      if (!editorState._readOnly && editorState.isEmpty()) {
        return EMPTY_TYPE_TO_NODE_MAP;
      }
      if (!editorState._readOnly) {
        formatDevErrorMessage(
          "getCachedTypeToNodeMap called with a writable EditorState",
        );
      }
      var typeToNodeMap = cachedNodeMaps.get(editorState);
      if (!typeToNodeMap) {
        typeToNodeMap = computeTypeToNodeMap(editorState);
        cachedNodeMaps.set(editorState, typeToNodeMap);
      }
      return typeToNodeMap;
    }

    function computeTypeToNodeMap(editorState) {
      var typeToNodeMap = new Map();
      for (var _ref69 of editorState._nodeMap) {
        var nodeKey = _ref69[0];
        var node = _ref69[1];
        var nodeType = node.__type;
        var nodeMap = typeToNodeMap.get(nodeType);
        if (!nodeMap) {
          nodeMap = new Map();
          typeToNodeMap.set(nodeType, nodeMap);
        }
        nodeMap.set(nodeKey, node);
      }
      return typeToNodeMap;
    }

    function $cloneWithProperties(latestNode) {
      var constructor = latestNode.constructor;
      var mutableNode = constructor.clone(
        latestNode,
        INTERNAL_SKIP_AFTER_CLONE_FROM,
      );
      mutableNode.afterCloneFrom(latestNode);
      {
        if (!(mutableNode.__key === latestNode.__key)) {
          formatDevErrorMessage(
            "$cloneWithProperties: " +
              constructor.name +
              ".clone(node) (with type '" +
              constructor.getType() +
              "') did not return a node with the same key, make sure to specify node.__key as the last argument to the constructor",
          );
        }
        if (
          !(
            mutableNode.__parent === latestNode.__parent &&
            mutableNode.__next === latestNode.__next &&
            mutableNode.__prev === latestNode.__prev
          )
        ) {
          formatDevErrorMessage(
            "$cloneWithProperties: " +
              constructor.name +
              ".clone(node) (with type '" +
              constructor.getType() +
              "') overrode afterCloneFrom but did not call super.afterCloneFrom(prevNode)",
          );
        }
        if ($isSlotChild(mutableNode) && $isSlotChild(latestNode)) {
          if (!(mutableNode.__slotHost === latestNode.__slotHost)) {
            formatDevErrorMessage(
              "$cloneWithProperties: " +
                constructor.name +
                ".clone(node) (with type '" +
                constructor.getType() +
                "') overrode afterCloneFrom but did not preserve __slotHost",
            );
          }
        }
        if ($isSlotHost(mutableNode) && $isSlotHost(latestNode)) {
          var mutSlots = mutableNode.__slots;
          var latSlots = latestNode.__slots;
          var slotsMatch =
            mutSlots === latSlots ||
            (mutSlots !== null &&
              latSlots !== null &&
              mutSlots.size === latSlots.size &&
              Array.from(mutSlots).every(function (_ref70) {
                var k = _ref70[0],
                  v = _ref70[1];
                return latSlots.get(k) === v;
              }));
          if (!slotsMatch) {
            formatDevErrorMessage(
              "$cloneWithProperties: " +
                constructor.name +
                ".clone(node) (with type '" +
                constructor.getType() +
                "') overrode afterCloneFrom but did not preserve __slots",
            );
          }
        }
      }
      return mutableNode;
    }

    function $cloneWithPropertiesEphemeral(latestNode) {
      return $markEphemeral($cloneWithProperties(latestNode));
    }

    function setNodeIndentFromDOM(elementDom, elementNode) {
      var indentAttr = elementDom.getAttribute("data-lexical-indent");
      if (indentAttr !== null) {
        var parsed = parseInt(indentAttr, 10);
        if (Number.isFinite(parsed) && parsed >= 0) {
          elementNode.setIndent(parsed);
          return;
        }
      }
      var indentSize = parseInt(elementDom.style.paddingInlineStart, 10) || 0;
      var indent = Math.round(indentSize / 40);
      elementNode.setIndent(indent);
    }

    function $setDirectionFromDOM(node, domNode) {
      var dir = domNode.getAttribute("dir");
      return dir === "ltr" || dir === "rtl" ? node.setDirection(dir) : node;
    }

    function $setFormatFromDOM(node, domNode) {
      var alignment = domNode.style.textAlign;
      return alignment && alignment in ELEMENT_TYPE_TO_FORMAT
        ? node.setFormat(alignment)
        : node;
    }

    function setDOMUnmanaged(elementDom, options) {
      elementDom.__lexicalUnmanaged = true;
      if (options && options.captureSelection !== undefined) {
        elementDom.__lexicalCapturedSelection = options.captureSelection;
      }
    }

    function isDOMUnmanaged(elementDom) {
      return elementDom.__lexicalUnmanaged === true;
    }

    function $markSlotEditable(element, editor) {
      if (editor === void 0) {
        editor = $getEditor();
      }
      var editable = editor.isEditable();
      var value = editable ? "true" : "false";

      if (element.getAttribute("contenteditable") !== value) {
        element.contentEditable = value;
      }
      if (editable) {
        element.__lexicalEditor = editor;
      } else {
        delete element.__lexicalEditor;
      }
    }

    function isDOMCapturingSelection(elementDom, editor) {
      var dom = elementDom;
      while (dom != null) {
        if (dom.__lexicalCapturedSelection === true) {
          return true;
        }

        if (isHTMLElement(dom) && dom.hasAttribute("data-lexical-slot")) {
          return false;
        }
        if (getNodeKeyFromDOMNode(dom, editor) !== undefined) {
          return false;
        }
        dom = getParentElement(dom);
      }
      return false;
    }

    function hasOwnStaticMethod(klass, k) {
      return hasOwnKey(klass, k) && klass[k] !== _LexicalNode5[k];
    }

    function isAbstractNodeClass(klass) {
      if (
        !(klass === _LexicalNode5 || klass.prototype instanceof _LexicalNode5)
      ) {
        var ownNodeType = "<unknown>";
        var version = "<unknown>";
        try {
          ownNodeType = klass.getType();
        } catch (_err) {}
        try {
          if (_LexicalEditor.version) {
            version = JSON.parse(_LexicalEditor.version);
          }
        } catch (_err) {}
        {
          formatDevErrorMessage(
            klass.name +
              " (type " +
              ownNodeType +
              ") does not subclass LexicalNode from the lexical package used by this editor (version " +
              version +
              "). All lexical and @lexical/* packages used by an editor must have identical versions. If you suspect the version does match, then the problem may be caused by multiple copies of the same lexical module (e.g. both esm and cjs, or included directly in multiple entrypoints).",
          );
        }
      }
      return (
        klass === _DecoratorNode ||
        klass === _ElementNode4 ||
        klass === _LexicalNode5
      );
    }

    var NODE_CLASS_CACHE = new WeakMap();

    function getNodeClassRecord(klass) {
      var cached = NODE_CLASS_CACHE.get(klass);
      return cached !== undefined ? cached : buildNodeClassRecord(klass);
    }

    function getCompiled(record) {
      var compiled = record.compiled;
      if (!(compiled !== undefined)) {
        formatDevErrorMessage(
          record.config.klass.name +
            " is still being registered: a $config() must not serialize a node of its own class",
        );
      }
      return compiled;
    }

    var SYNTHESIZED_GET_TYPE = Symbol("lexical.synthesizedGetType");

    function isUnoptimizedDevBuild() {
      return (
        _TabNode.length === 0 &&
        _TextNode2.length === 0 &&
        _TextNode2.name === "TextNode"
      );
    }
    var IS_UNOPTIMIZED_DEV_BUILD = isUnoptimizedDevBuild();

    var EMPTY_SETTERS = [];

    function resolveSchemaField(klass, key, accessor, conventional) {
      var method =
        accessor.method === undefined ? conventional : accessor.method;
      if (accessor.method !== undefined) {
        if (!(typeof klass.prototype[method] === "function")) {
          formatDevErrorMessage(
            klass.name +
              ': serialization schema field "' +
              key +
              '" names a method ' +
              method +
              "() that the node does not have",
          );
        }
      }
      var declaringKlass = getComposedSchema(klass).declaredBy.get(key);
      if (declaringKlass === undefined) {
        return accessor;
      }
      var prototype = klass.prototype;
      var declared = declaringKlass.prototype;

      return isUnchangedFrom(prototype, declared, method) &&
        isUnchangedFrom(prototype, declared, conventional)
        ? accessor
        : method;
    }

    function isUnchangedFrom(prototype, declared, name) {
      return prototype[name] === declared[name];
    }

    function defaultSetterName(key) {
      return "set" + key.charAt(0).toUpperCase() + key.slice(1);
    }

    function defaultGetterName(key) {
      return "get" + key.charAt(0).toUpperCase() + key.slice(1);
    }

    var EMPTY_COMPOSED_SCHEMA = {
      declaredBy: new Map(),
      fields: new Map(),
      fieldsBaseFirst: [],
      fieldsDerivedFirst: [],
      flatStates: [],
    };
    function composeSchema(klass) {
      var fieldGroups = [];
      var groupKlasses = [];
      var stateGroups = [];
      for (var _ref72 of iterStaticNodeConfigChain(klass)) {
        var currentKlass = _ref72.klass;
        var ownNodeConfig = _ref72.ownNodeConfig;
        var json = ownNodeConfig && ownNodeConfig.json;
        groupKlasses.push(currentKlass);
        if (json) {
          if (!(json.meta.kind === "node")) {
            formatDevErrorMessage(
              currentKlass.name +
                ": $config json must be built with nodeSchema<MyNode>()({...}); got a " +
                json.meta.kind +
                " schema",
            );
          }
        }
        fieldGroups.push(
          json && json.meta.kind === "node"
            ? Object.entries(json.meta.fields)
            : [],
        );
        var flat = [];
        if (ownNodeConfig && ownNodeConfig.stateConfigs) {
          for (var required of ownNodeConfig.stateConfigs) {
            if ("stateConfig" in required && required.flat) {
              flat.push(required.stateConfig);
            }
          }
        }
        stateGroups.push(flat);
      }

      var derivedFirst = new Map();
      for (var i = 0; i < fieldGroups.length; i++) {
        for (var _ref74 of fieldGroups[i]) {
          var key = _ref74[0];
          var schema = _ref74[1];
          if (!derivedFirst.has(key)) {
            derivedFirst.set(key, schema);
          }
        }
      }

      var baseFirst = new Map();
      var declaredBy = new Map();
      var flatStates = new Map();
      for (var _i8 = fieldGroups.length - 1; _i8 >= 0; _i8--) {
        for (var _ref76 of fieldGroups[_i8]) {
          var _key5 = _ref76[0];
          var _schema = _ref76[1];
          var winner = derivedFirst.get(_key5);
          if (winner !== undefined && !baseFirst.has(_key5)) {
            baseFirst.set(_key5, winner);
          }

          if (
            winner !== undefined &&
            _schema === winner &&
            !declaredBy.has(_key5)
          ) {
            declaredBy.set(_key5, groupKlasses[_i8]);
          }
        }
        for (var stateConfig of stateGroups[_i8]) {
          if (!flatStates.has(stateConfig.key)) {
            flatStates.set(stateConfig.key, stateConfig);
          }
        }
      }
      {
        for (var _key6 of flatStates.keys()) {
          if (!!derivedFirst.has(_key6)) {
            formatDevErrorMessage(
              klass.name +
                ': "' +
                _key6 +
                '" is declared both as a serialization schema field and as a flat NodeState; it must be one or the other',
            );
          }
        }
      }
      return derivedFirst.size === 0 && flatStates.size === 0
        ? EMPTY_COMPOSED_SCHEMA
        : {
            declaredBy: declaredBy,
            fields: baseFirst,
            fieldsBaseFirst: [].concat(Array.from(baseFirst)),
            fieldsDerivedFirst: [].concat(Array.from(derivedFirst)),
            flatStates: [].concat(Array.from(flatStates.values())),
          };
    }

    function getComposedSchema(klass) {
      var record = getNodeClassRecord(klass);
      if (record.composed === undefined) {
        record.composed = composeSchema(klass);
      }
      return record.composed;
    }

    function getComposedSchemaFields(klass) {
      var _getComposedSchema = getComposedSchema(klass),
        fieldsDerivedFirst = _getComposedSchema.fieldsDerivedFirst,
        flatStates = _getComposedSchema.flatStates;
      var fields = {};
      for (var stateConfig of flatStates) {
        if (stateConfig.schema) {
          fields[stateConfig.key] = stateConfig.schema;
        }
      }
      for (var _ref78 of fieldsDerivedFirst) {
        var key = _ref78[0];
        var schema = _ref78[1];
        fields[key] = schema;
      }
      return fields;
    }

    var EMPTY_GETTERS = [];

    function resolveGetterAccessor(klass, key, schema) {
      var declared = schema.getter;
      if (declared === null) {
        return null;
      }

      var named = declared === undefined ? defaultGetterName(key) : declared;

      return isSchemaField(named)
        ? resolveSchemaField(klass, key, named, defaultGetterName(key))
        : named;
    }

    function resolveSetterAccessor(klass, key, schema) {
      var declared = schema.setter;
      if (declared === null) {
        return null;
      }
      var named = declared === undefined ? defaultSetterName(key) : declared;
      return isSchemaField(named)
        ? resolveSchemaField(klass, key, named, defaultSetterName(key))
        : named;
    }
    function compileGetters(klass) {
      var prototype = klass.prototype;
      var fields = new Map();

      for (var _ref80 of getComposedSchema(klass).fieldsDerivedFirst) {
        var key = _ref80[0];
        var schema = _ref80[1];
        var getter = resolveGetterAccessor(klass, key, schema);
        if (getter === null) {
          continue;
        }
        if (isSchemaField(getter)) {
          var getterName = getter.field;

          if (!(getterName !== "__proto__")) {
            formatDevErrorMessage(
              klass.name +
                ': serialization schema field "' +
                key +
                '" cannot be read from __proto__',
            );
          }
          var whenName = getter.when;
          var when = void 0;
          if (whenName !== undefined) {
            var predicate = prototype[whenName];

            if (!(typeof predicate === "function")) {
              formatDevErrorMessage(
                klass.name +
                  ': serialization schema field "' +
                  key +
                  '" names a predicate ' +
                  whenName +
                  "() that the node does not have",
              );
            }
            when = predicate;
          }
          fields.set(key, {
            defaultValue: schema.defaultValue,
            derived: schema.setter === null,
            field: getterName,
            getterTable: getter.getterTable,
            isEqual: schema.isEqual,
            key: key,
            kind: "ownField",
            schema: schema,
            when: when,
          });
          continue;
        }
        var method = prototype[getter];

        if (!(typeof method === "function")) {
          formatDevErrorMessage(
            klass.name +
              ': serialization schema field "' +
              key +
              '" has no getter ' +
              getter +
              "(); name one with withAccessors({getter}) or declare {getter: null} if it is deliberately not exported",
          );
        }
        fields.set(key, {
          defaultValue: schema.defaultValue,
          derived: schema.setter === null,
          getter: method,
          isEqual: schema.isEqual,
          key: key,
          kind: "method",
          schema: schema,
        });
      }
      return fields.size === 0
        ? EMPTY_GETTERS
        : [].concat(Array.from(fields.values()));
    }

    function ownFieldRecord(node) {
      return node;
    }

    function validateOwnFields(record, node) {
      if (record.ownFieldsValidated) {
        return;
      }
      var klass = record.config.klass;
      var fields = ownFieldRecord(node);
      var _getCompiled = getCompiled(record),
        getters = _getCompiled.getters,
        setters = _getCompiled.setters;
      for (var entries of [getters, setters]) {
        for (var entry of entries) {
          if (entry.kind === "ownField") {
            if (!hasOwnKey(fields, entry.field)) {
              formatDevErrorMessage(
                klass.name +
                  ': serialization schema field "' +
                  entry.key +
                  '" names a node field ' +
                  entry.field +
                  " that the node does not have. Check the spelling; a field declared without an initializer is not an own property until the constructor assigns it",
              );
            }
          }
        }
      }

      record.ownFieldsValidated = true;
    }

    function $writeCompiledGetters(node, getters, json, compact) {
      for (var i = 0; i < getters.length; i++) {
        var entry = getters[i];
        if (compact && entry.derived) {
          continue;
        }
        var value = void 0;
        if (entry.kind === "ownField") {
          var stored = ownFieldRecord(node)[entry.field];

          value =
            entry.getterTable === undefined
              ? stored
              : hasOwnKey(entry.getterTable, stored)
                ? entry.getterTable[stored]
                : undefined;
        } else {
          value = entry.getter.call(node);
        }
        if (entry.kind === "ownField" && entry.when !== undefined) {
          if ($isCompactDefaultFor(entry, value) || !entry.when.call(node)) {
            value = undefined;
          }
        }
        if (compact && $isCompactDefaultFor(entry, value)) {
          continue;
        }

        json[entry.key] = value;
      }
    }

    function $isCompactDefaultFor(rule, value) {
      var defaultValue = rule.defaultValue,
        isEqual = rule.isEqual;
      return (
        value === undefined ||
        value === defaultValue ||
        (isEqual !== undefined && isEqual(value, defaultValue))
      );
    }

    function compactDefaultTest(getters) {
      var byKey;
      return function (key, value) {
        if (byKey === undefined) {
          byKey = new Map(
            getters.map(function (entry) {
              return [entry.key, entry];
            }),
          );
        }
        var entry = byKey.get(key);

        return entry !== undefined && $isCompactDefaultFor(entry, value);
      };
    }

    function setterDefault(entry) {
      var setterTable = entry.setterTable,
        schema = entry.schema;
      var defaultValue = schema.defaultValue;
      return setterTable === undefined
        ? defaultValue
        : setterTable[String(defaultValue)];
    }
    function compileSetters(klass) {
      var prototype = klass.prototype;
      var fields = new Map();
      var _getComposedSchema2 = getComposedSchema(klass),
        fieldsBaseFirst = _getComposedSchema2.fieldsBaseFirst;

      for (var _ref82 of fieldsBaseFirst) {
        var key = _ref82[0];
        var schema = _ref82[1];
        var setter = resolveSetterAccessor(klass, key, schema);
        if (setter === null) {
          continue;
        }
        if (isSchemaField(setter)) {
          var setterName = setter.field;

          if (!(setterName !== "__proto__")) {
            formatDevErrorMessage(
              klass.name +
                ': serialization schema field "' +
                key +
                '" cannot be applied to __proto__',
            );
          }

          if (setter.setterTable !== undefined) {
            var setterTable = setter.setterTable;
            var meta = schema.meta;
            for (var value of meta.kind === "enum"
              ? meta.values
              : [schema.defaultValue]) {
              if (!hasOwnKey(setterTable, String(value))) {
                formatDevErrorMessage(
                  klass.name +
                    ': serialization schema field "' +
                    key +
                    '" has no setterTable entry for ' +
                    JSON.stringify(value) +
                    ", which its schema can produce; a parsed value the table does not map is stored as the encoded default, so the table must map every value the schema produces",
                );
              }
            }
          }
          fields.set(key, {
            field: setterName,
            key: key,
            kind: "ownField",
            schema: schema,
            setterTable: setter.setterTable,
          });
          continue;
        }
        var method = prototype[setter];

        if (!(typeof method === "function")) {
          formatDevErrorMessage(
            klass.name +
              ': serialization schema field "' +
              key +
              '" has no setter ' +
              setter +
              "(); name one with withAccessors or declare {setter: null} if it is derived on import",
          );
        }
        fields.set(key, {
          key: key,
          kind: "field",
          schema: schema,
          setter: method,
        });
      }
      return fields.size === 0
        ? EMPTY_SETTERS
        : [].concat(Array.from(fields.values()));
    }

    function resolveGenerated(klass, ownNodeConfig, tables) {
      var declared;
      var declaringKlass = klass;
      for (var _ref84 of iterStaticNodeConfigChain(klass)) {
        var currentKlass = _ref84.klass;
        var config = _ref84.ownNodeConfig;
        if (config && config.generated !== undefined) {
          if (declared === undefined) {
            declared = config.generated;
            declaringKlass = currentKlass;
          } else if (config.generated === declared) {
            declaringKlass = currentKlass;
          }
        }
      }
      if (declared === undefined) {
        return null;
      }
      if (declaringKlass === klass) {
        return declared;
      }
      {
        if (
          !!(
            ownNodeConfig !== undefined &&
            ownNodeConfig.generated === declared &&
            hasOwnKey(klass.prototype, PROTOTYPE_CONFIG_METHOD)
          )
        ) {
          formatDevErrorMessage(
            klass.name +
              ": $config names the generated JSON code that " +
              declaringKlass.name +
              " declared; generated code is inherited wherever it still applies, so omit it",
          );
        }
      }
      return sameCompiledTables(
        tables,
        getCompiled(getNodeClassRecord(declaringKlass)),
      )
        ? declared
        : null;
    }

    function sameCompiledTables(a, b) {
      if (
        a.getters.length !== b.getters.length ||
        a.setters.length !== b.setters.length
      ) {
        return false;
      }
      for (var i = 0; i < a.getters.length; i++) {
        var x = a.getters[i];
        var y = b.getters[i];
        if (
          x.kind !== y.kind ||
          x.key !== y.key ||
          x.schema !== y.schema ||
          x.derived !== y.derived ||
          x.isEqual !== y.isEqual ||
          !Object.is(x.defaultValue, y.defaultValue) ||
          (x.kind === "ownField" &&
            y.kind === "ownField" &&
            (x.field !== y.field ||
              (x.getterTable === undefined) !== (y.getterTable === undefined)))
        ) {
          return false;
        }
      }
      for (var _i9 = 0; _i9 < a.setters.length; _i9++) {
        var _x = a.setters[_i9];
        var _y = b.setters[_i9];
        if (
          _x.kind !== _y.kind ||
          _x.key !== _y.key ||
          _x.schema !== _y.schema ||
          (_x.kind === "ownField" &&
            _y.kind === "ownField" &&
            (_x.field !== _y.field ||
              (_x.setterTable === undefined) !==
                (_y.setterTable === undefined)))
        ) {
          return false;
        }
      }
      return true;
    }

    function $walkFromCompiled(node, getters, compact) {
      var json = compact
        ? {
            type: node.__type,
          }
        : {};
      if ($isElementNode(node)) {
        json.children = [];
      }
      $writeCompiledGetters(node, getters, json, compact);
      if (!compact) {
        json.type = node.__type;

        json.version = 1;
      }
      return json;
    }

    function $exportNodeJSONOnce(node, compact) {
      var record = getNodeClassRecord(node.constructor);
      var compiled = getCompiled(record);
      var generated = compiled.generated,
        isCompactDefault = compiled.isCompactDefault;
      var exporter =
        generated === null
          ? undefined
          : compact
            ? generated.exportCompactJSON
            : generated.exportJSON;
      {
        validateOwnFields(record, node);
      }
      return exporter === undefined
        ? $walkFromCompiled(node, compiled.getters, compact)
        : compact
          ? exporter(node, isCompactDefault)
          : exporter(node);
    }

    function $applyImportJSON(node, serializedNode) {
      {
        if (
          !(
            $isEphemeral(node) ||
            getActiveEditor()._cloneNotNeeded.has(node.__key)
          )
        ) {
          formatDevErrorMessage(
            "$applyImportJSON: node " +
              node.constructor.name +
              " with key " +
              node.__key +
              " was not constructed by this update; use updateFromJSON instead",
          );
        }
      }

      var self =
        node.__state || serializedNode[NODE_STATE_KEY] !== undefined
          ? $updateStateFromJSON(node, serializedNode)
          : node;
      return $applyJSONSetters(self, serializedNode);
    }

    function $applyJSONSetters(node, serializedNode) {
      var record = getNodeClassRecord(node.constructor);
      {
        validateOwnFields(record, node);
      }
      var _getCompiled2 = getCompiled(record),
        flatStates = _getCompiled2.flatStates,
        generated = _getCompiled2.generated,
        setters = _getCompiled2.setters;
      var self = $applyFlatStates(node, serializedNode, flatStates);
      if (generated !== null && generated.updateFromJSON !== undefined) {
        return generated.updateFromJSON(self, serializedNode);
      }
      return $walkSetters(self, serializedNode, setters);
    }

    function $applyFlatStates(node, serializedNode, flatStates) {
      var self = node;
      var _loop2 = function _loop2() {
        var stateConfig = flatStates[i];

        var raw = serializedNode[stateConfig.key];
        if (raw !== undefined) {
          var parsed = stateConfig.parse(raw);

          self = $setState(self, stateConfig, function () {
            return parsed;
          });
        }
      };
      for (var i = 0; i < flatStates.length; i++) {
        _loop2();
      }
      return self;
    }

    function $walkSetters(node, serializedNode, setters) {
      for (var i = 0; i < setters.length; i++) {
        var entry = setters[i];

        var parsed = entry.schema(serializedNode[entry.key]);
        if (entry.kind === "ownField") {
          ownFieldRecord(node)[entry.field] =
            entry.setterTable === undefined
              ? parsed
              : hasOwnKey(entry.setterTable, parsed)
                ? entry.setterTable[parsed]
                : setterDefault(entry);
        } else {
          entry.setter.call(node, parsed);
        }
      }
      return node;
    }

    function getStaticNodeConfig(klass) {
      return getNodeClassRecord(klass).config;
    }

    function buildNodeClassRecord(klass) {
      var nodeConfigRecord =
        klass.prototype != null && PROTOTYPE_CONFIG_METHOD in klass.prototype
          ? klass.prototype[PROTOTYPE_CONFIG_METHOD]()
          : undefined;
      var isAbstract = isAbstractNodeClass(klass);

      var ownGetType =
        !isAbstract && hasOwnStaticMethod(klass, "getType")
          ? klass.getType
          : undefined;
      var nodeType =
        ownGetType && !(SYNTHESIZED_GET_TYPE in ownGetType)
          ? ownGetType.call(klass)
          : undefined;
      var ownNodeConfig;
      var ownNodeType = nodeType;
      if (nodeConfigRecord) {
        if (nodeType) {
          ownNodeConfig = nodeConfigRecord[nodeType];
        } else {
          for (var _ref86 of Object.entries(nodeConfigRecord)) {
            var k = _ref86[0];
            var v = _ref86[1];
            ownNodeType = k;
            ownNodeConfig = v;
          }

          if (!ownNodeConfig) {
            for (var symbolKey of Object.getOwnPropertySymbols(
              nodeConfigRecord,
            )) {
              var symbolConfig = nodeConfigRecord[symbolKey];
              if (symbolConfig) {
                ownNodeConfig = symbolConfig;
                break;
              }
            }
          }
        }
      }
      var record = {
        compiled: undefined,
        composed: undefined,
        config: {
          declaresOwnConfig: hasOwnKey(
            klass.prototype,
            PROTOTYPE_CONFIG_METHOD,
          ),
          klass: klass,
          ownNodeConfig: ownNodeConfig,
          ownNodeType: ownNodeType,
        },
        ownFieldsValidated: false,
      };

      NODE_CLASS_CACHE.set(klass, record);

      try {
        var setters = compileSetters(klass);
        var getters = compileGetters(klass);
        var composed = getComposedSchema(klass);

        var generated = resolveGenerated(klass, ownNodeConfig, {
          getters: getters,
          setters: setters,
        });
        record.compiled = {
          flatStates: composed.flatStates,
          generated: generated === null ? null : generated(composed.fields),
          getters: getters,
          isCompactDefault: compactDefaultTest(getters),
          setters: setters,
        };
        injectSynthesizedStatics(klass, isAbstract, ownNodeType, ownNodeConfig);

        injectSynthesizedAfterCloneFrom(klass);
        injectDeclaredIsInline(klass, ownNodeConfig);
      } catch (error) {
        NODE_CLASS_CACHE["delete"](klass);
        throw error;
      }
      return record;
    }
    function synthesizedIsInlineTrue() {
      return true;
    }
    function synthesizedIsInlineFalse() {
      return false;
    }

    function isSynthesizedIsInline(isInline) {
      return (
        isInline === synthesizedIsInlineTrue ||
        isInline === synthesizedIsInlineFalse
      );
    }

    function injectDeclaredIsInline(klass, ownNodeConfig) {
      if (
        !ownNodeConfig ||
        ownNodeConfig.inline === undefined ||
        !hasOwnKey(klass.prototype, PROTOTYPE_CONFIG_METHOD) ||
        Object.prototype.hasOwnProperty.call(klass.prototype, "isInline")
      ) {
        return;
      }
      Object.defineProperty(klass.prototype, "isInline", {
        configurable: true,
        value: ownNodeConfig.inline
          ? synthesizedIsInlineTrue
          : synthesizedIsInlineFalse,
        writable: true,
      });
    }

    function injectSynthesizedStatics(
      klass,
      isAbstract,
      ownNodeType,
      ownNodeConfig,
    ) {
      if (!isAbstract && ownNodeType) {
        if (!hasOwnStaticMethod(klass, "getType")) {
          var synthesizedForKlass = klass;
          var synthesizedGetType = function synthesizedGetType() {
            if (this !== synthesizedForKlass) {
              return _LexicalNode5.getType.call(this);
            }
            return ownNodeType;
          };

          synthesizedGetType[SYNTHESIZED_GET_TYPE] = true;
          klass.getType = synthesizedGetType;
        }
        if (!hasOwnStaticMethod(klass, "clone")) {
          if (IS_UNOPTIMIZED_DEV_BUILD) {
            if (!(klass.length === 0)) {
              formatDevErrorMessage(
                klass.name +
                  " (type " +
                  ownNodeType +
                  ") must implement a static clone method since its constructor has " +
                  String(klass.length) +
                  " required arguments (expecting 0). Use an explicit default in the first argument of your constructor(prop: T=X, nodeKey?: NodeKey).",
              );
            }
          }
          klass.clone = function (prevNode, internalSkipAfterCloneFrom) {
            setPendingNodeToClone(prevNode);
            var node = new klass();

            if (internalSkipAfterCloneFrom !== INTERNAL_SKIP_AFTER_CLONE_FROM) {
              node.afterCloneFrom(prevNode);
            }
            return node;
          };
        }
        if (!hasOwnStaticMethod(klass, "importJSON")) {
          if (IS_UNOPTIMIZED_DEV_BUILD) {
            if (!(klass.length === 0)) {
              formatDevErrorMessage(
                klass.name +
                  " (type " +
                  ownNodeType +
                  ") must implement a static importJSON method since its constructor has " +
                  String(klass.length) +
                  " required arguments (expecting 0). Use an explicit default in the first argument of your constructor(prop: T=X, nodeKey?: NodeKey).",
              );
            }
          }
          klass.importJSON =
            (ownNodeConfig && ownNodeConfig.$importJSON) ||
            synthesizeImportJSON(klass);
        }
        if (!hasOwnStaticMethod(klass, "importDOM") && ownNodeConfig) {
          var importDOM = ownNodeConfig.importDOM;
          if (importDOM) {
            klass.importDOM = function () {
              return importDOM;
            };
          }
        }

        var proto = klass.prototype;
        if (
          hasOwnKey(proto, "getTextContent") &&
          !hasOwnKey(proto, "getTextContentSize")
        ) {
          klass.prototype.getTextContentSize =
            _LexicalNode5.prototype.getTextContentSize;
        }
      }
    }

    function schemaFieldNames(schema) {
      var names = [];
      for (var accessor of [schema.getter, schema.setter]) {
        if (
          isSchemaField(accessor) &&
          accessor.field !== "__proto__" &&
          !names.includes(accessor.field)
        ) {
          names.push(accessor.field);
        }
      }
      return names;
    }

    function injectSynthesizedAfterCloneFrom(klass) {
      var _loop3 = function _loop3() {
          var currentKlass = _ref88.klass;
          var ownNodeConfig = _ref88.ownNodeConfig;
          var prototype = currentKlass.prototype;
          if (hasOwnKey(prototype, "afterCloneFrom")) {
            return 0;
          }

          var fields = ownSchemaFields(currentKlass);
          if (fields.length === 0) {
            return 0;
          }

          var superPrototype = Object.getPrototypeOf(prototype);

          var generated =
            ownNodeConfig && ownNodeConfig.generated !== undefined
              ? getCompiled(getNodeClassRecord(currentKlass)).generated
              : null;
          var copyFields =
            (generated !== null && generated.afterCloneFrom) ||
            function (node, prevNode) {
              var self = node;
              var prev = prevNode;
              for (var i = 0; i < fields.length; i++) {
                var field = fields[i];
                self[field] = prev[field];
              }
            };
          prototype.afterCloneFrom = function (prevNode) {
            superPrototype.afterCloneFrom.call(this, prevNode);
            copyFields(this, prevNode);
          };
          prototype.afterCloneFrom[SYNTHESIZED_AFTER_CLONE_FROM] = true;
        },
        _ret;
      for (var _ref88 of iterStaticNodeConfigChain(klass)) {
        _ret = _loop3();
        if (_ret === 0) continue;
      }
    }

    var SYNTHESIZED_AFTER_CLONE_FROM = "__lexicalSynthesizedAfterCloneFrom";

    function declaredSchemaFields(klass) {
      var _getComposedSchema3 = getComposedSchema(klass),
        declaredBy = _getComposedSchema3.declaredBy,
        fieldsBaseFirst = _getComposedSchema3.fieldsBaseFirst;
      var fields = [];
      for (var _ref90 of fieldsBaseFirst) {
        var key = _ref90[0];
        var schema = _ref90[1];
        if (declaredBy.get(key) !== klass) {
          continue;
        }
        for (var field of schemaFieldNames(schema)) {
          if (!fields.includes(field)) {
            fields.push(field);
          }
        }
      }
      return fields;
    }

    function ownSchemaFields(klass) {
      var declared = declaredSchemaFields(klass);
      if (declared.length === 0) {
        return declared;
      }
      var inherited = new Set();
      for (var _ref92 of iterStaticNodeConfigChain(klass)) {
        var currentKlass = _ref92.klass;
        if (currentKlass !== klass) {
          for (var field of declaredSchemaFields(currentKlass)) {
            inherited.add(field);
          }
        }
      }
      return inherited.size === 0
        ? declared
        : declared.filter(function (field) {
            return !inherited.has(field);
          });
    }

    function synthesizeImportJSON(klass) {
      return function (serializedNode) {
        var node = $create(klass);
        return node.updateFromJSON === _LexicalNode5.prototype.updateFromJSON
          ? $applyImportJSON(node, serializedNode)
          : node.updateFromJSON(serializedNode);
      };
    }

    function* iterStaticNodeConfigChain(klass) {
      for (
        var current = klass;
        current &&
        (current === _LexicalNode5 || $isLexicalNode(current.prototype));
      ) {
        var config = getStaticNodeConfig(current);

        var declared = config.declaresOwnConfig;
        yield declared
          ? config
          : babelHelpers["extends"]({}, config, {
              ownNodeConfig: undefined,
            });

        current =
          (declared &&
            config.ownNodeConfig &&
            config.ownNodeConfig["extends"]) ||
          getSuperclassOf(current);
      }
    }

    function getRegisteredSubtypeMap(nodes) {
      var subtypes = new Map();
      var klassByType = new Map();
      for (var klass of nodes) {
        var _getStaticNodeConfig2 = getStaticNodeConfig(klass),
          ownNodeType = _getStaticNodeConfig2.ownNodeType;
        if (ownNodeType) {
          klassByType.set(ownNodeType, klass);
          subtypes.set(ownNodeType, new Set());
        }
      }
      for (var _ref94 of klassByType) {
        var type = _ref94[0];
        var _klass = _ref94[1];
        for (var _ref96 of iterStaticNodeConfigChain(_klass)) {
          var _ownNodeType = _ref96.ownNodeType;
          var bucket = _ownNodeType && subtypes.get(_ownNodeType);
          if (bucket) {
            bucket.add(type);
          }
        }
      }
      return subtypes;
    }

    function $create(klass) {
      var editor = $getEditor();
      errorOnReadOnly();
      var registeredNode = editor.resolveRegisteredNodeAfterReplacements(
        editor.getRegisteredNode(klass),
      );
      var node = new registeredNode.klass();

      return registeredNode.replace === null
        ? node
        : $applyNodeReplacement(node);
    }

    var $findMatchingParent = function $findMatchingParent(
      startingNode,
      findFn,
    ) {
      var curr = startingNode;
      while (curr != null && !$isRootNode(curr)) {
        if (findFn(curr)) {
          return curr;
        }
        curr = curr.getParent();
      }
      return null;
    };

    function $createChildrenArray(element, nodeMap) {
      var children = [];
      var nodeKey = element.__first;
      while (nodeKey !== null) {
        var node =
          nodeMap === null ? $getNodeByKey(nodeKey) : nodeMap.get(nodeKey);
        if (node === null || node === undefined) {
          {
            formatDevErrorMessage(
              "$createChildrenArray: node does not exist in nodeMap",
            );
          }
        }
        children.push(nodeKey);
        nodeKey = node.__next;
      }
      return children;
    }

    function getSuperclassOf(klass) {
      var viaStatic = Object.getPrototypeOf(klass);
      if (typeof viaStatic === "function" && viaStatic !== Function.prototype) {
        return viaStatic;
      }

      var parentProto =
        klass.prototype && Object.getPrototypeOf(klass.prototype);
      return parentProto ? parentProto.constructor : null;
    }

    function editorStateHasDirtySelection(editorState, editor) {
      var currentSelection = editor.getEditorState()._selection;
      var pendingSelection = editorState._selection;

      if (pendingSelection !== null) {
        if (pendingSelection.dirty || !pendingSelection.is(currentSelection)) {
          return true;
        }
      } else if (currentSelection !== null) {
        return true;
      }
      return false;
    }
    function cloneEditorState(current) {
      return new _EditorState(
        cloneMap(current._nodeMap),
        null,
        current._slotsUsed,
      );
    }
    function createEmptyEditorState() {
      return new _EditorState(
        new Map([["root", $createRootNode()]]),
        null,
        false,
      );
    }
    function $exportNodeToJSON(node) {
      var nodeClass = node.constructor;

      var serializedNode = $exportNodeJSON(node);
      if ($isElementNode(node)) {
        var serializedChildren = serializedNode.children;
        var children = node.getChildren();
        for (var i = 0; i < children.length; i++) {
          serializedChildren.push($exportNodeToJSON(children[i]));
        }
      }

      var slotNames = $getSlotNames(node);
      if (slotNames.length > 0) {
        var serializedSlots = {};
        for (var name of slotNames) {
          var slotNode = $getSlot(node, name);
          if (!(slotNode !== null)) {
            formatDevErrorMessage(
              "LexicalNode: Node " +
                nodeClass.name +
                ' has slot "' +
                name +
                '" but it resolved to no node during export.',
            );
          }
          serializedSlots[name] = $exportNodeToJSON(slotNode);
        }
        serializedNode.$slots = serializedSlots;
      }

      return serializedNode;
    }

    function $isEditorState(x) {
      return x instanceof _EditorState;
    }
    var _EditorState = (function () {
      function EditorState(nodeMap, selection, slotsUsed) {
        if (selection === void 0) {
          selection = null;
        }
        if (slotsUsed === void 0) {
          slotsUsed = false;
        }
        this._nodeMap = nodeMap;
        this._movedNodes = null;
        this._splitNodes = null;
        this._textEdits = null;
        this._selection = selection || null;
        this._flushSync = false;
        this._readOnly = false;
        this._parsed = false;
        this._slotsUsed = slotsUsed;
      }
      var _proto13 = EditorState.prototype;
      _proto13.isEmpty = function isEmpty() {
        return this._nodeMap.size <= 1 && this._selection === null;
      };
      _proto13.read = function read(callbackFn, options) {
        return readEditorState(
          (options && options.editor) || null,
          this,
          callbackFn,
        );
      };
      _proto13.clone = function clone(selection) {
        var editorState = new EditorState(
          this._nodeMap,
          selection === undefined ? this._selection : selection,
          this._slotsUsed,
        );
        editorState._readOnly = true;

        editorState._parsed = this._parsed;
        return editorState;
      };
      _proto13.toJSON = function toJSON(compactOrOptions) {
        var _this15 = this;

        var options =
          typeof compactOrOptions === "object" && compactOrOptions !== null
            ? compactOrOptions
            : null;
        var compact = options
          ? options.compact === true
          : compactOrOptions === true;
        var editor = options ? options.editor : undefined;
        return $withCompactExport(compact, function () {
          return readEditorState(
            editor || internalGetActiveEditor(),
            _this15,
            function () {
              return INTERNAL_$withExportMemo(function () {
                return {
                  root: $exportNodeToJSON($getRoot()),
                };
              });
            },
          );
        });
      };
      return EditorState;
    })();
    var _ArtificialNode__DO_NOT_USE = (function (_ElementNode3) {
      function ArtificialNode__DO_NOT_USE() {
        return _ElementNode3.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(ArtificialNode__DO_NOT_USE, _ElementNode3);
      var _proto14 = ArtificialNode__DO_NOT_USE.prototype;
      _proto14.$config = function $config() {
        return this.config("artificial", {
          extends: _ElementNode4,
        });
      };
      _proto14.createDOM = function createDOM(config) {
        var dom = $getDocument().createElement("div");
        return dom;
      };
      return ArtificialNode__DO_NOT_USE;
    })(_ElementNode4);
    var _LineBreakNode = (function (_LexicalNode4) {
      function LineBreakNode() {
        return _LexicalNode4.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(LineBreakNode, _LexicalNode4);
      var _proto15 = LineBreakNode.prototype;
      _proto15.$config = function $config() {
        return this.config("linebreak", {
          extends: _LexicalNode5,
          generated: GENERATED_LINEBREAK,
          importDOM: {
            br: function br(node) {
              if (
                isOnlyChildInBlockNode(node) ||
                isLastChildInBlockNode(node)
              ) {
                return null;
              }
              return {
                conversion: $convertLineBreakElement,
                priority: 0,
              };
            },
          },
        });
      };
      _proto15.getTextContent = function getTextContent() {
        return "\n";
      };
      _proto15.createDOM = function createDOM() {
        return $getDocument().createElement("br");
      };
      _proto15.updateDOM = function updateDOM() {
        return false;
      };
      _proto15.isInline = function isInline() {
        return true;
      };
      return LineBreakNode;
    })(_LexicalNode5);

    function $convertLineBreakElement(node) {
      return {
        node: $createLineBreakNode(),
      };
    }

    function $createLineBreakNode() {
      return $applyNodeReplacement(new _LineBreakNode());
    }

    function $isLineBreakNode(node) {
      return node instanceof _LineBreakNode;
    }

    function isOnlyChildInBlockNode(node) {
      var parentElement = node.parentElement;
      if (parentElement !== null && isBlockDomNode(parentElement)) {
        var firstChild = parentElement.firstChild;
        if (
          firstChild === node ||
          (firstChild.nextSibling === node &&
            isWhitespaceDomTextNode(firstChild))
        ) {
          var lastChild = parentElement.lastChild;
          if (
            lastChild === node ||
            (lastChild.previousSibling === node &&
              isWhitespaceDomTextNode(lastChild))
          ) {
            return true;
          }
        }
      }
      return false;
    }

    function isLastChildInBlockNode(node) {
      var parentElement = node.parentElement;
      if (parentElement !== null && isBlockDomNode(parentElement)) {
        var firstChild = parentElement.firstChild;
        if (
          firstChild === node ||
          (firstChild.nextSibling === node &&
            isWhitespaceDomTextNode(firstChild))
        ) {
          return false;
        }

        var lastChild = parentElement.lastChild;
        if (
          lastChild === node ||
          (lastChild.previousSibling === node &&
            isWhitespaceDomTextNode(lastChild))
        ) {
          return true;
        }
      }
      return false;
    }
    function isWhitespaceDomTextNode(node) {
      return (
        isDOMTextNode(node) && /^( |\t|\r?\n)+$/.test(node.textContent || "")
      );
    }

    var unrecognizedReadModeWarning = warnOnlyOnce(
      "editor.read() was called with a first argument that is not a read mode, " +
        "so it read the editor's committed state without flushing pending " +
        "updates. Pass one of 'force-commit', 'pending' or 'latest', or a state " +
        "of this editor.",
    );

    function createInputState() {
      return {
        collapsedSelectionFormat: {
          format: 0,
          key: "root",
          offset: 0,
          style: "",
          timeStamp: 0,
        },
        composedSegmentedKey: null,
        compositionPhase: "idle",
        hadOrphanedCompositionEvents: false,
        handledSelectionCommandTimeoutId: null,
        isInsertLineBreak: false,
        isInsertTextAfterHandledSelectionCommand: false,
        isSelectionChangeFromDOMUpdate: false,
        isSelectionChangeFromMouseDown: false,
        isShiftKeyDown: false,
        lastBeforeInputInsertTextTimeStamp: 0,
        lastKeyCode: null,
        lastKeyDownTimeStamp: 0,
        lastPointerType: "",
        mouseDrag: null,
        postDeleteSelectionToRestore: null,
        savedInputMode: undefined,
        selectionChangeFromDOMUpdatePoints: null,
        unprocessedBeforeInputData: null,
      };
    }

    function defaultOnWarn(error) {
      {
        throw error;
      }
    }
    var DEFAULT_SKIP_INITIALIZATION = false;

    var COMMAND_PRIORITY_EDITOR = 0;

    var COMMAND_PRIORITY_LOW = 1;

    var COMMAND_PRIORITY_NORMAL = 2;

    var COMMAND_PRIORITY_HIGH = 3;

    var COMMAND_PRIORITY_CRITICAL = 4;

    var COMMAND_PRIORITY_BEFORE_EDITOR = -8;

    var COMMAND_PRIORITY_BEFORE_LOW = -7;

    var COMMAND_PRIORITY_BEFORE_NORMAL = -6;

    var COMMAND_PRIORITY_BEFORE_HIGH = -5;

    var COMMAND_PRIORITY_BEFORE_CRITICAL = -4;
    function normalizePriority(priority) {
      return priority & 7;
    }

    function resetEditor(
      editor,
      prevRootElement,
      nextRootElement,
      pendingEditorState,
      options,
    ) {
      var keyNodeMap = editor._keyToDOMMap;
      keyNodeMap.clear();
      editor._editorState = createEmptyEditorState();
      editor._pendingEditorState = pendingEditorState;
      editor._compositionKey = null;
      editor._dirtyType = NO_DIRTY_NODES;
      editor._cloneNotNeeded.clear();
      editor._dirtyLeaves = new Set();
      editor._dirtyElements.clear();
      editor._normalizedNodes = new Set();
      if (!options || !options.preserveUpdateQueue) {
        editor._updateTags = new Set();
        editor._updates = [];
        editor._cascadeCount = 0;
      }
      editor._blockCursorElement = null;
      if (editor._inputState.handledSelectionCommandTimeoutId !== null) {
        clearTimeout(editor._inputState.handledSelectionCommandTimeoutId);
      }
      if (prevRootElement !== null) {
        restoreInputModeIOS(editor, prevRootElement);
      }
      editor._inputState = createInputState();
      var observer = editor._observer;
      if (observer !== null) {
        observer.disconnect();
        editor._observer = null;
      }

      if (prevRootElement !== null) {
        prevRootElement.textContent = "";
        clearNodeKeyOnDOMNode(prevRootElement, editor);
      }
      if (nextRootElement !== null) {
        nextRootElement.textContent = "";
        keyNodeMap.set("root", nextRootElement);

        setNodeKeyOnDOMNode(nextRootElement, editor, "root");
      }
    }
    function initializeConversionCache(nodes, additionalConversions) {
      var conversionCache = new Map();
      var handledConversions = new Set();
      var addConversionsToCache = function addConversionsToCache(map) {
        Object.keys(map).forEach(function (key) {
          var currentCache = conversionCache.get(key);
          if (currentCache === undefined) {
            currentCache = [];
            conversionCache.set(key, currentCache);
          }
          currentCache.push(map[key]);
        });
      };
      nodes.forEach(function (node) {
        var importDOM = node.klass.importDOM;
        if (importDOM == null || handledConversions.has(importDOM)) {
          return;
        }
        handledConversions.add(importDOM);
        var map = importDOM.call(node.klass);
        if (map !== null) {
          addConversionsToCache(map);
        }
      });
      if (additionalConversions) {
        addConversionsToCache(additionalConversions);
      }
      return conversionCache;
    }

    function getTransformSetFromKlass(klass) {
      var transforms = new Set();
      var staticTransforms = new Set();
      for (var _ref98 of iterStaticNodeConfigChain(klass)) {
        var currentKlass = _ref98.klass;
        var ownNodeConfig = _ref98.ownNodeConfig;
        var staticTransform = currentKlass.transform;
        if (!staticTransforms.has(staticTransform)) {
          staticTransforms.add(staticTransform);
          var transform = currentKlass.transform();
          if (transform) {
            transforms.add(transform);
          }
        }
        if (ownNodeConfig) {
          var $transform = ownNodeConfig.$transform;
          if ($transform) {
            transforms.add($transform);
          }
        }
      }
      return transforms;
    }

    var DEFAULT_EDITOR_DOM_CONFIG = {
      $createDOM: function $createDOM(node, editor) {
        return node.createDOM(editor._config, editor);
      },
      $decorateDOM: function $decorateDOM(_node, _prevNode, _dom, _editor) {},
      $exportDOM: function $exportDOM(node, editor) {
        var registeredNode = getRegisteredNode(editor, node.getType());

        return registeredNode && registeredNode.exportDOM !== undefined
          ? registeredNode.exportDOM(editor, node)
          : node.exportDOM(editor);
      },
      $extractWithChild: function $extractWithChild(
        node,
        childNode,
        selection,
        destination,
        _editor,
      ) {
        return (
          $isElementNode(node) &&
          node.extractWithChild(childNode, selection, destination)
        );
      },
      $getDOMSlot: function $getDOMSlot(node, dom, _editor) {
        return node.getDOMSlot(dom);
      },
      $getSlotTargetElement: function $getSlotTargetElement(
        _node,
        _slotName,
        _hostDom,
        _editor,
      ) {
        return null;
      },
      $shouldExclude: function $shouldExclude(node, _selection, _editor) {
        return $isElementNode(node) && node.excludeFromCopy("html");
      },
      $shouldInclude: function $shouldInclude(node, selection, _editor) {
        return selection ? node.isSelected(selection) : true;
      },
      $updateDOM: function $updateDOM(nextNode, prevNode, dom, editor) {
        return nextNode.updateDOM(prevNode, dom, editor._config);
      },
    };

    function createEditor(editorConfig) {
      var config = editorConfig || {};
      var activeEditor = internalGetActiveEditor();
      var theme = config.theme || {};
      var parentEditor =
        editorConfig === undefined ? activeEditor : config.parentEditor || null;
      var disableEvents = config.disableEvents || false;
      var editorState = createEmptyEditorState();
      var namespace =
        config.namespace ||
        (parentEditor !== null ? parentEditor._config.namespace : createUID());
      var initialEditorState = config.editorState;
      var nodes = [
        _RootNode,
        _TextNode2,
        _LineBreakNode,
        _TabNode,
        _ParagraphNode,
        _ArtificialNode__DO_NOT_USE,
      ].concat(Array.from(config.nodes || []));
      var onError = config.onError,
        onWarn = config.onWarn,
        html = config.html;
      var isEditable = config.editable !== undefined ? config.editable : true;
      var registeredNodes;
      if (editorConfig === undefined && activeEditor !== null) {
        registeredNodes = activeEditor._nodes;
      } else {
        registeredNodes = new Map();
        var _loop4 = function _loop4() {
          var klass = nodes[i];
          var replace = null;
          var replaceWithKlass = null;
          if (klass && typeof klass === "object") {
            var options = klass;
            klass = options.replace;
            replace = options["with"];
            replaceWithKlass = options.withKlass || null;
          }
          if (
            typeof klass !== "function" ||
            !klass.prototype ||
            !(
              klass === _LexicalNode5 ||
              klass.prototype instanceof _LexicalNode5
            )
          ) {
            var version = "<unknown>";
            try {
              version = JSON.parse(LEXICAL_VERSION);
            } catch (_unused2) {}
            {
              formatDevErrorMessage(
                "createEditor: nodes[" +
                  String(
                    i - nodes.length + (config.nodes ? config.nodes.length : 0),
                  ) +
                  "] " +
                  (typeof klass === "function"
                    ? "" +
                      klass.name +
                      (typeof klass.getType === "function"
                        ? " (type " + String(klass.getType()) + ")"
                        : "")
                    : String(klass)) +
                  " is not a constructor that subclasses LexicalNode from the lexical package used by this editor (" +
                  String(version) +
                  ")",
              );
            }
          }

          void getStaticNodeConfig(klass);

          {
            var name = klass.name;
            var nodeType =
              hasOwnStaticMethod(klass, "getType") && klass.getType();
            if (replaceWithKlass) {
              if (!(replaceWithKlass.prototype instanceof klass)) {
                formatDevErrorMessage(
                  replaceWithKlass.name + " doesn't extend the " + name,
                );
              }
            } else if (replace) {
              console.warn(
                "Override for " +
                  name +
                  " specifies 'replace' without 'withKlass'. 'withKlass' will be required in a future version.",
              );
            }
            if (
              name !== "RootNode" &&
              nodeType !== "root" &&
              nodeType !== "artificial" &&
              klass !== _LexicalNode5
            ) {
              ["getType", "clone"].forEach(function (method) {
                if (!hasOwnStaticMethod(klass, method)) {
                  console.warn(
                    name + ' must implement static "' + method + '" method',
                  );
                }
              });
              if (!hasOwnStaticMethod(klass, "importJSON")) {
                console.warn(
                  name +
                    ' should implement "importJSON" method to ensure JSON and default HTML serialization works as expected',
                );
              }
            }
          }
          {
            validateNodeStructure(klass);
          }
          var type = klass.getType();
          var transforms = getTransformSetFromKlass(klass);
          registeredNodes.set(type, {
            exportDOM:
              html && html["export"] ? html["export"].get(klass) : undefined,
            klass: klass,
            replace: replace,
            replaceWithKlass: replaceWithKlass,
            sharedNodeState: createSharedNodeState(nodes[i]),
            transforms: transforms,
          });
        };
        for (var i = 0; i < nodes.length; i++) {
          _loop4();
        }
      }
      var editor = new _LexicalEditor(
        editorState,
        parentEditor,
        registeredNodes,
        {
          disableEvents: disableEvents,
          dom: babelHelpers["extends"](
            {},
            DEFAULT_EDITOR_DOM_CONFIG,
            editorConfig && editorConfig.dom,
          ),

          namespace: namespace,
          theme: theme,
        },
        onError ? onError : console.error,
        onWarn ? onWarn : defaultOnWarn,
        initializeConversionCache(
          registeredNodes,
          html ? html["import"] : undefined,
        ),
        isEditable,
        editorConfig,
      );
      if (initialEditorState !== undefined) {
        editor._pendingEditorState = initialEditorState;
        editor._dirtyType = FULL_RECONCILE;
      }
      registerDefaultCommandHandlers(editor);
      return editor;
    }
    function triggerListener(listenerMap, listener, args) {
      var unregister = listenerMap.get(listener);
      if (unregister) {
        unregister();
      }
      listenerMap.set(
        listener,
        listener.apply(void 0, Array.from(args)) || undefined,
      );
    }
    function unregisterListener(listenerMap, listener) {
      var unregister = listenerMap.get(listener);
      listenerMap["delete"](listener);
      if (unregister) {
        unregister();
      }
    }
    function registerListener(listenerMap, listener, unregister) {
      listenerMap.set(listener, unregister);
      return unregisterListener.bind(null, listenerMap, listener);
    }
    var _LexicalEditor = (function () {
      function LexicalEditor(
        editorState,
        parentEditor,
        nodes,
        config,
        onError,
        onWarn,
        htmlConversions,
        editable,
        createEditorArgs,
      ) {
        this._createEditorArgs = createEditorArgs;
        this._parentEditor = parentEditor;

        this._rootElement = null;

        this._editorState = editorState;

        this._pendingEditorState = null;

        this._compositionKey = null;
        this._compositionMergeHeld = null;
        this._deferred = [];

        this._keyToDOMMap = new _GenMap();
        this._updates = [];
        this._updating = false;
        this._cascadeCount = 0;

        this._listeners = {
          decorator: new Map(),
          editable: new Map(),
          mutation: new Map(),
          root: new Map(),
          textcontent: new Map(),
          update: new Map(),
        };

        this._commands = new Map();

        this._config = config;

        this._nodes = nodes;

        this._decorators = {};
        this._pendingDecorators = null;

        this._dirtyType = NO_DIRTY_NODES;
        this._cloneNotNeeded = new Map();
        this._dirtyLeaves = new Set();
        this._dirtyElements = new Map();
        this._normalizedNodes = new Set();
        this._updateTags = new Set();

        this._observer = null;

        this._key = createUID();
        this._onError = onError;
        this._onWarn = onWarn;
        this._htmlConversions = htmlConversions;
        this._editable = editable;
        this._headless = parentEditor !== null && parentEditor._headless;
        this._recordNodeMoves = false;
        this._recordTextEdits = false;
        this._window = null;
        this._blockCursorElement = null;
        this._slotsUsed = false;
        this._keyDownShortcuts = null;
        this._inputState = createInputState();
        this._lastNotifiedSelection = null;
      }
      var _proto16 = LexicalEditor.prototype;
      _proto16.isComposing = function isComposing() {
        return this._compositionKey != null;
      };
      _proto16.registerUpdateListener = function registerUpdateListener(
        listener,
      ) {
        return registerListener(this._listeners.update, listener);
      };
      _proto16.registerEditableListener = function registerEditableListener(
        listener,
      ) {
        return registerListener(this._listeners.editable, listener);
      };
      _proto16.registerDecoratorListener = function registerDecoratorListener(
        listener,
      ) {
        return registerListener(this._listeners.decorator, listener);
      };
      _proto16.registerTextContentListener =
        function registerTextContentListener(listener) {
          return registerListener(this._listeners.textcontent, listener);
        };
      _proto16.registerRootListener = function registerRootListener(listener) {
        var _this16 = this;
        var listenerMap = this._listeners.root;
        return mergeRegister(
          registerListener(
            listenerMap,
            listener,
            listener(this._rootElement, null) || undefined,
          ),
          function () {
            return triggerListener(listenerMap, listener, [
              null,
              _this16._rootElement,
            ]);
          },
        );
      };
      _proto16.registerCommand = function registerCommand(
        command,
        listener,
        priority,
      ) {
        if (priority === undefined) {
          {
            formatDevErrorMessage(
              'Listener for type "command" requires a "priority".',
            );
          }
        }
        var commandsMap = this._commands;
        if (!commandsMap.has(command)) {
          commandsMap.set(command, [
            new _DequeSet(),
            new _DequeSet(),
            new _DequeSet(),
            new _DequeSet(),
            new _DequeSet(),
          ]);
        }
        var listenersInPriorityOrder = commandsMap.get(command);
        if (listenersInPriorityOrder === undefined) {
          {
            formatDevErrorMessage(
              "registerCommand: Command " +
                String(command) +
                " not found in command map",
            );
          }
        }
        var normalizedPriority = normalizePriority(priority);
        var listeners = listenersInPriorityOrder[normalizedPriority];
        if (normalizedPriority !== priority) {
          listeners.addFront(listener);
        } else {
          listeners.addBack(listener);
        }
        return function () {
          listeners["delete"](listener);
          if (
            listenersInPriorityOrder.every(function (listenersSet) {
              return listenersSet.size === 0;
            })
          ) {
            commandsMap["delete"](command);
          }
        };
      };
      _proto16.registerMutationListener = function registerMutationListener(
        klass,
        listener,
        options,
      ) {
        var klassToMutate = this.resolveRegisteredNodeAfterReplacements(
          this.getRegisteredNode(klass),
        ).klass;
        var mutations = this._listeners.mutation;
        var klassSet = mutations.get(listener);
        if (klassSet === undefined) {
          klassSet = new Set();
          mutations.set(listener, klassSet);
        }
        klassSet.add(klassToMutate);
        var skipInitialization = options && options.skipInitialization;
        if (
          !(skipInitialization === undefined
            ? DEFAULT_SKIP_INITIALIZATION
            : skipInitialization)
        ) {
          this.initializeMutationListener(listener, klassToMutate);
        }
        return function () {
          klassSet["delete"](klassToMutate);
          if (klassSet.size === 0) {
            mutations["delete"](listener);
          }
        };
      };
      _proto16.getRegisteredNode = function getRegisteredNode(klass) {
        var registeredNode = this._nodes.get(klass.getType());
        if (registeredNode === undefined) {
          {
            formatDevErrorMessage(
              "Node " +
                klass.name +
                " has not been registered. Ensure node has been passed to createEditor.",
            );
          }
        }
        return registeredNode;
      };
      _proto16.resolveRegisteredNodeAfterReplacements =
        function resolveRegisteredNodeAfterReplacements(registeredNode) {
          while (registeredNode.replaceWithKlass) {
            registeredNode = this.getRegisteredNode(
              registeredNode.replaceWithKlass,
            );
          }
          return registeredNode;
        };
      _proto16.initializeMutationListener = function initializeMutationListener(
        listener,
        klass,
      ) {
        var prevEditorState = this._editorState;
        var nodeMap = getCachedTypeToNodeMap(prevEditorState).get(
          klass.getType(),
        );
        if (!nodeMap) {
          return;
        }
        var nodeMutationMap = new Map();
        for (var k of nodeMap.keys()) {
          nodeMutationMap.set(k, "created");
        }
        if (nodeMutationMap.size > 0) {
          listener(nodeMutationMap, {
            dirtyLeaves: new Set(),
            prevEditorState: prevEditorState,
            updateTags: new Set(["registerMutationListener"]),
          });
        }
      };
      _proto16.registerNodeTransformToKlass =
        function registerNodeTransformToKlass(klass, listener) {
          var registeredNode = this.getRegisteredNode(klass);
          registeredNode.transforms.add(listener);
          return registeredNode;
        };
      _proto16.registerNodeTransform = function registerNodeTransform(
        klass,
        listener,
      ) {
        var registeredNode = this.registerNodeTransformToKlass(klass, listener);
        var registeredNodes = [registeredNode];
        var replaceWithKlass = registeredNode.replaceWithKlass;
        if (replaceWithKlass != null) {
          var registeredReplaceWithNode = this.registerNodeTransformToKlass(
            replaceWithKlass,
            listener,
          );
          registeredNodes.push(registeredReplaceWithNode);
        }
        markNodesWithTypesAsDirty(
          this,
          registeredNodes.map(function (node) {
            return node.klass.getType();
          }),
        );
        return function () {
          registeredNodes.forEach(function (node) {
            return node.transforms["delete"](listener);
          });
        };
      };
      _proto16.hasNode = function hasNode(node) {
        return this._nodes.has(node.getType());
      };
      _proto16.hasNodes = function hasNodes(nodes) {
        return nodes.every(this.hasNode.bind(this));
      };
      _proto16.dispatchCommand = function dispatchCommand(type) {
        for (
          var _len3 = arguments.length,
            args = new Array(_len3 > 1 ? _len3 - 1 : 0),
            _key7 = 1;
          _key7 < _len3;
          _key7++
        ) {
          args[_key7 - 1] = arguments[_key7];
        }
        return _dispatchCommand.apply(
          void 0,
          [this, type].concat(Array.from(args)),
        );
      };
      _proto16.getDecorators = function getDecorators() {
        return this._decorators;
      };
      _proto16.getRootElement = function getRootElement() {
        return this._rootElement;
      };
      _proto16.getKey = function getKey() {
        return this._key;
      };
      _proto16.setRootElement = function setRootElement(nextRootElement) {
        var prevRootElement = this._rootElement;
        if (nextRootElement !== prevRootElement) {
          var classNames = getCachedClassNameArray(this._config.theme, "root");
          var pendingEditorState =
            this._pendingEditorState || this._editorState;
          this._rootElement = nextRootElement;
          resetEditor(
            this,
            prevRootElement,
            nextRootElement,
            pendingEditorState,
            {
              preserveUpdateQueue: true,
            },
          );
          setTextEntryRootElement(this, prevRootElement, nextRootElement);
          if (prevRootElement !== null) {
            if (!this._config.disableEvents) {
              removeRootElementEvents(prevRootElement);
            }
            if (classNames != null) {
              var _prevRootElement$clas;
              (_prevRootElement$clas = prevRootElement.classList).remove.apply(
                _prevRootElement$clas,
                Array.from(classNames),
              );
            }
          }
          if (nextRootElement !== null) {
            var windowObj = getDefaultView(nextRootElement);
            var style = nextRootElement.style;
            style.userSelect = "text";
            style.whiteSpace = "pre-wrap";
            style.wordBreak = "break-word";
            nextRootElement.setAttribute("data-lexical-editor", "true");
            this._window = windowObj;
            this._dirtyType = FULL_RECONCILE;
            initMutationObserver(this);
            this._updateTags.add(HISTORY_MERGE_TAG);
            $commitPendingUpdates(this);

            if (!this._config.disableEvents) {
              addRootElementEvents(nextRootElement, this);
            }
            if (classNames != null) {
              var _nextRootElement$clas;
              (_nextRootElement$clas = nextRootElement.classList).add.apply(
                _nextRootElement$clas,
                Array.from(classNames),
              );
            }
            {
              var nextRootElementParent = getParentElement(nextRootElement);
              if (
                nextRootElementParent != null &&
                ["flex", "inline-flex"].includes(
                  getComputedStyle(nextRootElementParent).display,
                )
              ) {
                console.warn(
                  'When using "display: flex" or "display: inline-flex" on an element containing content editable, Chrome may have unwanted focusing behavior when clicking outside of it. Consider wrapping the content editable within a non-flex element.',
                );
              }
            }
          } else {
            this._window = null;
            this._updateTags.add(HISTORY_MERGE_TAG);
            $commitPendingUpdates(this);
          }
          triggerListeners(
            "root",
            this,
            false,
            nextRootElement,
            prevRootElement,
          );
        }
      };
      _proto16.getElementByKey = function getElementByKey(key) {
        return this._keyToDOMMap.get(key) || null;
      };
      _proto16.getEditorState = function getEditorState() {
        return this._editorState;
      };
      _proto16.setEditorState = function setEditorState(editorState, options) {
        var _this17 = this;
        var isEmptyEditorState = editorState.isEmpty();

        var writableEditorState = editorState;
        if (writableEditorState._readOnly) {
          writableEditorState = cloneEditorState(editorState);
          writableEditorState._selection = editorState._selection
            ? editorState._selection.clone()
            : null;
        }
        flushRootMutations(this);
        var pendingEditorState = this._pendingEditorState;
        var tag = options !== undefined ? options.tag : null;
        if (pendingEditorState !== null && !pendingEditorState.isEmpty()) {
          if (tag != null) {
            this._updateTags.add(tag);
          }

          $commitPendingUpdates(this);
        }
        this._pendingEditorState = writableEditorState;
        this._dirtyType = FULL_RECONCILE;
        this._dirtyElements.set("root", false);
        this._compositionKey = null;
        this._slotsUsed = this._slotsUsed || editorState._slotsUsed;

        updateEditorSync(
          this,
          function () {
            if (tag) {
              _this17._updateTags.add(tag);
            }
            if (isEmptyEditorState) {
              {
                formatDevErrorMessage(
                  "setEditorState: the editor state is empty. Ensure the editor state's root node never becomes empty.",
                );
              }
              $getRoot().append($createParagraphNode());
            }
            if (editorState._parsed) {
              for (var _ref100 of writableEditorState._nodeMap.entries()) {
                var key = _ref100[0];
                var node = _ref100[1];

                if ($isElementNode(node)) {
                  _this17._dirtyElements.set(key, true);
                } else {
                  _this17._dirtyLeaves.add(key);
                }
              }
            }
          },
          {
            discrete: this._updating ? undefined : true,
          },
        );
      };
      _proto16.parseEditorState = function parseEditorState(
        maybeStringifiedEditorState,
        updateFn,
      ) {
        var serializedEditorState =
          typeof maybeStringifiedEditorState === "string"
            ? JSON.parse(maybeStringifiedEditorState)
            : maybeStringifiedEditorState;
        return _parseEditorState(serializedEditorState, this, updateFn);
      };
      _proto16.read = function read() {
        for (
          var _len4 = arguments.length, args = new Array(_len4), _key8 = 0;
          _key8 < _len4;
          _key8++
        ) {
          args[_key8] = arguments[_key8];
        }
        var _ref101 = args.length === 1 ? ["force-commit", args[0]] : args,
          modeOrState = _ref101[0],
          callbackFn = _ref101[1];
        if ($isEditorState(modeOrState)) {
          return modeOrState.read(callbackFn, {
            editor: this,
          });
        }
        var mode = modeOrState;
        if (
          mode !== "force-commit" &&
          mode !== "pending" &&
          mode !== "latest"
        ) {
          if (!(typeof mode !== "object" || mode === null)) {
            formatDevErrorMessage(
              "editor.read: the first argument is an object but not an EditorState from the lexical package used by this editor",
            );
          }

          unrecognizedReadModeWarning();
        }
        if (mode === "force-commit") {
          if (!isDispatchingCommitListeners(this)) {
            $commitPendingUpdates(this);
          } else if (this._pendingEditorState !== null) {
            console.warn(
              "editor.read() was called while the editor was notifying listeners " +
                "of a commit, and a listener had started another update. That " +
                "update was not committed early, so that listeners observe " +
                "commits in order, and the read observed the state being " +
                "committed. Inside listeners, read with " +
                "editor.read(editorState, fn) or editor.read('latest', fn) " +
                "instead.",
            );
          }
        }

        var editorState =
          mode === "pending"
            ? this._pendingEditorState || this._editorState
            : this.getEditorState();
        return editorState.read(callbackFn, {
          editor: this,
        });
      };
      _proto16.update = function update(updateFn, options) {
        updateEditor(this, updateFn, options);
      };
      _proto16.focus = function focus(callbackFn, options) {
        if (options === void 0) {
          options = {};
        }
        var rootElement = this._rootElement;
        if (rootElement !== null) {
          rootElement.setAttribute("autocapitalize", "off");
          updateEditorSync(this, function () {
            var selection = $getSelection();
            var root = $getRoot();
            if (selection !== null) {
              if (!selection.dirty) {
                $setSelection(selection.clone());
              }
            } else if (root.getChildrenSize() !== 0) {
              if (options.defaultSelection === "rootStart") {
                root.selectStart();
              } else {
                root.selectEnd();
              }
            }
            $addUpdateTag(FOCUS_TAG);
            $onUpdate(function () {
              rootElement.removeAttribute("autocapitalize");
              if (callbackFn) {
                callbackFn();
              }
            });
          });

          if (this._pendingEditorState === null) {
            rootElement.removeAttribute("autocapitalize");
          }
        }
      };
      _proto16.blur = function blur() {
        var rootElement = this._rootElement;
        if (rootElement !== null) {
          rootElement.blur();
        }
        var domSelection = getDOMSelection(this._window);
        if (domSelection !== null) {
          domSelection.removeAllRanges();
        }
      };
      _proto16.isEditable = function isEditable() {
        return this._editable;
      };
      _proto16.setEditable = function setEditable(editable) {
        if (this._editable !== editable) {
          this._editable = editable;
          triggerListeners("editable", this, true, editable);

          if (this._slotsUsed) {
            this.update(function () {
              return $fullReconcile();
            });
          }
        }
      };
      _proto16.toJSON = function toJSON() {
        return {
          editorState: this._editorState.toJSON({
            compact: $isCompactExport(),
            editor: this,
          }),
        };
      };
      return LexicalEditor;
    })();
    _LexicalEditor.version = (function () {
      return LEXICAL_VERSION;
    })();

    function $garbageCollectDetachedDecorators(editor, pendingEditorState) {
      var currentDecorators = editor._decorators;
      var pendingDecorators = editor._pendingDecorators;
      var decorators = pendingDecorators || currentDecorators;
      var nodeMap = pendingEditorState._nodeMap;
      var key;
      for (key in decorators) {
        if (!nodeMap.has(key)) {
          if (decorators === currentDecorators) {
            decorators = cloneDecorators(editor);
          }
          delete decorators[key];
        }
      }
    }
    function $garbageCollectDetachedDeepChildNodes(
      node,
      parentKey,
      prevNodeMap,
      nodeMap,
      nodeMapDelete,
      dirtyNodes,
    ) {
      if ($isElementNode(node)) {
        var childKey = node.__first;
        while (childKey !== null) {
          var child = nodeMap.get(childKey);
          if (child === undefined) {
            break;
          }
          var isElement = $isElementNode(child);

          if (
            child.__parent === parentKey &&
            !(isElement && dirtyNodes.has(childKey))
          ) {
            if (isElement || ($isSlotHost(child) && child.__slots !== null)) {
              $garbageCollectDetachedDeepChildNodes(
                child,
                childKey,
                prevNodeMap,
                nodeMap,
                nodeMapDelete,
                dirtyNodes,
              );
            }

            if (!prevNodeMap.has(childKey)) {
              dirtyNodes["delete"](childKey);
            }
            nodeMapDelete.push(childKey);
          }
          childKey = child.__next;
        }
      }

      for (var slotKey of $isSlotHost(node) && node.__slots !== null
        ? node.__slots.values()
        : []) {
        var slotNode = nodeMap.get(slotKey);
        if (
          slotNode !== undefined &&
          $isSlotChild(slotNode) &&
          slotNode.__slotHost === parentKey
        ) {
          if (
            $isElementNode(slotNode) ||
            ($isSlotHost(slotNode) && slotNode.__slots !== null)
          ) {
            $garbageCollectDetachedDeepChildNodes(
              slotNode,
              slotKey,
              prevNodeMap,
              nodeMap,
              nodeMapDelete,
              dirtyNodes,
            );
          }
          if (!prevNodeMap.has(slotKey)) {
            dirtyNodes["delete"](slotKey);
          }
          nodeMapDelete.push(slotKey);
        }
      }
    }
    function $garbageCollectDetachedNodes(
      prevEditorState,
      editorState,
      dirtyLeaves,
      dirtyElements,
    ) {
      var prevNodeMap = prevEditorState._nodeMap;
      var nodeMap = editorState._nodeMap;

      var nodeMapDelete = [];
      for (var _ref103 of dirtyElements) {
        var nodeKey = _ref103[0];
        var node = nodeMap.get(nodeKey);
        if (node !== undefined) {
          if (!node.isAttached()) {
            if ($isElementNode(node)) {
              $garbageCollectDetachedDeepChildNodes(
                node,
                nodeKey,
                prevNodeMap,
                nodeMap,
                nodeMapDelete,
                dirtyElements,
              );
            }

            if (!prevNodeMap.has(nodeKey)) {
              dirtyElements["delete"](nodeKey);
            }
            nodeMapDelete.push(nodeKey);
          }
        }
      }
      for (var _nodeKey of dirtyLeaves) {
        var _node1 = nodeMap.get(_nodeKey);
        if (_node1 !== undefined && !_node1.isAttached()) {
          if ($isSlotHost(_node1) && _node1.__slots !== null) {
            $garbageCollectDetachedDeepChildNodes(
              _node1,
              _nodeKey,
              prevNodeMap,
              nodeMap,
              nodeMapDelete,
              dirtyLeaves,
            );
          }
          if (!prevNodeMap.has(_nodeKey)) {
            dirtyLeaves["delete"](_nodeKey);
          }
          nodeMapDelete.push(_nodeKey);
        }
      }
      var editor = getActiveEditor();
      var cloneNotNeeded = editor._cloneNotNeeded;
      for (var _nodeKey2 of nodeMapDelete) {
        nodeMap["delete"](_nodeKey2);
        cloneNotNeeded["delete"](_nodeKey2);
      }

      var compositionKey = editor._compositionKey;
      if (compositionKey !== null && !nodeMap.has(compositionKey)) {
        editor._compositionKey = null;
      }
    }

    var activeEditorState = null;
    var activeEditor = null;
    var isReadOnlyMode = false;
    var isAttemptingToRecoverFromReconcilerError = false;

    var isCommittingPendingUpdates = false;

    var editorsWithPendingCascadeReset = new Set();
    var editorsWithPendingSelectionChange = new Set();

    var editorsDispatchingCommitListeners = new Set();
    var infiniteTransformCount = 0;

    var pendingStatesSkippingTransforms = new WeakSet();

    function isPendingStateSkippingTransforms(state) {
      return pendingStatesSkippingTransforms.has(state);
    }
    var observerOptions = {
      characterData: true,
      childList: true,
      subtree: true,
    };

    function isDispatchingCommitListeners(editor) {
      return editorsDispatchingCommitListeners.has(editor);
    }

    function isCurrentlyReadOnlyMode() {
      return (
        isReadOnlyMode ||
        (activeEditorState !== null && activeEditorState._readOnly)
      );
    }
    function errorOnReadOnly() {
      if (isReadOnlyMode) {
        {
          formatDevErrorMessage("Cannot use method in read-only mode.");
        }
      }
    }
    function errorOnInfiniteTransforms() {
      if (infiniteTransformCount > 99) {
        {
          formatDevErrorMessage(
            "One or more transforms are endlessly triggering additional transforms. May have encountered infinite recursion caused by transforms that have their preconditions too lose and/or conflict with each other.",
          );
        }
      }
    }
    function getActiveEditorState() {
      if (activeEditorState === null) {
        {
          formatDevErrorMessage(
            "Unable to find an active editor state. State helpers or node methods can only be used synchronously during the callback of editor.update(), editor.read(), or editorState.read()." +
              collectBuildInformation(),
          );
        }
      }
      return activeEditorState;
    }

    function $assumeActiveEditor(editor) {
      if (getActiveEditorState() !== null && activeEditor === null) {
        activeEditor = editor;
      }
      if (!(activeEditor === editor)) {
        formatDevErrorMessage(
          "The given editor argument does not match $getEditor() in this context. Use editor.getEditorState().read(..., {editor}) if this cross-editor call is intentional.",
        );
      }
    }
    function getActiveEditor() {
      if (activeEditor === null) {
        {
          formatDevErrorMessage(
            "Unable to find an active editor. This method can only be used synchronously during the callback of editor.update(), editor.read(), or editor.getEditorState().read(..., {editor})." +
              collectBuildInformation(),
          );
        }
      }
      return activeEditor;
    }

    function $fullReconcile() {
      getActiveEditor()._dirtyType = FULL_RECONCILE;
    }
    function collectBuildInformation() {
      var compatibleEditors = 0;
      var incompatibleEditors = new Set();
      var thisVersion = _LexicalEditor.version;
      if (typeof window !== "undefined") {
        for (var node of findAllLexicalElementsDeep(document)) {
          var editor = getEditorPropertyFromDOMNode(node);
          if (isLexicalEditor(editor)) {
            compatibleEditors++;
          } else if (editor) {
            var version = String(editor.constructor.version || "<0.17.1");
            if (version === thisVersion) {
              version +=
                " (separately built, likely a bundler configuration issue)";
            }
            incompatibleEditors.add(version);
          }
        }
      }
      var output =
        " Detected on the page: " +
        compatibleEditors +
        " compatible editor(s) with version " +
        thisVersion;
      if (incompatibleEditors.size) {
        output +=
          " and incompatible editors with versions " +
          Array.from(incompatibleEditors).join(", ");
      }
      return output;
    }
    function internalGetActiveEditor() {
      return activeEditor;
    }
    function internalGetActiveEditorState() {
      return activeEditorState;
    }

    function INTERNAL_getActiveEditorState() {
      return activeEditorState;
    }
    function $applyTransforms(editor, node, transformsCache) {
      var type = node.__type;
      var registeredNode = getRegisteredNodeOrThrow(editor, type);
      var transformsArr = transformsCache.get(type);
      if (transformsArr === undefined) {
        transformsArr = Array.from(registeredNode.transforms);
        transformsCache.set(type, transformsArr);
      }
      var transformsArrLength = transformsArr.length;
      for (var i = 0; i < transformsArrLength; i++) {
        transformsArr[i](node);
        if (!node.isAttached()) {
          break;
        }
      }
    }
    function $isNodeValidForTransform(node, compositionKey) {
      return (
        node !== undefined && node.__key !== compositionKey && node.isAttached()
      );
    }
    function $normalizeAllDirtyTextNodes(editorState, editor) {
      var dirtyLeaves = editor._dirtyLeaves;
      var nodeMap = editorState._nodeMap;
      for (var nodeKey of dirtyLeaves) {
        var node = nodeMap.get(nodeKey);
        if (
          $isTextNode(node) &&
          node.isAttached() &&
          node.isSimpleText() &&
          !node.isUnmergeable()
        ) {
          $normalizeTextNode(node);
        }
      }
    }
    function addTags(editor, tags) {
      if (!tags) {
        return;
      }
      var updateTags = editor._updateTags;
      var tags_ = tags;
      if (!Array.isArray(tags)) {
        tags_ = [tags];
      }
      for (var tag of tags_) {
        updateTags.add(tag);
      }
    }

    function $applyAllTransforms(editorState, editor) {
      var dirtyLeaves = editor._dirtyLeaves;
      var dirtyElements = editor._dirtyElements;
      var nodeMap = editorState._nodeMap;
      var compositionKey = $getCompositionKey();
      var transformsCache = new Map();
      var untransformedDirtyLeaves = dirtyLeaves;
      var untransformedDirtyLeavesLength = untransformedDirtyLeaves.size;
      var untransformedDirtyElements = dirtyElements;
      var untransformedDirtyElementsLength = untransformedDirtyElements.size;
      while (
        untransformedDirtyLeavesLength > 0 ||
        untransformedDirtyElementsLength > 0
      ) {
        if (untransformedDirtyLeavesLength > 0) {
          editor._dirtyLeaves = new Set();
          for (var nodeKey of untransformedDirtyLeaves) {
            var node = nodeMap.get(nodeKey);
            if (
              $isTextNode(node) &&
              node.isAttached() &&
              node.isSimpleText() &&
              !node.isUnmergeable()
            ) {
              $normalizeTextNode(node);
            }
            if (
              node !== undefined &&
              $isNodeValidForTransform(node, compositionKey)
            ) {
              $applyTransforms(editor, node, transformsCache);
            }
            dirtyLeaves.add(nodeKey);
          }
          untransformedDirtyLeaves = editor._dirtyLeaves;
          untransformedDirtyLeavesLength = untransformedDirtyLeaves.size;

          if (untransformedDirtyLeavesLength > 0) {
            infiniteTransformCount++;
            continue;
          }
        }

        editor._dirtyLeaves = new Set();
        editor._dirtyElements = new Map();

        var rootDirty = untransformedDirtyElements["delete"]("root");
        if (rootDirty) {
          untransformedDirtyElements.set("root", true);
        }
        for (var currentUntransformedDirtyElement of untransformedDirtyElements) {
          var _nodeKey3 = currentUntransformedDirtyElement[0];
          var intentionallyMarkedAsDirty = currentUntransformedDirtyElement[1];
          dirtyElements.set(_nodeKey3, intentionallyMarkedAsDirty);
          if (!intentionallyMarkedAsDirty) {
            continue;
          }
          var _node10 = nodeMap.get(_nodeKey3);
          if (
            _node10 !== undefined &&
            $isNodeValidForTransform(_node10, compositionKey)
          ) {
            $applyTransforms(editor, _node10, transformsCache);
          }
        }
        untransformedDirtyLeaves = editor._dirtyLeaves;
        untransformedDirtyLeavesLength = untransformedDirtyLeaves.size;
        untransformedDirtyElements = editor._dirtyElements;
        untransformedDirtyElementsLength = untransformedDirtyElements.size;
        infiniteTransformCount++;
      }
      editor._dirtyLeaves = dirtyLeaves;
      editor._dirtyElements = dirtyElements;
    }

    function $parseSerializedNode(serializedNode) {
      var internalSerializedNode = serializedNode;
      return $parseSerializedNodeImpl(
        internalSerializedNode,
        getActiveEditor()._nodes,
      );
    }
    function $parseSerializedNodeImpl(serializedNode, registeredNodes) {
      var type = serializedNode.type;
      var registeredNode = registeredNodes.get(type);
      if (registeredNode === undefined) {
        {
          formatDevErrorMessage(
            'parseEditorState: type "' + type + '" + not found',
          );
        }
      }
      var nodeClass = registeredNode.klass;
      if (serializedNode.type !== nodeClass.getType()) {
        {
          formatDevErrorMessage(
            "LexicalNode: Node " +
              nodeClass.name +
              " does not implement .importJSON().",
          );
        }
      }
      var node = nodeClass.importJSON(serializedNode);
      var children = serializedNode.children;
      if ($isElementNode(node) && Array.isArray(children)) {
        for (var i = 0; i < children.length; i++) {
          var serializedJSONChildNode = children[i];
          var childNode = $parseSerializedNodeImpl(
            serializedJSONChildNode,
            registeredNodes,
          );
          node.append(childNode);
        }
      }

      var slots = serializedNode.$slots;
      if (slots) {
        if (!$isSlotHost(node)) {
          formatDevErrorMessage(
            "$parseSerializedNode: node " +
              nodeClass.name +
              " has slots but is not a valid slot host; only ElementNodes and DecoratorNodes can host slots.",
          );
        }
        for (var name in slots) {
          var slotNode = $parseSerializedNodeImpl(slots[name], registeredNodes);
          $setSlot(node, name, slotNode);
        }
      }
      return node;
    }
    function _parseEditorState(serializedEditorState, editor, updateFn) {
      var editorState = createEmptyEditorState();
      var previousActiveEditorState = activeEditorState;
      var previousReadOnlyMode = isReadOnlyMode;
      var previousActiveEditor = activeEditor;
      var previousDirtyElements = editor._dirtyElements;
      var previousDirtyLeaves = editor._dirtyLeaves;
      var previousCloneNotNeeded = editor._cloneNotNeeded;
      var previousDirtyType = editor._dirtyType;
      editor._dirtyElements = new Map();
      editor._dirtyLeaves = new Set();
      editor._cloneNotNeeded = new Map();
      editor._dirtyType = NO_DIRTY_NODES;
      activeEditorState = editorState;
      isReadOnlyMode = false;
      activeEditor = editor;
      setPendingNodeToClone(null);
      try {
        var registeredNodes = editor._nodes;
        var serializedNode = serializedEditorState.root;
        $parseSerializedNodeImpl(serializedNode, registeredNodes);
        if (updateFn) {
          updateFn();
        }

        editorState._readOnly = true;
        editorState._parsed = true;
        {
          handleDEVOnlyPendingUpdateGuarantees(editorState);
        }
      } catch (error) {
        if (error instanceof Error) {
          editor._onError(error);
        }
      } finally {
        editor._dirtyElements = previousDirtyElements;
        editor._dirtyLeaves = previousDirtyLeaves;
        editor._cloneNotNeeded = previousCloneNotNeeded;
        editor._dirtyType = previousDirtyType;
        activeEditorState = previousActiveEditorState;
        isReadOnlyMode = previousReadOnlyMode;
        activeEditor = previousActiveEditor;
      }
      return editorState;
    }

    function readEditorState(editor, editorState, callbackFn) {
      var previousActiveEditorState = activeEditorState;
      var previousReadOnlyMode = isReadOnlyMode;
      var previousActiveEditor = activeEditor;
      activeEditorState = editorState;
      isReadOnlyMode = true;
      activeEditor = editor;
      try {
        return callbackFn();
      } finally {
        activeEditorState = previousActiveEditorState;
        isReadOnlyMode = previousReadOnlyMode;
        activeEditor = previousActiveEditor;
      }
    }
    function handleDEVOnlyPendingUpdateGuarantees(pendingEditorState) {
      var nodeMap = pendingEditorState._nodeMap;
      nodeMap.set = function () {
        throw new Error("Cannot call set() on a frozen Lexical node map");
      };
      nodeMap.clear = function () {
        throw new Error("Cannot call clear() on a frozen Lexical node map");
      };
      nodeMap["delete"] = function () {
        throw new Error("Cannot call delete() on a frozen Lexical node map");
      };
    }
    function $commitPendingUpdates(editor, recoveryEditorState) {
      if (editor._pendingEditorState !== null && activeEditor !== editor) {
        flushRootMutations(editor, false, true);
      }

      var previouslyCommitting = isCommittingPendingUpdates;
      isCommittingPendingUpdates = true;
      try {
        var notificationResult = $notifyPendingSelectionChange(editor);
        $commitPendingUpdatesImpl(editor, recoveryEditorState);
        if (notificationResult) {
          editor._onWarn(
            createDevError(
              "Selection change listeners are endlessly changing the selection.",
            ),
          );
        }
      } finally {
        isCommittingPendingUpdates = previouslyCommitting;
      }
    }
    function $commitPendingUpdatesImpl(editor, recoveryEditorState) {
      var pendingEditorState = editor._pendingEditorState;
      var rootElement = editor._rootElement;
      var shouldSkipDOM = editor._headless || rootElement === null;
      if (pendingEditorState === null) {
        if (!editor._updating && editor._deferred.length > 0) {
          triggerDeferredUpdateCallbacks(editor, editor._deferred);
        }
        return;
      }

      var currentEditorState = editor._editorState;
      var currentSelection = currentEditorState._selection;
      var pendingSelection = pendingEditorState._selection;
      var needsUpdate = editor._dirtyType !== NO_DIRTY_NODES;
      var previousActiveEditorState = activeEditorState;
      var previousReadOnlyMode = isReadOnlyMode;
      var previousActiveEditor = activeEditor;
      var previouslyUpdating = editor._updating;
      var observer = editor._observer;
      var mutatedNodes = null;
      editor._pendingEditorState = null;
      editor._editorState = pendingEditorState;
      if (!shouldSkipDOM && needsUpdate && observer !== null) {
        activeEditor = editor;
        activeEditorState = pendingEditorState;
        isReadOnlyMode = false;

        editor._updating = true;
        try {
          var dirtyType = editor._dirtyType;
          var _dirtyElements = editor._dirtyElements;
          var _dirtyLeaves = editor._dirtyLeaves;
          observer.disconnect();
          mutatedNodes = $reconcileRoot(
            currentEditorState,
            pendingEditorState,
            editor,
            dirtyType,
            _dirtyElements,
            _dirtyLeaves,
          );
        } catch (error) {
          if (error instanceof Error) {
            editor._onError(error);
          }

          if (!isAttemptingToRecoverFromReconcilerError) {
            resetEditor(editor, null, rootElement, pendingEditorState);
            initMutationObserver(editor);
            editor._dirtyType = FULL_RECONCILE;
            isAttemptingToRecoverFromReconcilerError = true;
            $commitPendingUpdates(editor, currentEditorState);
            isAttemptingToRecoverFromReconcilerError = false;
          } else {
            throw error;
          }
          return;
        } finally {
          observer.observe(rootElement, observerOptions);
          editor._updating = previouslyUpdating;
          activeEditorState = previousActiveEditorState;
          isReadOnlyMode = previousReadOnlyMode;
          activeEditor = previousActiveEditor;
        }
      }
      if (!pendingEditorState._readOnly) {
        pendingEditorState._readOnly = true;
        pendingStatesSkippingTransforms["delete"](pendingEditorState);
        {
          handleDEVOnlyPendingUpdateGuarantees(pendingEditorState);
          if ($isRangeSelection(pendingSelection)) {
            Object.freeze(pendingSelection.anchor);
            Object.freeze(pendingSelection.focus);
          }
          Object.freeze(pendingSelection);
        }
      }
      var dirtyLeaves = editor._dirtyLeaves;
      var dirtyElements = editor._dirtyElements;
      var normalizedNodes = editor._normalizedNodes;
      var tags = editor._updateTags;
      if (needsUpdate) {
        editor._dirtyType = NO_DIRTY_NODES;
        editor._cloneNotNeeded.clear();
        editor._dirtyLeaves = new Set();
        editor._dirtyElements = new Map();
        editor._normalizedNodes = new Set();
      }

      editor._updateTags = new Set();

      var deferred = editor._deferred;
      if (!previouslyUpdating) {
        editor._deferred = [];
      }
      $garbageCollectDetachedDecorators(editor, pendingEditorState);

      var domSelection = shouldSkipDOM
        ? null
        : getDOMSelection(getWindow(editor));

      if (
        editor._editable &&
        domSelection !== null &&
        (needsUpdate ||
          pendingSelection === null ||
          pendingSelection.dirty ||
          !pendingSelection.is(currentSelection)) &&
        rootElement !== null &&
        !tags.has(SKIP_DOM_SELECTION_TAG)
      ) {
        activeEditor = editor;
        activeEditorState = pendingEditorState;
        try {
          if (observer !== null) {
            observer.disconnect();
          }
          if (
            needsUpdate ||
            pendingSelection === null ||
            pendingSelection.dirty
          ) {
            var blockCursorElement = editor._blockCursorElement;
            if (blockCursorElement !== null) {
              removeDOMBlockCursorElement(
                blockCursorElement,
                editor,
                rootElement,
              );
            }
            $updateDOMSelection(
              currentSelection,
              pendingSelection,
              editor,
              domSelection,
              tags,
              rootElement,
            );
          }
          $updateDOMBlockCursorElement(editor, rootElement, pendingSelection);
        } finally {
          if (observer !== null) {
            observer.observe(rootElement, observerOptions);
          }
          activeEditor = previousActiveEditor;
          activeEditorState = previousActiveEditorState;
        }
      }

      var previouslyDispatching = editorsDispatchingCommitListeners.has(editor);
      editorsDispatchingCommitListeners.add(editor);
      try {
        if (mutatedNodes !== null) {
          triggerMutationListeners(
            editor,
            mutatedNodes,
            tags,
            dirtyLeaves,
            currentEditorState,
          );
        }

        var pendingDecorators = editor._pendingDecorators;
        if (pendingDecorators !== null) {
          editor._decorators = pendingDecorators;
          editor._pendingDecorators = null;
          triggerListeners("decorator", editor, true, pendingDecorators);
        }

        triggerTextContentListeners(
          editor,
          recoveryEditorState || currentEditorState,
          pendingEditorState,
        );
        triggerListeners("update", editor, true, {
          dirtyElements: dirtyElements,
          dirtyLeaves: dirtyLeaves,
          editorState: pendingEditorState,
          mutatedNodes: mutatedNodes,
          normalizedNodes: normalizedNodes,
          prevEditorState: recoveryEditorState || currentEditorState,
          tags: tags,
        });
      } finally {
        if (!previouslyDispatching) {
          editorsDispatchingCommitListeners["delete"](editor);
        }
      }

      if (!previouslyUpdating) {
        triggerDeferredUpdateCallbacks(editor, deferred);
      }
      $triggerEnqueuedUpdates(editor);
    }
    function triggerTextContentListeners(
      editor,
      currentEditorState,
      pendingEditorState,
    ) {
      if (editor._listeners.textcontent.size === 0) {
        return;
      }
      var currentTextContent = getEditorStateTextContent(
        currentEditorState,
        editor,
      );
      var latestTextContent = getEditorStateTextContent(
        pendingEditorState,
        editor,
      );
      if (currentTextContent !== latestTextContent) {
        triggerListeners("textcontent", editor, true, latestTextContent);
      }
    }
    function triggerMutationListeners(
      editor,
      mutatedNodes,
      updateTags,
      dirtyLeaves,
      prevEditorState,
    ) {
      var listeners = Array.from(editor._listeners.mutation);
      var listenersLength = listeners.length;
      for (var i = 0; i < listenersLength; i++) {
        var _listeners$i = listeners[i],
          listener = _listeners$i[0],
          klassSet = _listeners$i[1];
        for (var klass of klassSet) {
          var mutatedNodesByType = mutatedNodes.get(klass);
          if (mutatedNodesByType !== undefined) {
            listener(mutatedNodesByType, {
              dirtyLeaves: dirtyLeaves,
              prevEditorState: prevEditorState,
              updateTags: updateTags,
            });
          }
        }
      }
    }
    function triggerListeners(type, editor, isCurrentlyEnqueuingUpdates) {
      var previouslyUpdating = editor._updating;
      editor._updating = isCurrentlyEnqueuingUpdates;
      try {
        var listenerMap = editor._listeners[type];
        var listeners = Array.from(listenerMap);
        for (
          var _len5 = arguments.length,
            payload = new Array(_len5 > 3 ? _len5 - 3 : 0),
            _key9 = 3;
          _key9 < _len5;
          _key9++
        ) {
          payload[_key9 - 3] = arguments[_key9];
        }
        for (var _ref105 of listeners) {
          var listener = _ref105[0];
          var unregister = _ref105[1];
          if (unregister) {
            unregister();
          }

          var result = listener.apply(void 0, Array.from(payload));
          var nextUnregister =
            typeof result === "function" ? result : undefined;
          if (listenerMap.has(listener)) {
            listenerMap.set(listener, nextUnregister);
          } else if (nextUnregister) {
            nextUnregister();
          }
        }
      } finally {
        editor._updating = previouslyUpdating;
      }
    }
    function hasSelectionChanged(editor, selection) {
      var previous = editor._lastNotifiedSelection;
      return selection === null ? previous !== null : !selection.is(previous);
    }

    function $dispatchSelectionChangeCommand(editor, selection, force) {
      if (force === void 0) {
        force = false;
      }
      if (!force && !hasSelectionChanged(editor, selection)) {
        return;
      }
      editor.dispatchCommand(SELECTION_CHANGE_COMMAND);
    }

    function $notifyPendingSelectionChange(editor) {
      if (editorsWithPendingSelectionChange.has(editor)) {
        return false;
      }
      editorsWithPendingSelectionChange.add(editor);
      try {
        for (var count = 0; editor._pendingEditorState !== null; count++) {
          var pending = editor._pendingEditorState;
          var selection = pending._selection;
          var root = editor._rootElement;
          if (!hasSelectionChanged(editor, selection)) {
            return false;
          }
          var skipNotification =
            (selection === null || $isRangeSelection(selection)) &&
            (editor._headless || root === null || !root.isConnected);
          if (skipNotification || count === 100) {
            editor._lastNotifiedSelection =
              selection === null ? null : selection.clone();
            return !skipNotification;
          }

          $beginUpdate(
            editor,
            function () {
              return editor.dispatchCommand(SELECTION_CHANGE_COMMAND);
            },
            undefined,
            true,
          );
        }
        return false;
      } finally {
        editorsWithPendingSelectionChange["delete"](editor);
      }
    }
    function triggerCommandListeners(editor, type, payload, fromEditor) {
      var editors = getEditorsToPropagate(editor);
      var updatingParentEditor;

      if (!isCommittingPendingUpdates) {
        for (var e = 0; e < editors.length; e++) {
          if (!editors[e]._updating) {
            editors[e]._cascadeCount = 0;
          }
        }
      }
      if (type === SELECTION_CHANGE_COMMAND) {
        if (activeEditor !== editor || isReadOnlyMode) {
          var handled = false;
          updateEditorSync(editor, function () {
            handled = triggerCommandListeners(
              editor,
              type,
              payload,
              fromEditor,
            );
          });
          return handled;
        }

        var selection = getActiveEditorState()._selection;
        editor._lastNotifiedSelection =
          selection === null ? null : selection.clone();
      }
      for (var i = 4; i >= 0; i--) {
        var _loop5 = function _loop5() {
            var currentEditor = editors[_e2];
            if (_e2 > 0 && currentEditor._updating) {
              updatingParentEditor = currentEditor;
              return 0;
            }
            var commandListeners = currentEditor._commands;
            var listenerInPriorityOrder = commandListeners.get(type);
            if (listenerInPriorityOrder !== undefined) {
              var listenersSet = listenerInPriorityOrder[i];
              if (listenersSet.size > 0) {
                var returnVal = false;
                updateEditorSync(currentEditor, function () {
                  for (var listener of listenersSet) {
                    if (listener(payload, fromEditor)) {
                      returnVal = true;
                      return;
                    }
                  }
                });
                if (returnVal) {
                  return { v: returnVal };
                }
              }
            }
          },
          _ret2;
        for (var _e2 = 0; _e2 < editors.length; _e2++) {
          _ret2 = _loop5();
          if (_ret2 === 0) break;
          if (_ret2) return _ret2.v;
        }
      }
      if (updatingParentEditor) {
        updatingParentEditor.update(function () {
          triggerCommandListeners(
            updatingParentEditor,
            type,
            payload,
            fromEditor,
          );
        });
      }
      return false;
    }
    function scheduleCascadeReset(editor) {
      if (editorsWithPendingCascadeReset.has(editor)) {
        return;
      }
      editorsWithPendingCascadeReset.add(editor);
      setTimeout(function () {
        editorsWithPendingCascadeReset["delete"](editor);
        editor._cascadeCount = 0;
      }, 0);
    }
    function $triggerEnqueuedUpdates(editor) {
      var queuedUpdates = editor._updates;
      if (queuedUpdates.length === 0) {
        editor._cascadeCount = 0;
        return;
      }

      scheduleCascadeReset(editor);
      if (editor._cascadeCount++ > 99) {
        editor._updates = [];
        editor._cascadeCount = 0;

        editor._onWarn(
          createDevError(
            "One or more update listeners are endlessly enqueueing more updates. May have encountered infinite recursion caused by update listeners that trigger additional updates without a stop condition. Editor namespace: " +
              editor._config.namespace,
          ),
        );
        return;
      }
      var queuedUpdate = queuedUpdates.shift();
      if (queuedUpdate) {
        var updateFn = queuedUpdate[0],
          options = queuedUpdate[1];
        $beginUpdate(editor, updateFn, options);
      }
    }
    function triggerDeferredUpdateCallbacks(editor, deferred) {
      if (editor._deferred === deferred) {
        editor._deferred = [];
      }
      if (deferred.length !== 0) {
        var previouslyUpdating = editor._updating;
        editor._updating = true;
        try {
          for (var i = 0; i < deferred.length; i++) {
            deferred[i]();
          }
        } finally {
          editor._updating = previouslyUpdating;
        }
      }
    }
    function $processNestedUpdates(editor, initialSkipTransforms) {
      var queuedUpdates = editor._updates;
      var skipTransforms = initialSkipTransforms || false;

      while (queuedUpdates.length !== 0) {
        var queuedUpdate = queuedUpdates.shift();
        if (queuedUpdate) {
          var nextUpdateFn = queuedUpdate[0],
            options = queuedUpdate[1];
          var pendingEditorState = editor._pendingEditorState;
          var onUpdate = void 0;
          if (options !== undefined) {
            onUpdate = options.onUpdate;
            if (options.skipTransforms) {
              skipTransforms = true;
            }
            if (options.discrete) {
              if (!(pendingEditorState !== null)) {
                formatDevErrorMessage(
                  "Unexpected empty pending editor state on discrete nested update",
                );
              }
              pendingEditorState._flushSync = true;
            }
            if (onUpdate) {
              editor._deferred.push(onUpdate);
            }
            addTags(editor, options.tag);
          }
          if (pendingEditorState == null) {
            $beginUpdate(editor, nextUpdateFn, options);
          } else {
            nextUpdateFn();
          }
        }
      }
      return skipTransforms;
    }

    function $flushSyncAfterUpdate() {
      var editorState = getActiveEditorState();
      errorOnReadOnly();
      editorState._flushSync = true;
    }

    function $discardPendingUpdate(editor, queuedBefore) {
      var committedEditorState = editor._editorState;
      editor._pendingEditorState = committedEditorState;

      var selection = committedEditorState._selection;
      editor._lastNotifiedSelection =
        selection === null ? null : selection.clone();
      editor._dirtyType = FULL_RECONCILE;
      editor._cloneNotNeeded.clear();
      editor._dirtyLeaves = new Set();
      editor._dirtyElements.clear();
      var updates = editor._updates;
      var kept = 0;
      for (var update of updates) {
        if (queuedBefore !== null && queuedBefore.has(update)) {
          updates[kept++] = update;
        }
      }
      updates.length = kept;
    }
    function $clampTextPoints(pendingSelection, pendingNodeMap) {
      var anchorNode = pendingNodeMap.get(pendingSelection.anchor.key);
      var focusNode = pendingNodeMap.get(pendingSelection.focus.key);
      for (var _ref107 of [
        [pendingSelection.anchor, anchorNode],
        [pendingSelection.focus, focusNode],
      ]) {
        var point = _ref107[0];
        var node = _ref107[1];
        if (node !== undefined && point.type === "text" && $isTextNode(node)) {
          var size = node.getTextContentSize();
          if (point.offset > size) {
            point.set(point.key, size, "text");
          } else if (point.offset < 0) {
            point.set(point.key, 0, "text");
          }
        }
      }
    }
    function $beginUpdate(editor, updateFn, options, skipCommit) {
      if (skipCommit === void 0) {
        skipCommit = false;
      }
      var updateTags = editor._updateTags;
      var onUpdate;
      var skipTransforms = false;
      var discrete = false;
      if (options !== undefined) {
        onUpdate = options.onUpdate;
        addTags(editor, options.tag);
        skipTransforms = options.skipTransforms || false;
        discrete = options.discrete || false;
      }
      if (onUpdate) {
        editor._deferred.push(onUpdate);
      }
      var currentEditorState = editor._editorState;
      var pendingEditorState = editor._pendingEditorState;
      var editorStateWasCloned = false;
      if (pendingEditorState === null || pendingEditorState._readOnly) {
        pendingEditorState = editor._pendingEditorState = cloneEditorState(
          pendingEditorState || currentEditorState,
        );
        editorStateWasCloned = true;
      }
      pendingEditorState._flushSync = discrete;

      var queuedBefore =
        editor._updates.length === 0 ? null : new Set(editor._updates);
      var previousActiveEditorState = activeEditorState;
      var previousReadOnlyMode = isReadOnlyMode;
      var previousActiveEditor = activeEditor;
      var previouslyUpdating = editor._updating;
      var previouslyNotifiedSelection = editor._lastNotifiedSelection;
      activeEditorState = pendingEditorState;
      isReadOnlyMode = false;
      editor._updating = true;
      activeEditor = editor;
      var headless = editor._headless || editor.getRootElement() === null;
      setPendingNodeToClone(null);
      try {
        if (editorStateWasCloned) {
          if (headless) {
            if (currentEditorState._selection !== null) {
              pendingEditorState._selection =
                currentEditorState._selection.clone();
            }
          } else {
            pendingEditorState._selection = $internalCreateSelection(
              editor,
              (options && options.event) || null,
            );
          }
        }
        var startingCompositionKey = editor._compositionKey;
        updateFn();
        skipTransforms = $processNestedUpdates(editor, skipTransforms);
        if (skipTransforms) {
          pendingStatesSkippingTransforms.add(pendingEditorState);
        }
        if ($isRangeSelection(pendingEditorState._selection)) {
          $clampTextPoints(
            pendingEditorState._selection,
            pendingEditorState._nodeMap,
          );
        }
        applySelectionTransforms(pendingEditorState, editor);
        if (editor._dirtyType !== NO_DIRTY_NODES) {
          if (skipTransforms) {
            $normalizeAllDirtyTextNodes(pendingEditorState, editor);
          } else {
            $applyAllTransforms(pendingEditorState, editor);
          }
          $processNestedUpdates(editor);
          $garbageCollectDetachedNodes(
            currentEditorState,
            pendingEditorState,
            editor._dirtyLeaves,
            editor._dirtyElements,
          );
        }
        var endingCompositionKey = editor._compositionKey;
        if (startingCompositionKey !== endingCompositionKey) {
          pendingEditorState._flushSync = true;
        }
        var pendingSelection = pendingEditorState._selection;
        if ($isRangeSelection(pendingSelection)) {
          if (editor._slotsUsed) {
            $clampRangeSelectionToSlotFrame(pendingSelection);
          }
          var pendingNodeMap = pendingEditorState._nodeMap;
          var anchorKey = pendingSelection.anchor.key;
          var focusKey = pendingSelection.focus.key;
          var anchorNode = pendingNodeMap.get(anchorKey);
          var focusNode = pendingNodeMap.get(focusKey);
          if (anchorNode === undefined || focusNode === undefined) {
            {
              formatDevErrorMessage(
                "updateEditor: selection has been lost because the previously selected nodes have been removed and selection wasn't moved to another node. Ensure selection changes after removing/replacing a selected node.",
              );
            }
          }
          $clampTextPoints(pendingSelection, pendingNodeMap);
        } else if ($isNodeSelection(pendingSelection)) {
          if (pendingSelection._nodes.size === 0) {
            pendingEditorState._selection = null;
          }
        }
      } catch (error) {
        if (
          !editorStateWasCloned &&
          previousActiveEditorState === pendingEditorState
        ) {
          throw error;
        }
        $discardPendingUpdate(editor, queuedBefore);

        var rethrown = null;
        try {
          if (error instanceof Error) {
            editor._onError(error);
          }
        } catch (reportedError) {
          rethrown = {
            error: reportedError,
          };
        }
        try {
          $commitPendingUpdates(editor);
        } catch (commitError) {
          scheduleMicroTask(function () {
            return $triggerEnqueuedUpdates(editor);
          });
          if (rethrown === null) {
            throw commitError;
          }

          if (commitError instanceof Error) {
            try {
              editor._onError(commitError);
            } catch (_e) {}
          }
        }
        if (rethrown !== null) {
          throw rethrown.error;
        }
        return;
      } finally {
        activeEditorState = previousActiveEditorState;
        isReadOnlyMode = previousReadOnlyMode;
        activeEditor = previousActiveEditor;
        editor._updating = previouslyUpdating;
        infiniteTransformCount = 0;
      }

      if (skipCommit) {
        return;
      }
      var shouldUpdate =
        editor._dirtyType !== NO_DIRTY_NODES ||
        editor._deferred.length > 0 ||
        editorStateHasDirtySelection(pendingEditorState, editor);
      if (shouldUpdate) {
        if (pendingEditorState._flushSync) {
          pendingEditorState._flushSync = false;
          $commitPendingUpdates(editor);
        } else if (editorStateWasCloned) {
          scheduleMicroTask(function () {
            $commitPendingUpdates(editor);
          });
        }
      } else {
        pendingEditorState._flushSync = false;
        if (editorStateWasCloned) {
          updateTags.clear();
          editor._deferred = [];
          editor._pendingEditorState = null;

          editor._lastNotifiedSelection = previouslyNotifiedSelection;
        }
      }
    }

    function updateEditorSync(editor, updateFn, options) {
      if (activeEditor === editor && options === undefined) {
        if (isCurrentlyReadOnlyMode()) {
          if (!isCommittingPendingUpdates || isReadOnlyMode) {
            console.warn(
              "updateEditorSync: an editor update (e.g. a command listener that " +
                "mutates the editor) ran while a read-only context was on the " +
                "stack. This most commonly happens when a command is dispatched " +
                "from inside editor.read(). The update has been deferred to a " +
                "fresh writable update so it still applies, but dispatching " +
                "mutations from a read-only context is an anti-pattern \u2014 dispatch " +
                "after editor.read() returns, or via queueMicrotask.",
            );
          }
          $beginUpdate(editor, updateFn, options);
        } else {
          updateFn();
        }
      } else {
        $beginUpdate(editor, updateFn, options);
      }
    }
    function updateEditor(editor, updateFn, options) {
      if (editor._updating) {
        editor._updates.push([updateFn, options]);
      } else {
        $beginUpdate(editor, updateFn, options);
      }
    }

    function mergeRegister() {
      for (
        var _len6 = arguments.length, func = new Array(_len6), _key0 = 0;
        _key0 < _len6;
        _key0++
      ) {
        func[_key0] = arguments[_key0];
      }
      return function () {
        for (var i = func.length - 1; i >= 0; i--) {
          func[i]();
        }

        func.length = 0;
      };
    }

    function registerEventListener(target, type, listener, options) {
      target.addEventListener(type, listener, options);

      return target.removeEventListener.bind(target, type, listener, options);
    }

    function registerEventListeners(target, listeners, options) {
      var entries = Object.entries(listeners);
      return mergeRegister.apply(
        void 0,
        Array.from(
          entries.map(function (_ref108) {
            var type = _ref108[0],
              listener = _ref108[1];
            return registerEventListener(target, type, listener, options);
          }),
        ),
      );
    }

    var ANDROID_COMPOSITION_LATENCY = 30;

    var rootElementToDocument = new WeakMap();

    var documentRegistrations = new WeakMap();

    var documentSelectionChange = createRefCountedRegistry(function (doc) {
      doc.addEventListener("selectionchange", onDocumentSelectionChange);
      return function () {
        return doc.removeEventListener(
          "selectionchange",
          onDocumentSelectionChange,
        );
      };
    });

    function $shouldPreventDefaultAndInsertText(
      selection,
      domTargetRange,
      text,
      timeStamp,
      isBeforeInput,
      cachedDOMSelectionPoints,
    ) {
      var anchor = selection.anchor;
      var focus = selection.focus;
      var anchorNode = anchor.getNode();
      var editor = getActiveEditor();
      var domSelectionPoints;
      if (cachedDOMSelectionPoints !== undefined) {
        domSelectionPoints = cachedDOMSelectionPoints;
      } else {
        var domSelection = getDOMSelection(getWindow(editor));
        domSelectionPoints =
          domSelection !== null
            ? getDOMSelectionPoints(domSelection, editor._rootElement)
            : null;
      }
      var domAnchorNode =
        domSelectionPoints !== null ? domSelectionPoints.anchorNode : null;
      var anchorKey = anchor.key;
      var backingAnchorElement = editor.getElementByKey(anchorKey);
      var textLength = text.length;
      return (
        anchorKey !== focus.key ||
        !$isTextNode(anchorNode) ||
        (((!isBeforeInput &&
          (!CAN_USE_BEFORE_INPUT ||
            editor._inputState.lastBeforeInputInsertTextTimeStamp <
              timeStamp + 50)) ||
          (anchorNode.isDirty() && textLength < 2) ||
          doesContainSurrogatePair(text)) &&
          anchor.offset !== focus.offset &&
          !anchorNode.isComposing()) ||
        $isTokenOrSegmented(anchorNode) ||
        (anchorNode.isDirty() && textLength > 1) ||
        ((isBeforeInput || !CAN_USE_BEFORE_INPUT) &&
          backingAnchorElement !== null &&
          !anchorNode.isComposing() &&
          domAnchorNode !==
            $getDOMTextNode(anchorNode, backingAnchorElement, editor)) ||
        (domSelectionPoints !== null &&
          domTargetRange !== null &&
          (!domTargetRange.collapsed ||
            domTargetRange.startContainer !== domSelectionPoints.anchorNode ||
            domTargetRange.startOffset !== domSelectionPoints.anchorOffset)) ||
        (!anchorNode.isComposing() &&
          (anchorNode.getFormat() !== selection.format ||
            anchorNode.getStyle() !== selection.style)) ||
        $shouldInsertTextAfterOrBeforeTextNode(selection, anchorNode)
      );
    }
    function shouldSkipSelectionChange(domNode, offset) {
      return (
        isDOMTextNode(domNode) &&
        domNode.nodeValue !== null &&
        offset !== 0 &&
        offset !== domNode.nodeValue.length
      );
    }
    function onSelectionChange(domSelection, editor, isActive) {
      var _getDOMSelectionPoint = getDOMSelectionPoints(
          domSelection,
          editor._rootElement,
        ),
        anchorDOM = _getDOMSelectionPoint.anchorNode,
        anchorOffset = _getDOMSelectionPoint.anchorOffset,
        focusDOM = _getDOMSelectionPoint.focusNode,
        focusOffset = _getDOMSelectionPoint.focusOffset;
      var inputState = editor._inputState;
      if (inputState.isSelectionChangeFromDOMUpdate) {
        inputState.isSelectionChangeFromDOMUpdate = false;
        var appliedPoints = inputState.selectionChangeFromDOMUpdatePoints;
        inputState.selectionChangeFromDOMUpdatePoints = null;

        if (
          shouldSkipSelectionChange(anchorDOM, anchorOffset) &&
          shouldSkipSelectionChange(focusDOM, focusOffset) &&
          !inputState.postDeleteSelectionToRestore &&
          (appliedPoints === null ||
            (appliedPoints.anchorNode === anchorDOM &&
              appliedPoints.anchorOffset === anchorOffset &&
              appliedPoints.focusNode === focusDOM &&
              appliedPoints.focusOffset === focusOffset))
        ) {
          return;
        }
      }
      updateEditorSync(editor, function () {
        if (!isActive) {
          $setSelection(null);
          return;
        }
        if (!isSelectionWithinEditor(editor, anchorDOM, focusDOM)) {
          return;
        }

        var drag = inputState.mouseDrag;
        if (drag && !(drag.type === "mousedown" && drag.defaultPrevented)) {
          $adjustMouseDrag(editor, drag, focusDOM);
        }

        var isAdjusted = adjustedMouseEvents.has(drag);
        var selection = $getSelection();

        if (
          inputState.postDeleteSelectionToRestore &&
          $isRangeSelection(selection) &&
          selection.isCollapsed()
        ) {
          var curAnchor = selection.anchor;
          var prevAnchor = inputState.postDeleteSelectionToRestore.anchor;
          if (
            (curAnchor.key === prevAnchor.key &&
              curAnchor.offset === prevAnchor.offset + 1) ||
            (curAnchor.offset === 1 &&
              prevAnchor.getNode().is(curAnchor.getNode().getPreviousSibling()))
          ) {
            selection = inputState.postDeleteSelectionToRestore.clone();
            $setSelection(selection);
          }
        }
        inputState.postDeleteSelectionToRestore = null;

        if ($isRangeSelection(selection)) {
          var anchor = selection.anchor;
          if (selection.isCollapsed()) {
            if (domSelection.type === "Range" && anchorDOM === focusDOM) {
              selection.dirty = true;
            }
            $updateCollapsedSelectionFormatStyle(editor, selection);
          } else {
            var anchorKey = anchor.key;
            var focus = selection.focus;
            var focusKey = focus.key;
            var nodes = selection.getNodes();
            var nodesLength = nodes.length;
            var isBackward = selection.isBackward();

            var _ref109 = isAdjusted
                ? [anchor.offset, focus.offset]
                : [anchorOffset, focusOffset],
              anchorAt = _ref109[0],
              focusAt = _ref109[1];
            var startOffset = isBackward ? focusAt : anchorAt;
            var endOffset = isBackward ? anchorAt : focusAt;
            var startKey = isBackward ? focusKey : anchorKey;
            var endKey = isBackward ? anchorKey : focusKey;
            var combinedFormat = IS_ALL_FORMATTING;
            var hasTextNodes = false;
            for (var i = 0; i < nodesLength; i++) {
              var node = nodes[i];
              var textContentSize = node.getTextContentSize();
              if (
                $isTextNode(node) &&
                textContentSize !== 0 &&
                !(
                  (i === 0 &&
                    node.__key === startKey &&
                    startOffset === textContentSize) ||
                  (i === nodesLength - 1 &&
                    node.__key === endKey &&
                    endOffset === 0)
                )
              ) {
                hasTextNodes = true;
                combinedFormat &= node.getFormat();
                if (combinedFormat === 0) {
                  break;
                }
              }
            }
            selection.format = hasTextNodes ? combinedFormat : 0;
          }
        }

        $dispatchSelectionChangeCommand(
          editor,
          selection,
          selection !== null &&
            ((selection.dirty && !isAdjusted) || !$isRangeSelection(selection)),
        );
      });
    }
    function $updateSelectionFormatStyle(selection, format, style) {
      if (selection.format !== format || selection.style !== style) {
        selection.format = format;
        selection.style = style;
        selection.dirty = true;
      }
    }
    function $updateSelectionFormatStyleFromTextNode(selection, node) {
      var format = node.getFormat();
      var style = node.getStyle();
      $updateSelectionFormatStyle(selection, format, style);
    }

    function $updateCollapsedSelectionFormatStyle(editor, selection) {
      var anchor = selection.anchor;
      var anchorNode = anchor.getNode();

      var windowEvent = getWindow(editor).event;
      var currentTimeStamp = windowEvent
        ? windowEvent.timeStamp
        : performance.now();
      var _editor$_inputState$c = editor._inputState.collapsedSelectionFormat,
        lastFormat = _editor$_inputState$c.format,
        lastStyle = _editor$_inputState$c.style,
        lastOffset = _editor$_inputState$c.offset,
        lastKey = _editor$_inputState$c.key,
        timeStamp = _editor$_inputState$c.timeStamp;
      if (
        currentTimeStamp < timeStamp + 200 &&
        anchor.offset === lastOffset &&
        anchor.key === lastKey
      ) {
        $updateSelectionFormatStyle(selection, lastFormat, lastStyle);
      } else if (anchor.type === "text") {
        if (!$isTextNode(anchorNode)) {
          formatDevErrorMessage(
            "Point.getNode() must return TextNode when type is text",
          );
        }
        $updateSelectionFormatStyleFromTextNode(selection, anchorNode);
      } else if (editor.isComposing() || $getRoot().getTextContent() !== "") {
        if (!$isElementNode(anchorNode)) {
          formatDevErrorMessage(
            "Point.getNode() must return ElementNode when type is element",
          );
        }
        if (anchorNode.isEmpty()) {
          $internalRefreshSelectionFormatAndStyle(selection, "");
        } else {
          $updateSelectionFormatStyle(selection, selection.format, "");
        }
      }
    }

    function onClick(event, editor) {
      updateEditorSync(editor, function () {
        var selection = $getSelection();
        var domSelection = getDOMSelection(getWindow(editor));
        var lastSelection = $getPreviousSelection();
        if (domSelection) {
          if ($isRangeSelection(selection)) {
            var anchor = selection.anchor;
            var anchorNode = anchor.getNode();
            if (
              anchor.type === "element" &&
              anchor.offset === 0 &&
              selection.isCollapsed() &&
              !$isRootNode(anchorNode) &&
              $getRoot().getChildrenSize() === 1 &&
              anchorNode.getTopLevelElementOrThrow().isEmpty() &&
              lastSelection !== null &&
              selection.is(lastSelection)
            ) {
              domSelection.removeAllRanges();
              selection.dirty = true;
            }
          } else if (
            event.pointerType === "touch" ||
            event.pointerType === "pen" ||
            (IS_IOS && editor._inputState.lastPointerType !== "mouse")
          ) {
            var domSelectionPoints = getDOMSelectionPoints(
              domSelection,
              editor._rootElement,
            );
            var domAnchorNode = domSelectionPoints.anchorNode;

            if (isHTMLElement(domAnchorNode) || isDOMTextNode(domAnchorNode)) {
              var newSelection = $internalCreateRangeSelection(
                lastSelection,
                domSelection,
                editor,
                event,
              );
              $setSelection(newSelection);
            }
          }
        }

        if (
          IS_FIREFOX &&
          domSelection !== null &&
          domSelection.rangeCount === 0
        ) {
          var rootElement = editor._rootElement;
          if (rootElement !== null && event.target === rootElement) {
            var clientY = event.clientY;
            var offset = rootElement.childNodes.length;
            for (var i = 0; i < rootElement.childNodes.length; i++) {
              var child = rootElement.childNodes[i];
              if (isHTMLElement(child)) {
                var rect = child.getBoundingClientRect();
                if (clientY <= (rect.top + rect.bottom) / 2) {
                  offset = i;
                  break;
                }
              }
            }
            domSelection.setBaseAndExtent(
              rootElement,
              offset,
              rootElement,
              offset,
            );
            var _newSelection = $internalCreateRangeSelection(
              lastSelection,
              domSelection,
              editor,
              event,
            );
            if (_newSelection !== null) {
              $setSelection(_newSelection);
            } else {
              domSelection.removeAllRanges();
            }
          }
        }
        _dispatchCommand(editor, CLICK_COMMAND, event);
      });
    }

    var TAP_SLOP_PX = 10;

    var FOCUSABLE_SELECTOR =
      "input:not(:disabled),textarea:not(:disabled),select:not(:disabled)," +
      "button:not(:disabled),a[href],area[href],label,summary,iframe,object," +
      "embed,audio[controls],video[controls],[tabindex]," +
      '[contenteditable]:not([contenteditable="false"])';

    function onMouseDownIOS(event, editor) {
      var rootElement = editor.getRootElement();
      if (rootElement === null) {
        return;
      }
      if (!isDecoratorTapIOS(event, editor, rootElement)) {
        restoreInputModeIOS(editor, rootElement);
        return;
      }
      event.preventDefault();
      if (getActiveElementDeep(rootElement.ownerDocument) !== rootElement) {
        if (editor._inputState.savedInputMode === undefined) {
          editor._inputState.savedInputMode =
            rootElement.getAttribute("inputmode");
        }
        rootElement.setAttribute("inputmode", "none");
        rootElement.focus({
          preventScroll: true,
        });
      }
    }
    function isDecoratorTapIOS(event, editor, rootElement) {
      if (editor._inputState.lastPointerType === "mouse") {
        return false;
      }
      var target = getComposedEventTarget(event);
      if (!isDOMNode(target)) {
        return false;
      }

      var inDecorator = false;
      for (var node = target; node !== null; node = getParentElement(node)) {
        if (node === rootElement) {
          return inDecorator;
        }
        if (node.nodeType === DOM_ELEMENT_TYPE) {
          var element = node;
          if (element.matches(FOCUSABLE_SELECTOR)) {
            return false;
          }
          if (element.getAttribute("data-lexical-decorator") === "true") {
            inDecorator = true;
          }
        }
      }
      return false;
    }

    function onTouchEndIOS(event, editor, rootElement) {
      if (editor._inputState.savedInputMode === undefined) {
        return;
      }
      if (!isDecoratorTapIOS(event, editor, rootElement)) {
        if (getActiveElementDeep(rootElement.ownerDocument) === rootElement) {
          rootElement.blur();
        }
        restoreInputModeIOS(editor, rootElement);
      }
    }

    function restoreInputModeIOS(editor, rootElement) {
      var savedInputMode = editor._inputState.savedInputMode;
      if (savedInputMode !== undefined) {
        editor._inputState.savedInputMode = undefined;
        if (savedInputMode === null) {
          rootElement.removeAttribute("inputmode");
        } else {
          rootElement.setAttribute("inputmode", savedInputMode);
        }
      }
    }

    function registerTapListenerIOS(rootElement, onTap) {
      var start = null;
      var options = {
        capture: true,
        passive: true,
      };
      return mergeRegister(
        registerEventListener(
          rootElement,
          "touchstart",
          function (event) {
            var touch = event.touches.length === 1 ? event.touches[0] : null;
            start = touch
              ? {
                  x: touch.clientX,
                  y: touch.clientY,
                }
              : null;
          },
          options,
        ),
        registerEventListener(
          rootElement,
          "touchend",
          function (event) {
            var touch = event.changedTouches[0];
            if (
              start !== null &&
              touch &&
              event.touches.length === 0 &&
              Math.abs(touch.clientX - start.x) <= TAP_SLOP_PX &&
              Math.abs(touch.clientY - start.y) <= TAP_SLOP_PX
            ) {
              onTap(event);
            }
            start = null;
          },
          options,
        ),
      );
    }
    function onPointerDown(event, editor) {
      var target = getComposedEventTarget(event);
      var pointerType = event.pointerType;
      if (
        isDOMNode(target) &&
        pointerType !== "touch" &&
        pointerType !== "pen" &&
        event.button === 0
      ) {
        updateEditorSync(editor, function () {
          if (!isDOMCapturingSelection(target, editor)) {
            editor._inputState.isSelectionChangeFromMouseDown = true;
          }
        });
      }
    }

    var adjustedMouseEvents = new WeakSet();

    function $adjustMouseDrag(editor, event, focusDOM) {
      if (focusDOM === void 0) {
        focusDOM = null;
      }
      var selection = $getSelection();
      var before = selection && selection.clone();
      $moveMouseDragFocus(editor, event, focusDOM);
      var after = $getSelection();
      var drag = editor._inputState.mouseDrag;
      if (drag && after && !after.is(before)) {
        adjustedMouseEvents.add(drag);
      }

      if (event.type === "mousedown" && $isRangeSelection(after)) {
        $internalRefreshSelectionFormatAndStyle(
          after,
          $isRangeSelection(before) ? before.anchor.key : "",
        );
      }
    }
    function $moveMouseDragFocus(editor, event, focusDOM) {
      var previous = $getPreviousSelection();
      var isPress = event.type === "mousedown";
      var isCaret = isPress && !event.shiftKey;
      var decorator = focusDOM && $getNearestNodeFromDOMNode(focusDOM);

      if ($isDecoratorNode(decorator)) {
        if (!isPress) {
          if ($isRangeSelection(previous)) {
            $setSelection(previous.clone());
          }
        } else if (isCaret && decorator.isInline()) {
          decorator.selectPrevious();
        }
      }
      var current = $getSelection();

      var selection =
        current ||
        (isCaret
          ? $createRangeSelection()
          : $isRangeSelection(previous)
            ? previous.clone()
            : null);
      var root = editor.getRootElement();
      var doc = root && root.getRootNode();
      if (
        !$isRangeSelection(selection) ||
        (isCaret && !selection.isCollapsed()) ||
        !(isDOMDocumentNode(doc) || isDOMShadowRoot(doc))
      ) {
        return;
      }
      var anchor = selection.anchor,
        focus = selection.focus;

      if (!isPress && $isRangeSelection(previous)) {
        var _previous$anchor = previous.anchor,
          key = _previous$anchor.key,
          offset = _previous$anchor.offset,
          type = _previous$anchor.type;
        anchor.set(key, offset, type, true);
      }
      var x = event.clientX,
        y = event.clientY;

      var target = doc.elementFromPoint && doc.elementFromPoint(x, y);
      var hit = target && $getNearestNodeFromDOMNode(target);
      var $leaf = function $leaf(node, dir) {
        return $isElementNode(node)
          ? dir === "next"
            ? node.getLastDescendant()
            : node.getFirstDescendant()
          : node;
      };

      var candidates = [null];
      var block =
        $isElementNode(hit) &&
        !hit.isInline() &&
        ($isRootNode(hit)
          ? $findMatchingParent(focus.getNode(), $isBlockElementNode)
          : hit);
      for (var caret of block ? $getChildCaret(block, "next") : []) {
        candidates.push($getSiblingCaret(caret.origin, "previous"), caret);
      }
      var win = getWindow(editor);
      var range = win.document.createRange();
      var offLine = null;
      for (var _caret of candidates) {
        var node = _caret ? $leaf(_caret.origin, _caret.direction) : hit;
        if (!$isDecoratorNode(node) || !node.isInline() || node === offLine) {
          continue;
        }
        var dom = editor.getElementByKey(node.getKey());
        if (!dom) {
          continue;
        }

        range.selectNodeContents(dom);
        var contents = range.getBoundingClientRect();
        var rect = dom.getBoundingClientRect();
        var _ref110 = contents.height > rect.height ? contents : rect,
          bottom = _ref110.bottom,
          left = _ref110.left,
          right = _ref110.right,
          top = _ref110.top;

        if (_caret && (y < top || y > bottom)) {
          offLine = node;
          continue;
        }

        var isRtl =
          win.getComputedStyle(getParentElement(dom) || dom).direction ===
          "rtl";
        var isAfter = x * 2 > left + right !== isRtl;
        var dir = isAfter ? "next" : "previous";

        var sib = _caret && _caret.getNodeAtCaret();
        var sibDOM = sib && editor.getElementByKey(sib.getKey());
        var sibRects = sibDOM ? sibDOM.getClientRects() : [];
        var sibRect = sibRects[isAfter ? 0 : sibRects.length - 1];
        if (
          !_caret ||
          (_caret.direction === dir &&
            win.getComputedStyle(dom).cssFloat === "none" &&
            (!sib ||
              $isLineBreakNode(sib) ||
              (sibRect &&
                (isAfter === isRtl
                  ? sibRect.right * 2 > left + right
                  : sibRect.left * 2 < left + right))))
        ) {
          if (!node.is($leaf($getAdjacentNode(focus, isAfter), dir))) {
            var beside = $getSiblingCaret(node, dir);
            $setPointFromCaret(focus, beside);
            if (isCaret) {
              $setPointFromCaret(anchor, beside);
            }
          }
          if (!current) {
            $setSelection(selection);
          }
          return;
        }
      }

      if ($isDecoratorNode(decorator) && !isPress) {
        var ownerDoc = win.document;
        var _caret2 =
          ownerDoc.caretPositionFromPoint &&
          ownerDoc.caretPositionFromPoint(x, y, {
            shadowRoots: isDOMShadowRoot(doc) ? [doc] : [],
          });
        var resolved =
          _caret2 &&
          $internalResolveSelectionPoint(
            _caret2.offsetNode,
            _caret2.offset,
            null,
            editor,
          );
        if (resolved) {
          var _resolved$ = resolved[0],
            _key1 = _resolved$.key,
            _offset = _resolved$.offset,
            _type = _resolved$.type;
          focus.set(_key1, _offset, _type);
        }
      }
    }
    function getTargetRange(event) {
      if (!event.getTargetRanges) {
        return null;
      }
      var targetRanges = event.getTargetRanges();
      if (targetRanges.length === 0) {
        return null;
      }
      return targetRanges[0];
    }

    function $maybeMoveSelectionPastTrailingAcceptanceBoundary(insertedText) {
      var lastKeyCode = getActiveEditor()._inputState.lastKeyCode;
      if (
        insertedText == null ||
        insertedText.length <= 1 ||
        lastKeyCode == null
      ) {
        return;
      }
      var characterToSearchFor =
        lastKeyCode.length === 1
          ? lastKeyCode
          : lastKeyCode === "Enter"
            ? "\n"
            : lastKeyCode === "Tab"
              ? "\t"
              : null;
      if (!characterToSearchFor) {
        return;
      }
      var selection = $getSelection();
      if (!$isRangeSelection(selection) || !selection.isCollapsed()) {
        return;
      }
      var anchorNode = selection.anchor.getNode();
      if (!$isTextNode(anchorNode)) {
        return;
      }
      var offset = selection.anchor.offset;
      if (anchorNode.getTextContentSize() === offset) {
        var nextSibling = anchorNode.getNextSibling();
        if (characterToSearchFor === "\n") {
          if (IS_IOS) {
            return;
          }
          if ($isLineBreakNode(nextSibling)) {
            nextSibling.selectEnd();
          } else if (!nextSibling) {
            var block = $findMatchingParent(anchorNode, $isBlockElementNode);
            var nextBlock = block && block.getNextSibling();
            if ($isElementNode(nextBlock)) {
              nextBlock.selectStart();
            }
          }
        } else if (characterToSearchFor === "\t") {
          if ($isTabNode(nextSibling)) {
            nextSibling.selectEnd();
          }
        } else if (
          $isTextNode(nextSibling) &&
          nextSibling.getTextContent()[0] === characterToSearchFor
        ) {
          nextSibling.select(1, 1);
        }
      } else if (anchorNode.getTextContent()[offset] === characterToSearchFor) {
        anchorNode.select(offset + 1, offset + 1);
      }
    }
    function $canRemoveText(anchorNode, focusNode) {
      return (
        anchorNode !== focusNode ||
        $isElementNode(anchorNode) ||
        $isElementNode(focusNode) ||
        !$isTokenOrTab(anchorNode) ||
        !$isTokenOrTab(focusNode)
      );
    }
    function isPossiblyAndroidKeyPress(inputState, timeStamp) {
      return (
        inputState.lastKeyCode === "MediaLast" &&
        timeStamp <
          inputState.lastKeyDownTimeStamp + ANDROID_COMPOSITION_LATENCY
      );
    }
    function clearHandledSelectionCommandInsertText(inputState) {
      inputState.isInsertTextAfterHandledSelectionCommand = false;
      if (inputState.handledSelectionCommandTimeoutId !== null) {
        clearTimeout(inputState.handledSelectionCommandTimeoutId);
        inputState.handledSelectionCommandTimeoutId = null;
      }
    }
    function markHandledSelectionCommandInsertText(inputState) {
      if (!IS_APPLE || IS_IOS || !IS_CHROME) {
        return;
      }
      clearHandledSelectionCommandInsertText(inputState);
      inputState.isInsertTextAfterHandledSelectionCommand = true;
      inputState.handledSelectionCommandTimeoutId = setTimeout(function () {
        return clearHandledSelectionCommandInsertText(inputState);
      }, 0);
    }
    function registerDefaultCommandHandlers(editor) {
      editor.registerCommand(
        BEFORE_INPUT_COMMAND,
        $handleBeforeInput,
        COMMAND_PRIORITY_EDITOR,
      );
      editor.registerCommand(
        INPUT_COMMAND,
        $handleInput,
        COMMAND_PRIORITY_EDITOR,
      );
      editor.registerCommand(
        COMPOSITION_START_COMMAND,
        $handleCompositionStart,
        COMMAND_PRIORITY_EDITOR,
      );
      editor.registerCommand(
        COMPOSITION_END_COMMAND,
        $handleCompositionEnd,
        COMMAND_PRIORITY_EDITOR,
      );
      editor.registerCommand(
        KEY_DOWN_COMMAND,
        $handleKeyDown,
        COMMAND_PRIORITY_EDITOR,
      );
    }

    function $isInputEventTargetingCapturedSelection(event, editor) {
      var composedTarget = getComposedEventTarget(event);
      if (
        isHTMLElement(composedTarget) &&
        isDOMCapturingSelection(composedTarget, editor)
      ) {
        return true;
      }

      var rootElement = editor.getRootElement();
      if (rootElement === null) {
        return false;
      }
      var activeElement = getActiveElementDeep(rootElement.ownerDocument);
      return (
        activeElement !== null &&
        rootElement.contains(activeElement) &&
        (isDOMCapturingSelection(activeElement, editor) ||
          $isSelectionCapturedInDecoratorInput(rootElement, activeElement))
      );
    }
    function onBeforeInput(event, editor) {
      var inputType = event.inputType;

      if (
        inputType === "deleteCompositionText" ||
        (IS_FIREFOX && isFirefoxClipboardEvents(editor))
      ) {
        return;
      } else if (inputType === "insertCompositionText") {
        return;
      }

      updateEditorSync(
        editor,
        function () {
          if (!$isInputEventTargetingCapturedSelection(event, editor)) {
            _dispatchCommand(editor, BEFORE_INPUT_COMMAND, event);
          }
        },
        {
          event: event,
        },
      );
    }
    function $handleBeforeInput(event) {
      var inputType = event.inputType;
      var targetRange = getTargetRange(event);
      var editor = getActiveEditor();
      var inputState = editor._inputState;
      var selection = $getSelection();

      if (
        inputType === "insertText" &&
        event.data &&
        inputState.isInsertTextAfterHandledSelectionCommand
      ) {
        clearHandledSelectionCommandInsertText(inputState);
        event.preventDefault();
        if ($isRangeSelection(selection) && !selection.isCollapsed()) {
          var point = selection.isBackward()
            ? selection.anchor
            : selection.focus;
          selection.anchor.set(point.key, point.offset, point.type);
          selection.focus.set(point.key, point.offset, point.type);
        }
        return true;
      }
      if (inputType === "deleteContentBackward") {
        if (selection === null) {
          var prevSelection = $getPreviousSelection();
          if (!$isRangeSelection(prevSelection)) {
            return true;
          }
          $setSelection(prevSelection.clone());
        }
        if ($isRangeSelection(selection)) {
          var isSelectionAnchorSameAsFocus =
            selection.anchor.key === selection.focus.key;
          if (
            isPossiblyAndroidKeyPress(inputState, event.timeStamp) &&
            editor.isComposing() &&
            isSelectionAnchorSameAsFocus
          ) {
            $setCompositionKey(null);
            inputState.lastKeyDownTimeStamp = 0;

            setTimeout(function () {
              updateEditorSync(editor, function () {
                $setCompositionKey(null);
              });
            }, ANDROID_COMPOSITION_LATENCY);
            if ($isRangeSelection(selection)) {
              var _anchorNode = selection.anchor.getNode();
              _anchorNode.markDirty();
              if (!$isTextNode(_anchorNode)) {
                formatDevErrorMessage("Anchor node must be a TextNode");
              }
              $updateSelectionFormatStyleFromTextNode(selection, _anchorNode);
            }
          } else {
            $setCompositionKey(null);

            if (IS_IOS && targetRange !== null && !targetRange.collapsed) {
              selection.applyDOMRange(targetRange);
              if (!selection.isCollapsed()) {
                event.preventDefault();
                selection.removeText();
                return true;
              }
            }
            event.preventDefault();

            var selectedNode = selection.anchor.getNode();
            var selectedNodeText = selectedNode.getTextContent();

            var selectedNodeCanInsertTextAfter =
              selectedNode.canInsertTextAfter();
            var hasSelectedAllTextInNode =
              selection.anchor.offset === 0 &&
              selection.focus.offset === selectedNodeText.length;
            var shouldLetBrowserHandleDelete =
              IS_ANDROID_CHROME &&
              isSelectionAnchorSameAsFocus &&
              !hasSelectedAllTextInNode &&
              selectedNodeCanInsertTextAfter;

            if (shouldLetBrowserHandleDelete && selection.isCollapsed()) {
              shouldLetBrowserHandleDelete = !$isDecoratorNode(
                $getAdjacentNode(selection.anchor, true),
              );
            }
            if (!shouldLetBrowserHandleDelete) {
              _dispatchCommand(editor, DELETE_CHARACTER_COMMAND, true);

              var selectionAfterDelete = $getSelection();
              if (
                IS_ANDROID_CHROME &&
                $isRangeSelection(selectionAfterDelete) &&
                selectionAfterDelete.isCollapsed()
              ) {
                inputState.postDeleteSelectionToRestore = selectionAfterDelete;

                setTimeout(function () {
                  return (inputState.postDeleteSelectionToRestore = null);
                });
              }
            }
          }
          return true;
        }
      }
      if (!$isRangeSelection(selection)) {
        if (inputType === "historyUndo" || inputType === "historyRedo") {
          event.preventDefault();
          _dispatchCommand(
            editor,
            inputType === "historyUndo" ? UNDO_COMMAND : REDO_COMMAND,
          );
        }
        return true;
      }
      var data = event.data;

      if (inputState.unprocessedBeforeInputData !== null) {
        $updateSelectedTextFromDOM(
          false,
          editor,
          inputState.unprocessedBeforeInputData,
        );
      }

      var deleteForwardCharacter = false;
      if (
        (!selection.dirty || inputState.unprocessedBeforeInputData !== null) &&
        selection.isCollapsed() &&
        !$isRootNode(selection.anchor.getNode()) &&
        targetRange !== null
      ) {
        var _selection$anchor = selection.anchor,
          key = _selection$anchor.key,
          offset = _selection$anchor.offset,
          type = _selection$anchor.type;
        var frame = editor._slotsUsed && $getPointSlotFrame(selection.anchor);
        selection.applyDOMRange(targetRange);

        var isForward = inputType.endsWith("Forward");
        if (frame !== false && (isForward || inputType.endsWith("Backward"))) {
          var caret = $createPoint(key, offset, type);
          var _anchor = selection.anchor,
            _focus = selection.focus;
          var leftFrame =
            !$isSameFrame($getPointSlotFrame(_anchor), frame) ||
            !$isSameFrame($getPointSlotFrame(_focus), frame);
          var wrongSide =
            !leftFrame &&
            frame !== null &&
            (isForward
              ? _anchor.isBefore(caret) || _focus.isBefore(caret)
              : caret.isBefore(_anchor) || caret.isBefore(_focus));
          if (leftFrame || wrongSide) {
            _anchor.set(key, offset, type);
            _focus.set(key, offset, type);
            deleteForwardCharacter =
              wrongSide && inputType === "deleteContentForward";
          }
        }
      }
      inputState.unprocessedBeforeInputData = null;
      var anchor = selection.anchor;
      var focus = selection.focus;
      var anchorNode = anchor.getNode();
      var focusNode = focus.getNode();
      if (inputType === "insertText" || inputType === "insertTranspose") {
        if (data === "\n") {
          event.preventDefault();
          _dispatchCommand(editor, INSERT_LINE_BREAK_COMMAND, false);
        } else if (data === DOUBLE_LINE_BREAK) {
          event.preventDefault();
          _dispatchCommand(editor, INSERT_PARAGRAPH_COMMAND);
        } else if (data == null && event.dataTransfer) {
          var text = event.dataTransfer.getData("text/plain");
          event.preventDefault();
          selection.insertRawText(text);
        } else if (
          data != null &&
          $shouldPreventDefaultAndInsertText(
            selection,
            targetRange,
            data,
            event.timeStamp,
            true,
          )
        ) {
          event.preventDefault();
          _dispatchCommand(editor, CONTROLLED_TEXT_INSERTION_COMMAND, data);
          $maybeMoveSelectionPastTrailingAcceptanceBoundary(data);
        } else {
          inputState.unprocessedBeforeInputData = data;
        }
        inputState.lastBeforeInputInsertTextTimeStamp = event.timeStamp;
        return true;
      }

      event.preventDefault();
      switch (inputType) {
        case "insertFromYank":
        case "insertFromDrop":
        case "insertReplacementText": {
          _dispatchCommand(editor, CONTROLLED_TEXT_INSERTION_COMMAND, event);
          var textFromDataTransfer = event.dataTransfer
            ? event.dataTransfer.getData("text/plain")
            : null;
          $maybeMoveSelectionPastTrailingAcceptanceBoundary(
            textFromDataTransfer != null ? textFromDataTransfer : event.data,
          );
          break;
        }
        case "insertFromComposition": {
          inputState.compositionPhase = "idle";
          var skipRedundantInsert = inputState.hadOrphanedCompositionEvents;
          inputState.hadOrphanedCompositionEvents = false;
          var prevCompositionKey = editor._compositionKey;
          $setCompositionKey(null);
          if (!skipRedundantInsert) {
            _dispatchCommand(editor, CONTROLLED_TEXT_INSERTION_COMMAND, event);
          }
          $cleanupComposedSubclass(prevCompositionKey);
          break;
        }
        case "insertLineBreak": {
          $setCompositionKey(null);
          inputState.isInsertLineBreak = false;
          _dispatchCommand(editor, INSERT_LINE_BREAK_COMMAND, false);
          break;
        }
        case "insertParagraph": {
          $setCompositionKey(null);

          if (inputState.isInsertLineBreak) {
            inputState.isInsertLineBreak = false;
            _dispatchCommand(editor, INSERT_LINE_BREAK_COMMAND, false);
          } else {
            _dispatchCommand(editor, INSERT_PARAGRAPH_COMMAND);
          }
          break;
        }
        case "insertFromPaste":
        case "insertFromPasteAsQuotation": {
          _dispatchCommand(editor, PASTE_COMMAND, event);
          break;
        }
        case "deleteByComposition": {
          if ($canRemoveText(anchorNode, focusNode)) {
            _dispatchCommand(editor, REMOVE_TEXT_COMMAND, event);
          }
          break;
        }
        case "deleteByDrag": {
          $addUpdateTag(SKIP_SELECTION_FOCUS_TAG);
          _dispatchCommand(editor, REMOVE_TEXT_COMMAND, event);
          break;
        }
        case "deleteByCut": {
          _dispatchCommand(editor, REMOVE_TEXT_COMMAND, event);
          break;
        }
        case "deleteContent": {
          _dispatchCommand(editor, DELETE_CHARACTER_COMMAND, false);
          break;
        }
        case "deleteWordBackward": {
          _dispatchCommand(editor, DELETE_WORD_COMMAND, true);
          break;
        }
        case "deleteWordForward": {
          _dispatchCommand(editor, DELETE_WORD_COMMAND, false);
          break;
        }
        case "deleteHardLineBackward":
        case "deleteSoftLineBackward": {
          _dispatchCommand(editor, DELETE_LINE_COMMAND, true);
          break;
        }
        case "deleteContentForward":
        case "deleteHardLineForward":
        case "deleteSoftLineForward": {
          _dispatchCommand(
            editor,
            deleteForwardCharacter
              ? DELETE_CHARACTER_COMMAND
              : DELETE_LINE_COMMAND,
            false,
          );
          break;
        }
        case "formatStrikeThrough": {
          _dispatchCommand(editor, FORMAT_TEXT_COMMAND, "strikethrough");
          break;
        }
        case "formatBold": {
          _dispatchCommand(editor, FORMAT_TEXT_COMMAND, "bold");
          break;
        }
        case "formatItalic": {
          _dispatchCommand(editor, FORMAT_TEXT_COMMAND, "italic");
          break;
        }
        case "formatUnderline": {
          _dispatchCommand(editor, FORMAT_TEXT_COMMAND, "underline");
          break;
        }
        case "historyUndo": {
          _dispatchCommand(editor, UNDO_COMMAND);
          break;
        }
        case "historyRedo": {
          _dispatchCommand(editor, REDO_COMMAND);
          break;
        }
      }
      return true;
    }
    function onInput(event, editor) {
      event.stopPropagation();
      var inputState = editor._inputState;
      clearHandledSelectionCommandInsertText(inputState);

      updateEditorSync(
        editor,
        function () {
          if (!$isInputEventTargetingCapturedSelection(event, editor)) {
            editor.dispatchCommand(INPUT_COMMAND, event);
          }
        },
        {
          event: event,
        },
      );
      inputState.unprocessedBeforeInputData = null;
    }
    function $handleInput(event) {
      var editor = getActiveEditor();
      var inputState = editor._inputState;
      var selection = $getSelection();
      var data = event.data;
      var targetRange = getTargetRange(event);

      if (event.inputType === "deleteCompositionText") {
        inputState.hadOrphanedCompositionEvents = false;
      }
      var handled = false;
      var rerenderText = false;
      if (data != null && $isRangeSelection(selection)) {
        var domSelection = getDOMSelection(getWindow(editor));
        var domSelectionPoints =
          domSelection !== null
            ? getDOMSelectionPoints(domSelection, editor._rootElement)
            : null;

        var isOrphanedCompositionEnd =
          event.inputType === "insertCompositionText" &&
          inputState.compositionPhase !== "ending-firefox" &&
          !editor.isComposing();
        if (isOrphanedCompositionEnd) {
          inputState.hadOrphanedCompositionEvents = true;
        }
        var inputAnchorNode = selection.anchor.getNode();
        var isCompositionOnToken =
          event.inputType === "insertCompositionText" &&
          inputState.compositionPhase !== "ending-firefox" &&
          editor.isComposing() &&
          $isTextNode(inputAnchorNode) &&
          $isTokenOrSegmented(inputAnchorNode);
        if (
          !isOrphanedCompositionEnd &&
          !isCompositionOnToken &&
          $shouldPreventDefaultAndInsertText(
            selection,
            targetRange,
            data,
            event.timeStamp,
            false,
            domSelectionPoints,
          )
        ) {
          handled = true;

          if (inputState.compositionPhase === "ending-firefox") {
            var tokenRedirected = $onCompositionEndImpl(editor, data);
            inputState.compositionPhase = "idle";
            if (tokenRedirected) {
              $addUpdateTag(COMPOSITION_END_TAG);
              $flushMutations();
              return true;
            }
          }
          var anchor = selection.anchor;
          var anchorNode = anchor.getNode();
          if (domSelection === null || domSelectionPoints === null) {
            return true;
          }
          var isBackward = selection.isBackward();
          var startOffset = isBackward
            ? selection.anchor.offset
            : selection.focus.offset;
          var endOffset = isBackward
            ? selection.focus.offset
            : selection.anchor.offset;

          if (
            !CAN_USE_BEFORE_INPUT ||
            selection.isCollapsed() ||
            !$isTextNode(anchorNode) ||
            domSelectionPoints.anchorNode === null ||
            anchorNode.getTextContent().slice(0, startOffset) +
              data +
              anchorNode.getTextContent().slice(startOffset + endOffset) !==
              getAnchorTextFromDOM(domSelectionPoints.anchorNode)
          ) {
            _dispatchCommand(editor, CONTROLLED_TEXT_INSERTION_COMMAND, data);

            rerenderText = event.inputType === "insertText";
          }
          var textLength = data.length;

          if (
            IS_FIREFOX &&
            textLength > 1 &&
            event.inputType === "insertCompositionText" &&
            !editor.isComposing()
          ) {
            selection.anchor.offset -= textLength;
            selection._cachedNodes = null;
            selection._cachedIsBackward = null;
          }

          if (IS_ANDROID_CHROME && editor.isComposing()) {
            inputState.lastKeyDownTimeStamp = 0;
            $setCompositionKey(null);
          }
        }
      }
      if (!handled) {
        var characterData = data !== null ? data : undefined;
        $updateSelectedTextFromDOM(false, editor, characterData);

        if (inputState.compositionPhase === "ending-firefox") {
          $onCompositionEndImpl(editor, data || undefined);
          $addUpdateTag(COMPOSITION_END_TAG);
          inputState.compositionPhase = "idle";
        }
      }

      $flushMutations(rerenderText);
      return true;
    }
    function onCompositionStart(event, editor) {
      _dispatchCommand(editor, COMPOSITION_START_COMMAND, event);
    }
    function $handleCompositionStart(event) {
      var editor = getActiveEditor();
      var inputState = editor._inputState;
      var selection = $getSelection();
      if ($isRangeSelection(selection) && !editor.isComposing()) {
        inputState.compositionPhase = "composing";
        inputState.hadOrphanedCompositionEvents = false;
        var anchor = selection.anchor;
        var node = selection.anchor.getNode();
        $setCompositionKey(anchor.key);
        $addUpdateTag(COMPOSITION_START_TAG);
        if (
          event.timeStamp <
            inputState.lastKeyDownTimeStamp + ANDROID_COMPOSITION_LATENCY ||
          anchor.type === "element" ||
          !selection.isCollapsed() ||
          (!IS_ANDROID_CHROME &&
            (node.getFormat() !== selection.format ||
              ($isTextNode(node) && node.getStyle() !== selection.style))) ||
          ($isTextNode(node) &&
            ($isTokenOrSegmented(node) ||
              (anchor.offset === 0 && !node.canInsertTextBefore()) ||
              (anchor.offset === node.getTextContentSize() &&
                !node.canInsertTextAfter())))
        ) {
          if (!IS_IOS && (IS_SAFARI || IS_APPLE_WEBKIT)) {
            $prepareCompositionTarget(selection);
          } else {
            _dispatchCommand(
              editor,
              CONTROLLED_TEXT_INSERTION_COMMAND,
              COMPOSITION_START_CHAR,
            );
          }
          var updatedSelection = $getSelection();
          if ($isRangeSelection(updatedSelection)) {
            $setCompositionKey(updatedSelection.anchor.key);
          }
        }
      }
      return true;
    }
    function $handleCompositionEnd(event) {
      var editor = getActiveEditor();
      editor._inputState.compositionPhase = "idle";
      $onCompositionEndImpl(editor, event.data);
      $addUpdateTag(COMPOSITION_END_TAG);
      return true;
    }
    function $cleanupComposedSubclass(compositionKey) {
      var inputState = getActiveEditor()._inputState;
      var composedSegmentedKey = inputState.composedSegmentedKey;
      inputState.composedSegmentedKey = null;
      if (compositionKey === null || compositionKey !== composedSegmentedKey) {
        return;
      }
      var composedNode = $getNodeByKey(compositionKey);
      if (
        !$isTextNode(composedNode) ||
        composedNode.getType() === "text" ||
        $isTokenOrSegmented(composedNode) ||
        !composedNode.isAttached()
      ) {
        return;
      }
      var sel = $getSelection();
      var offset =
        $isRangeSelection(sel) && sel.anchor.key === compositionKey
          ? sel.anchor.offset
          : null;
      var replacement = $createTextNode(composedNode.getTextContent());
      replacement.setFormat(composedNode.getFormat());
      replacement.setStyle(composedNode.getStyle());
      composedNode.replace(replacement);
      if (offset !== null) {
        var safeOffset = Math.min(offset, replacement.getTextContentSize());
        replacement.select(safeOffset, safeOffset);
      }
    }
    function $onCompositionEndImpl(editor, data) {
      var compositionKey = editor._compositionKey;
      $setCompositionKey(null);

      if (compositionKey !== null && data != null) {
        if (data === "") {
          var _node11 = $getNodeByKey(compositionKey);
          var domElement = editor.getElementByKey(compositionKey);
          var textNode =
            domElement !== null && $isTextNode(_node11)
              ? $getDOMTextNode(_node11, domElement, editor)
              : null;
          if (
            textNode !== null &&
            textNode.nodeValue !== null &&
            $isTextNode(_node11)
          ) {
            var domSelection = getDOMSelection(getWindow(editor));
            var domSelectionPoints =
              domSelection &&
              getDOMSelectionPoints(domSelection, editor._rootElement);
            var anchorOffset = null;
            var focusOffset = null;
            if (
              domSelectionPoints !== null &&
              domSelectionPoints.anchorNode === textNode
            ) {
              anchorOffset = domSelectionPoints.anchorOffset;
              focusOffset = domSelectionPoints.focusOffset;
            }
            $updateTextNodeFromDOMContent(
              _node11,
              textNode.nodeValue,
              anchorOffset,
              focusOffset,
              true,
            );
          }
          $cleanupComposedSubclass(compositionKey);
          return false;
        } else if (data[data.length - 1] === "\n") {
          var selection = $getSelection();
          if ($isRangeSelection(selection) || $isNodeSelection(selection)) {
            if ($isRangeSelection(selection)) {
              var focus = selection.focus;
              selection.anchor.set(focus.key, focus.offset, focus.type);
            }
            _dispatchCommand(editor, KEY_ENTER_COMMAND, null);
            $cleanupComposedSubclass(compositionKey);
            return false;
          }
        }

        var node = $getNodeByKey(compositionKey);
        if (node !== null && $isTextNode(node) && $isTokenOrSegmented(node)) {
          node.markDirty();
          var _selection2 = $getSelection();
          var textLen = node.getTextContentSize();
          var offset =
            $isRangeSelection(_selection2) &&
            _selection2.anchor.key === compositionKey
              ? _selection2.anchor.offset
              : textLen;
          node.select(offset, offset).insertText(data);
          return true;
        }
      }
      $updateSelectedTextFromDOM(true, editor, data);
      $cleanupComposedSubclass(compositionKey);
      return false;
    }
    function onCompositionEnd(event, editor) {
      var inputState = editor._inputState;
      if (IS_FIREFOX) {
        inputState.compositionPhase = "ending-firefox";
      } else if (
        event.data === "" ||
        IS_IOS ||
        !(IS_SAFARI || IS_APPLE_WEBKIT)
      ) {
        _dispatchCommand(editor, COMPOSITION_END_COMMAND, event);
      }
    }
    function onKeyDown(event, editor) {
      var inputState = editor._inputState;
      if (IS_IOS) {
        inputState.isShiftKeyDown =
          event.key === "Shift" ||
          (inputState.isShiftKeyDown &&
            event.shiftKey &&
            event.key === "Enter");
      }
      inputState.lastKeyDownTimeStamp = event.timeStamp;
      inputState.lastKeyCode = event.key;
      if (event.key !== "Backspace") {
        clearHandledSelectionCommandInsertText(inputState);
      }
      if (
        editor.isComposing() ||
        (!IS_IOS && (IS_SAFARI || IS_APPLE_WEBKIT) && event.keyCode === 229)
      ) {
        return;
      }
      _dispatchCommand(editor, KEY_DOWN_COMMAND, event);
    }
    function onKeyUp(event, editor) {
      if (!event.shiftKey || event.key === "CapsLock") {
        editor._inputState.isShiftKeyDown = false;
      }
    }

    var ANY_MODIFIERS = {
      altKey: "any",
      ctrlKey: "any",
      metaKey: "any",
      shiftKey: "any",
    };
    var CTRL_KEY = {
      ctrlKey: true,
    };
    var META_KEY = {
      metaKey: true,
    };
    var SHIFT_KEY_ANY = {
      shiftKey: "any",
    };

    var ALT_SHIFT_KEY_ANY = {
      altKey: "any",
      shiftKey: "any",
    };

    function buildKeyDownShortcuts() {
      var dispatch = function dispatch(key, modifiers, command) {
        return {
          key: key,
          modifiers: modifiers,
          onMatch: function onMatch(event, editor) {
            _dispatchCommand(editor, command, event);
          },
        };
      };

      var prevent = function prevent(key, modifiers, command, payload) {
        return {
          key: key,
          modifiers: modifiers,
          onMatch: function onMatch(event, editor) {
            event.preventDefault();
            _dispatchCommand(editor, command, payload);
          },
        };
      };
      var enter = function enter(modifiers, isInsertLineBreak) {
        return {
          key: "Enter",
          modifiers: modifiers,
          onMatch: function onMatch(event, editor) {
            var inputState = editor._inputState;
            inputState.isInsertLineBreak =
              isInsertLineBreak && (!IS_IOS || inputState.isShiftKeyDown);
            _dispatchCommand(editor, KEY_ENTER_COMMAND, event);
            if (event.defaultPrevented) {
              inputState.isInsertLineBreak = false;
            }
          },
        };
      };

      var copyOrCut = function copyOrCut(key, command) {
        return {
          key: key,
          modifiers: CONTROL_OR_META,
          onMatch: function onMatch(event, editor) {
            var prevSelection = editor._editorState._selection;

            if (
              prevSelection !== null &&
              !$isRangeSelection(prevSelection) &&
              !$isEventFromEmbeddedInput(event)
            ) {
              event.preventDefault();
              _dispatchCommand(editor, command, event);
            }
          },
        };
      };
      return [
        dispatch("ArrowRight", SHIFT_KEY_ANY, KEY_ARROW_RIGHT_COMMAND),
        dispatch("ArrowLeft", SHIFT_KEY_ANY, KEY_ARROW_LEFT_COMMAND),
        dispatch("ArrowUp", ALT_SHIFT_KEY_ANY, KEY_ARROW_UP_COMMAND),
        dispatch("ArrowDown", ALT_SHIFT_KEY_ANY, KEY_ARROW_DOWN_COMMAND),

        enter(
          babelHelpers["extends"]({}, ANY_MODIFIERS, {
            shiftKey: true,
          }),
          true,
        ),
        enter(
          babelHelpers["extends"]({}, ANY_MODIFIERS, {
            shiftKey: false,
          }),
          false,
        ),
        dispatch(" ", ANY_MODIFIERS, KEY_SPACE_COMMAND),

        {
          key: "Backspace",
          modifiers: SHIFT_KEY_ANY,
          onMatch: function onMatch(event, editor) {
            if (_dispatchCommand(editor, KEY_BACKSPACE_COMMAND, event)) {
              markHandledSelectionCommandInsertText(editor._inputState);
            }
          },
        },
        dispatch("Escape", ANY_MODIFIERS, KEY_ESCAPE_COMMAND),

        dispatch("Delete", {}, KEY_DELETE_COMMAND),

        prevent("Backspace", CONTROL_OR_ALT, DELETE_WORD_COMMAND, true),
        prevent("Delete", CONTROL_OR_ALT, DELETE_WORD_COMMAND, false),
        prevent("b", CONTROL_OR_META, FORMAT_TEXT_COMMAND, "bold"),
        prevent("u", CONTROL_OR_META, FORMAT_TEXT_COMMAND, "underline"),
        prevent("i", CONTROL_OR_META, FORMAT_TEXT_COMMAND, "italic"),
        dispatch("Tab", SHIFT_KEY_ANY, KEY_TAB_COMMAND),

        prevent("z", CONTROL_OR_META, UNDO_COMMAND, undefined),
        prevent(
          "z",
          babelHelpers["extends"]({}, CONTROL_OR_META, {
            shiftKey: true,
          }),
          REDO_COMMAND,
          undefined,
        ),
      ].concat(
        Array.from(
          IS_APPLE
            ? [
                {
                  key: "o",
                  modifiers: CTRL_KEY,
                  onMatch: function onMatch(event, editor) {
                    event.preventDefault();
                    _dispatchCommand(editor, INSERT_LINE_BREAK_COMMAND, true);
                  },
                },

                dispatch(
                  "ArrowLeft",
                  babelHelpers["extends"](
                    {
                      metaKey: true,
                    },
                    SHIFT_KEY_ANY,
                  ),
                  MOVE_TO_START,
                ),
                dispatch(
                  "ArrowRight",
                  babelHelpers["extends"](
                    {
                      metaKey: true,
                    },
                    SHIFT_KEY_ANY,
                  ),
                  MOVE_TO_END,
                ),

                prevent("h", CTRL_KEY, DELETE_CHARACTER_COMMAND, true),
                prevent("d", CTRL_KEY, DELETE_CHARACTER_COMMAND, false),

                prevent("Backspace", META_KEY, DELETE_LINE_COMMAND, true),
                prevent("Delete", META_KEY, DELETE_LINE_COMMAND, false),
                prevent("k", CTRL_KEY, DELETE_LINE_COMMAND, false),
              ]
            : [
                dispatch("Home", SHIFT_KEY_ANY, MOVE_TO_START),
                dispatch("End", SHIFT_KEY_ANY, MOVE_TO_END),
                prevent("y", CTRL_KEY, REDO_COMMAND, undefined),
              ],
        ),
        [
          {
            key: "a",
            modifiers: CONTROL_OR_META,
            onMatch: function onMatch(event, editor) {
              event.preventDefault();
              if (_dispatchCommand(editor, SELECT_ALL_COMMAND, event)) {
                markHandledSelectionCommandInsertText(editor._inputState);
              }
            },
          },
          copyOrCut("c", COPY_COMMAND),
          copyOrCut("x", CUT_COMMAND),
        ],
      );
    }
    function $handleKeyDown(event) {
      var editor = getActiveEditor();
      if (event.key == null) {
        return true;
      }
      var keyDownShortcuts = editor._keyDownShortcuts;
      if (keyDownShortcuts === null) {
        keyDownShortcuts = compileKeyboardShortcuts(buildKeyDownShortcuts());
        editor._keyDownShortcuts = keyDownShortcuts;
      }
      var shortcut = keyDownShortcuts.match(event);
      if (shortcut) {
        shortcut.onMatch(event, editor);
      }
      if (isModifier(event)) {
        editor.dispatchCommand(KEY_MODIFIER_COMMAND, event);
      }
      return true;
    }
    function getRootElementRemoveHandles(rootElement) {
      var eventHandles = rootElement.__lexicalEventHandles;
      if (eventHandles === undefined) {
        eventHandles = [];

        rootElement.__lexicalEventHandles = eventHandles;
      }
      return eventHandles;
    }

    function $selectMouseDown(editor, domSelection, event, registration) {
      if (registration !== undefined) {
        for (var ed of registration.editors) {
          ed._inputState.isSelectionChangeFromMouseDown = false;
        }
      }
      var domAnchorNode = getDOMSelectionPoints(
        domSelection,
        editor._rootElement,
      ).anchorNode;
      if (isHTMLElement(domAnchorNode) || isDOMTextNode(domAnchorNode)) {
        var newSelection = $internalCreateRangeSelection(
          $getPreviousSelection(),
          domSelection,
          editor,
          event,
        );
        $setSelection(newSelection);
      }
    }

    var activeNestedEditorsMap = new Map();
    function onDocumentSelectionChange(event) {
      var target = event.target;

      if (
        isHTMLElement(target) &&
        (target.nodeName === "INPUT" || target.nodeName === "TEXTAREA")
      ) {
        return;
      }
      var domSelection = getDOMSelectionFromTarget(target);
      if (domSelection === null) {
        return;
      }

      var ownerDocument = getDOMOwnerDocument(target);
      var nextActiveEditor = null;
      var registration =
        ownerDocument !== null
          ? documentRegistrations.get(ownerDocument)
          : undefined;
      if (ownerDocument !== null) {
        if (registration !== undefined) {
          var editorsForDoc = registration.editors;
          var hasShadow = registration.hasShadowEditor;
          if (hasShadow === undefined) {
            hasShadow = false;
            for (var ed of editorsForDoc) {
              if (
                ed._rootElement !== null &&
                isDOMShadowRoot(ed._rootElement.getRootNode())
              ) {
                hasShadow = true;
                break;
              }
            }
            registration.hasShadowEditor = hasShadow;
          }
          if (!hasShadow) {
            var anchorNode = domSelection.anchorNode;
            if (
              anchorNode !== null &&
              !(isHTMLElement(anchorNode) && anchorNode.shadowRoot !== null)
            ) {
              nextActiveEditor = getNearestEditorFromDOMNode(anchorNode);
            }
          } else {
            var deferredLightEditor = null;
            for (var candidate of editorsForDoc) {
              var candidateRoot = candidate._rootElement;
              if (candidateRoot === null) {
                continue;
              }
              var _anchorNode2 = getDOMSelectionPoints(
                domSelection,
                candidateRoot,
              ).anchorNode;
              if (_anchorNode2 === null) {
                continue;
              }
              if (getNearestEditorFromDOMNode(_anchorNode2) !== candidate) {
                continue;
              }
              if (isDOMShadowRoot(candidateRoot.getRootNode())) {
                nextActiveEditor = candidate;
                break;
              }
              if (deferredLightEditor === null) {
                deferredLightEditor = candidate;
              }
            }
            if (nextActiveEditor === null && deferredLightEditor !== null) {
              nextActiveEditor = deferredLightEditor;
            }
          }
        }

        if (nextActiveEditor === null) {
          var activeElement = getActiveElementDeep(ownerDocument);
          nextActiveEditor =
            activeElement !== null
              ? getNearestEditorFromDOMNode(activeElement)
              : null;
        }
      }
      if (nextActiveEditor === null) {
        return;
      }
      if (nextActiveEditor._inputState.isSelectionChangeFromMouseDown) {
        updateEditorSync(nextActiveEditor, function () {
          return $selectMouseDown(
            nextActiveEditor,
            domSelection,
            event,
            registration,
          );
        });
      }

      var editors = getEditorsToPropagate(nextActiveEditor);
      var rootEditor = editors[editors.length - 1];
      var rootEditorKey = rootEditor._key;
      var activeNestedEditor = activeNestedEditorsMap.get(rootEditorKey);
      var prevActiveEditor = activeNestedEditor || rootEditor;
      if (prevActiveEditor !== nextActiveEditor) {
        onSelectionChange(domSelection, prevActiveEditor, false);
      }
      onSelectionChange(domSelection, nextActiveEditor, true);

      if (nextActiveEditor !== rootEditor) {
        activeNestedEditorsMap.set(rootEditorKey, nextActiveEditor);
      } else if (activeNestedEditor) {
        activeNestedEditorsMap["delete"](rootEditorKey);
      }
    }

    function stopLexicalPropagation(event) {
      event._lexicalHandled = true;
    }
    function hasStoppedLexicalPropagation(event) {
      var stopped = event._lexicalHandled === true;
      return stopped;
    }
    function addRootElementEvents(rootElement, editor) {
      var doc = rootElement.ownerDocument;
      rootElementToDocument.set(rootElement, doc);
      var registration = documentRegistrations.get(doc);
      if (registration === undefined) {
        registration = {
          editors: new Set(),
          hasShadowEditor: undefined,
        };
        documentRegistrations.set(doc, registration);
      }
      registration.editors.add(editor);
      registration.hasShadowEditor = undefined;

      rootElement.__lexicalEditor = editor;
      var removeHandles = getRootElementRemoveHandles(rootElement);

      removeHandles.push(documentSelectionChange.register(doc));
      var events = babelHelpers["extends"](
        {
          blur: BLUR_COMMAND,
          click: onClick,
          compositionend: onCompositionEnd,
          compositionstart: onCompositionStart,
          copy: COPY_COMMAND,
          cut: CUT_COMMAND,
          dragend: DRAGEND_COMMAND,
          dragover: DRAGOVER_COMMAND,
          dragstart: DRAGSTART_COMMAND,
          drop: DROP_COMMAND,
          focus: FOCUS_COMMAND,
          input: onInput,
          keydown: onKeyDown,
          paste: PASTE_COMMAND,
          pointerdown: onPointerDown,
        },
        CAN_USE_BEFORE_INPUT && {
          beforeinput: onBeforeInput,
        },
        IS_IOS && {
          keyup: onKeyUp,
          mousedown: onMouseDownIOS,
        },
      );
      var _loop6 = function _loop6() {
        var eventName = _ref112[0];
        var onEvent = _ref112[1];
        var eventHandler = function eventHandler(event) {
          if (hasStoppedLexicalPropagation(event)) {
            return;
          }
          stopLexicalPropagation(event);
          if (eventName === "blur") {
            restoreInputModeIOS(editor, rootElement);
            editor._inputState.isShiftKeyDown = false;
            editor._inputState.isInsertLineBreak = false;
          }

          if (
            editor.isEditable() ||
            eventName === "click" ||
            eventName === "copy"
          ) {
            if (typeof onEvent === "function") {
              onEvent(event, editor);
            } else {
              _dispatchCommand(editor, onEvent, event);
            }
          }
        };
        removeHandles.push(
          registerEventListener(rootElement, eventName, eventHandler),
        );
      };
      for (var _ref112 of Object.entries(events)) {
        _loop6();
      }

      var press;

      var endMouseDrag = function endMouseDrag() {
        editor._inputState.mouseDrag = null;
      };

      var onMouseDragMove = function onMouseDragMove(event) {
        var inputState = editor._inputState;
        var drag = inputState.mouseDrag;

        if (press && press.defaultPrevented && !event.buttons) {
          inputState.isSelectionChangeFromMouseDown = false;
        }
        if (!drag || event.pointerType !== "mouse") {
          return;
        }
        var isRelease = event.type === "pointerup";
        if (
          event.type === "pointercancel" ||
          (!isRelease && event.buttons !== 1)
        ) {
          return endMouseDrag();
        }
        inputState.mouseDrag = isRelease ? null : event;
        updateEditorSync(editor, function () {
          var domSelection = getDOMSelection(getWindow(editor));
          if (drag.type !== "mousedown") {
            var _selection3 =
              isRelease &&
              domSelection &&
              $isRangeSelection($getSelection()) &&
              $internalCreateRangeSelection(
                $getPreviousSelection(),
                domSelection,
                editor,
                new Event("selectionchange"),
              );
            if (_selection3) {
              $setSelection(_selection3);
            }
            return $adjustMouseDrag(
              editor,
              event,
              isRelease && domSelection
                ? getDOMSelectionPoints(domSelection, rootElement).focusNode
                : null,
            );
          }

          var selection = $createRangeSelectionFromDom(domSelection, editor);
          if (
            drag.defaultPrevented ||
            (!drag.shiftKey && selection && !selection.isCollapsed())
          ) {
            endMouseDrag();
          } else if (
            domSelection &&
            inputState.isSelectionChangeFromMouseDown
          ) {
            $selectMouseDown(
              editor,
              domSelection,
              new Event("selectionchange"),
              registration,
            );
            $adjustMouseDrag(
              editor,
              drag,
              getDOMSelectionPoints(domSelection, rootElement).focusNode,
            );
            var pressed = $getSelection();
            if (
              $isRangeSelection(pressed) &&
              pressed.isCollapsed() &&
              !pressed.is($getPreviousSelection())
            ) {
              $updateCollapsedSelectionFormatStyle(editor, pressed);
            }
          }
        });
      };
      removeHandles.push(
        registerEventListeners(
          doc,
          {
            pointercancel: onMouseDragMove,
            pointermove: onMouseDragMove,
            pointerup: onMouseDragMove,
          },
          true,
        ),

        registerEventListener(getWindow(editor), "blur", endMouseDrag),

        editor.registerEditableListener(endMouseDrag),
        registerEventListeners(rootElement, {
          contextmenu: endMouseDrag,
          dragstart: endMouseDrag,

          keydown: function keydown(event) {
            return (
              (event.getModifierState && event.getModifierState(event.key)) ||
              endMouseDrag()
            );
          },
          mousedown: function mousedown(event) {
            var inputState = editor._inputState;
            inputState.mouseDrag =
              event.button === 0 &&
              event.detail === 1 &&
              !event.defaultPrevented &&
              inputState.lastPointerType === "mouse" &&
              editor.isEditable() &&
              !editor.isComposing() &&
              !isDOMCapturingSelection(getComposedEventTarget(event), editor)
                ? event
                : null;
          },
        }),

        registerEventListener(
          rootElement,
          "pointerdown",
          function (event) {
            press = event;
            editor._inputState.lastPointerType = event.pointerType;
          },
          true,
        ),
      );
      if (IS_IOS) {
        removeHandles.push(
          registerTapListenerIOS(rootElement, function (event) {
            return onTouchEndIOS(event, editor, rootElement);
          }),
        );
      }
    }
    var rootElementNotRegisteredWarning = warnOnlyOnce(
      "Root element not registered",
    );
    function removeRootElementEvents(rootElement) {
      var doc = rootElementToDocument.get(rootElement);
      if (doc === undefined) {
        rootElementNotRegisteredWarning();
        return;
      }
      var registration = documentRegistrations.get(doc);
      if (registration === undefined) {
        rootElementNotRegisteredWarning();
        return;
      }

      rootElementToDocument["delete"](rootElement);
      var editor = getEditorPropertyFromDOMNode(rootElement);
      if (isLexicalEditor(editor)) {
        cleanActiveNestedEditorsMap(editor);
        registration.editors["delete"](editor);
        registration.hasShadowEditor = undefined;

        rootElement.__lexicalEditor = null;
      } else if (editor) {
        {
          formatDevErrorMessage(
            "Attempted to remove event handlers from a node that does not belong to this build of Lexical",
          );
        }
      }
      var removeHandles = getRootElementRemoveHandles(rootElement);
      for (var i = 0; i < removeHandles.length; i++) {
        removeHandles[i]();
      }

      rootElement.__lexicalEventHandles = [];
    }
    function cleanActiveNestedEditorsMap(editor) {
      if (editor._parentEditor !== null) {
        var editors = getEditorsToPropagate(editor);
        var rootEditor = editors[editors.length - 1];
        var rootEditorKey = rootEditor._key;
        if (activeNestedEditorsMap.get(rootEditorKey) === editor) {
          activeNestedEditorsMap["delete"](rootEditorKey);
        }
      } else {
        activeNestedEditorsMap["delete"](editor._key);
      }
    }

    function markSelectionChangeFromDOMUpdate(
      editor,
      anchorNode,
      anchorOffset,
      focusNode,
      focusOffset,
    ) {
      var inputState = editor._inputState;
      inputState.isSelectionChangeFromDOMUpdate = true;
      inputState.selectionChangeFromDOMUpdatePoints =
        anchorNode !== undefined &&
        anchorOffset !== undefined &&
        focusNode !== undefined &&
        focusOffset !== undefined
          ? {
              anchorNode: anchorNode,
              anchorOffset: anchorOffset,
              focusNode: focusNode,
              focusOffset: focusOffset,
            }
          : null;
    }

    function markCollapsedSelectionFormat(
      editor,
      format,
      style,
      offset,
      key,
      timeStamp,
    ) {
      editor._inputState.collapsedSelectionFormat = {
        format: format,
        key: key,
        offset: offset,
        style: style,
        timeStamp: timeStamp,
      };
    }
    var _Point = (function () {
      function Point(key, offset, type) {
        {
          Object.defineProperty(this, "_selection", {
            enumerable: false,
            writable: true,
          });
        }
        this._selection = null;
        this.key = key;
        this.offset = offset;
        this.type = type;
      }
      var _proto17 = Point.prototype;
      _proto17.is = function is(point) {
        return (
          this.key === point.key &&
          this.offset === point.offset &&
          this.type === point.type
        );
      };
      _proto17.isBefore = function isBefore(b) {
        if (this.key === b.key) {
          return this.offset < b.offset;
        }
        var aCaret = $normalizeCaret($caretFromPoint(this, "next"));
        var bCaret = $normalizeCaret($caretFromPoint(b, "next"));
        return $comparePointCaretNext(aCaret, bCaret) < 0;
      };
      _proto17.getNode = function getNode() {
        var key = this.key;
        var node = $getNodeByKey(key);
        if (node === null) {
          {
            formatDevErrorMessage("Point.getNode: node not found");
          }
        }
        return node;
      };
      _proto17.set = function set(key, offset, type, onlyIfChanged) {
        var selection = this._selection;
        var oldKey = this.key;
        if (
          onlyIfChanged &&
          this.key === key &&
          this.offset === offset &&
          this.type === type
        ) {
          return;
        }
        this.key = key;
        this.offset = offset;
        this.type = type;
        {
          var node = $getNodeByKey(key);
          if (!(type === "text" ? $isTextNode(node) : $isElementNode(node))) {
            formatDevErrorMessage(
              "PointType.set: node with key " +
                key +
                " is " +
                (node ? node.__type : "[not found]") +
                " and can not be used for a " +
                type +
                " point",
            );
          }
        }
        if (!isCurrentlyReadOnlyMode()) {
          if ($getCompositionKey() === oldKey) {
            $setCompositionKey(key);
          }
          if (selection !== null) {
            selection.setCachedNodes(null);
            if ($isRangeSelection(selection)) {
              selection._cachedIsBackward = null;
            }
            selection.dirty = true;
          }
        }
      };
      return Point;
    })();

    function $createPoint(key, offset, type) {
      return new _Point(key, offset, type);
    }
    function selectPointOnNode(point, node) {
      var key = node.__key;
      var offset = point.offset;
      var type = "element";
      if ($isTextNode(node)) {
        type = "text";
        var textContentLength = node.getTextContentSize();
        if (offset > textContentLength) {
          offset = textContentLength;
        }
      } else if (!$isElementNode(node)) {
        var nextSibling = node.getNextSibling();
        if ($isTextNode(nextSibling)) {
          key = nextSibling.__key;
          offset = 0;
          type = "text";
        } else {
          var parentNode = node.getParent();
          if (parentNode) {
            key = parentNode.__key;
            offset = node.getIndexWithinParent() + 1;
          }
        }
      }
      point.set(key, offset, type);
    }
    function $moveSelectionPointToEnd(point, node) {
      if ($isElementNode(node)) {
        var lastNode = node.getLastDescendant();
        if ($isElementNode(lastNode) || $isTextNode(lastNode)) {
          selectPointOnNode(point, lastNode);
        } else {
          selectPointOnNode(point, node);
        }
      } else {
        selectPointOnNode(point, node);
      }
    }
    function $transferStartingElementPointToTextPoint(
      start,
      end,
      format,
      style,
    ) {
      var element = start.getNode();
      var placementNode = element.getChildAtIndex(start.offset);
      var textNode = $createTextNode();
      textNode.setFormat(format);
      textNode.setStyle(style);
      if ($isParagraphNode(placementNode)) {
        placementNode.splice(0, 0, [textNode]);
      } else if (placementNode !== null) {
        var target = $isRootOrShadowRoot(element)
          ? $createParagraphNode().append(textNode)
          : textNode;
        placementNode.insertBefore(target);
      } else if ($isRootOrShadowRoot(element)) {
        var lastChild = element.getLastChild();
        if (
          $isElementNode(lastChild) &&
          !lastChild.isInline() &&
          lastChild.isEmpty()
        ) {
          lastChild.append(textNode);
        } else {
          element.append($createParagraphNode().append(textNode));
        }
      } else {
        element.append(textNode);
      }

      if (start.is(end)) {
        end.set(textNode.__key, 0, "text");
      }
      start.set(textNode.__key, 0, "text");
    }

    function $prepareCompositionTarget(selection) {
      $insertText(selection, "", true);
    }
    function $insertText(selection, text, preparingComposition) {
      var format = selection.format;
      var style = selection.style;
      if (!selection.isCollapsed()) {
        var firstPoint = selection.focus.isBefore(selection.anchor)
          ? selection.focus
          : selection.anchor;
        var firstNode = firstPoint.getNode();
        if ($isTextNode(firstNode)) {
          format = firstNode.getFormat();
          style = firstNode.getStyle();
        }
        selection.removeText();
        selection.format = format;
        selection.style = style;
        if (text === "" && !preparingComposition) {
          return;
        }
        if ($getCompositionKey() === null) {
          if (selection.anchor.type === "element") {
            $transferStartingElementPointToTextPoint(
              selection.anchor,
              selection.focus,
              format,
              style,
            );
          }
          $insertTextAtPoint(selection, text, format, style);
          return;
        }
      }
      if (selection.anchor.type === "element") {
        $transferStartingElementPointToTextPoint(
          selection.anchor,
          selection.focus,
          format,
          style,
        );
      }
      var anchorNode = selection.anchor.getNode();
      if (!$isTextNode(anchorNode)) {
        formatDevErrorMessage("insertText: anchor is not a text node");
      }
      var offset = selection.anchor.offset;
      var anchorParent = anchorNode.getParentOrThrow();
      var anchorSize = anchorNode.getTextContentSize();
      var needsRedirect =
        $isTokenOrSegmented(anchorNode) ||
        (offset === 0 &&
          (!anchorNode.canInsertTextBefore() ||
            (!anchorParent.canInsertTextBefore() && !anchorNode.__prev))) ||
        (offset === anchorSize &&
          (!anchorNode.canInsertTextAfter() ||
            (!anchorParent.canInsertTextAfter() && !anchorNode.__next)));
      if (needsRedirect) {
        if (anchorNode.isSegmented() && offset !== 0 && offset !== anchorSize) {
          if ($getCompositionKey() !== null) {
            anchorNode.setMode("normal").setFormat(format).setStyle(style);
            getActiveEditor()._inputState.composedSegmentedKey =
              anchorNode.getKey();
          } else {
            var replacement = $createTextNode(anchorNode.getTextContent());
            replacement.setFormat(format);
            replacement.setStyle(style);
            replacement.setDetail(anchorNode.getDetail());

            $carryNodeState(anchorNode, replacement);
            var isCurrentSelection = $getSelection() === selection;
            anchorNode.replace(replacement);

            selection.setTextNodeRange(
              replacement,
              offset,
              replacement,
              offset,
            );
            if (isCurrentSelection && $getSelection() !== selection) {
              $setSelection(selection);
            }
          }
          if (text !== "" || preparingComposition) {
            $insertText(selection, text, preparingComposition);
          }
          return;
        }
        if (text === "" && !preparingComposition) {
          return;
        }
        if (offset === 0 || offset === anchorSize) {
          var before = offset === 0;
          var direction = before ? "previous" : "next";
          var sibling = $getSiblingCaret(
            anchorNode,
            direction,
          ).getNodeAtCaret();
          var target;
          if (
            $isTextNode(sibling) &&
            (before
              ? sibling.canInsertTextAfter()
              : sibling.canInsertTextBefore()) &&
            !$isTokenOrSegmented(sibling)
          ) {
            target = sibling;
          } else {
            target = $createTextNode().setFormat(format).setStyle(style);
            var canInsert = before
              ? anchorParent.canInsertTextBefore()
              : anchorParent.canInsertTextAfter();
            $getSiblingCaret(
              canInsert ? anchorNode : anchorParent,
              direction,
            ).insert(target);
          }
          var targetOffset = before ? undefined : 0;
          target.select(targetOffset, targetOffset);
          $insertText(selection, text, preparingComposition);
          return;
        }
        var newNode = $createTextNode(text);
        newNode.setFormat(format);
        newNode.setStyle(style);
        $recordDeleted(anchorNode);
        $recordTextInserted(newNode);
        anchorNode.replace(newNode);
        newNode.select();
        return;
      }
      if (text === "" && !preparingComposition) {
        return;
      }

      if (
        anchorNode.getFormat() !== format ||
        anchorNode.getStyle() !== style
      ) {
        if (anchorNode.getTextContent() === "") {
          anchorNode.setFormat(format);
          anchorNode.setStyle(style);
        } else {
          $insertTextAtPoint(selection, text, format, style);
          return;
        }
      }
      anchorNode.spliceText(offset, 0, text, true);
      if (anchorNode.isComposing() && selection.anchor.type === "text") {
        selection.anchor.set(
          selection.anchor.key,
          selection.anchor.offset - text.length,
          selection.anchor.type,
        );
      }
    }
    function $insertTextAtPoint(selection, text, format, style) {
      var anchorNode = selection.anchor.getNode();
      if (!$isTextNode(anchorNode)) {
        formatDevErrorMessage("insertText: anchor is not a text node");
      }
      var offset = selection.anchor.offset;
      var textNode = $createTextNode(text).setFormat(format).setStyle(style);
      $recordTextInserted(textNode);
      var parent = anchorNode.getParentOrThrow();
      var before = offset === 0;
      var atBoundary = before || offset === anchorNode.getTextContentSize();
      if (
        atBoundary &&
        parent.isInline() &&
        !(before ? anchorNode.__prev : anchorNode.__next) &&
        !(before ? parent.canInsertTextBefore() : parent.canInsertTextAfter())
      ) {
        $getSiblingCaret(parent, before ? "previous" : "next").insert(textNode);
      } else {
        var origin = atBoundary ? anchorNode : anchorNode.splitText(offset)[0];
        if (before) {
          origin.insertBefore(textNode, false);
        } else {
          origin.insertAfter(textNode, false);
        }
      }
      if (anchorNode.getTextContent() === "" && anchorNode.isAttached()) {
        anchorNode.remove();
      }
      textNode.selectEnd();
      if (textNode.isComposing() && selection.anchor.type === "text") {
        selection.anchor.set(
          selection.anchor.key,
          selection.anchor.offset - text.length,
          selection.anchor.type,
        );
      }
    }
    var _NodeSelection = (function () {
      function NodeSelection(objects) {
        this._cachedNodes = null;
        this._nodes = objects;
        this.dirty = false;
      }
      var _proto18 = NodeSelection.prototype;
      _proto18.getCachedNodes = function getCachedNodes() {
        return this._cachedNodes;
      };
      _proto18.setCachedNodes = function setCachedNodes(nodes) {
        this._cachedNodes = nodes;
      };
      _proto18.is = function is(selection) {
        if (!$isNodeSelection(selection)) {
          return false;
        }
        var a = this._nodes;
        var b = selection._nodes;
        return (
          a.size === b.size &&
          Array.from(a).every(function (key) {
            return b.has(key);
          })
        );
      };
      _proto18.isCollapsed = function isCollapsed() {
        return false;
      };
      _proto18.isBackward = function isBackward() {
        return false;
      };
      _proto18.getStartEndPoints = function getStartEndPoints() {
        return null;
      };
      _proto18.add = function add(key) {
        this.dirty = true;
        this._nodes.add(key);
        this._cachedNodes = null;
      };
      _proto18["delete"] = function _delete(key) {
        this.dirty = true;
        this._nodes["delete"](key);
        this._cachedNodes = null;
      };
      _proto18.clear = function clear() {
        this.dirty = true;
        this._nodes.clear();
        this._cachedNodes = null;
      };
      _proto18.has = function has(key) {
        return this._nodes.has(key);
      };
      _proto18.clone = function clone() {
        return new NodeSelection(new Set(this._nodes));
      };
      _proto18.extract = function extract() {
        return this.getNodes();
      };
      _proto18.insertRawText = function insertRawText(text) {};
      _proto18.insertText = function insertText() {};
      _proto18.insertNodes = function insertNodes(nodes) {
        var selectedNodes = this.getNodes().filter(function (node) {
          return $getSlotHostKey(node) === null;
        });
        var selectedNodesLength = selectedNodes.length;
        if (selectedNodesLength === 0) {
          return;
        }
        var lastSelectedNode = selectedNodes[selectedNodesLength - 1];
        var selectionAtEnd;

        if ($isTextNode(lastSelectedNode)) {
          selectionAtEnd = lastSelectedNode.select();
        } else {
          var index = lastSelectedNode.getIndexWithinParent() + 1;
          selectionAtEnd = lastSelectedNode
            .getParentOrThrow()
            .select(index, index);
        }
        selectionAtEnd.insertNodes(nodes);

        for (var i = 0; i < selectedNodesLength; i++) {
          selectedNodes[i].remove();
        }
      };
      _proto18.getNodes = function getNodes() {
        var cachedNodes = this._cachedNodes;
        if (cachedNodes !== null) {
          return cachedNodes;
        }
        var objects = this._nodes;
        var nodes = [];
        for (var object of objects) {
          var node = $getNodeByKey(object);
          if (node !== null) {
            nodes.push(node);
          }
        }
        if (!isCurrentlyReadOnlyMode()) {
          this._cachedNodes = nodes;
        }
        return nodes;
      };
      _proto18.getTextContent = function getTextContent() {
        var nodes = this.getNodes();
        var textContent = "";
        for (var i = 0; i < nodes.length; i++) {
          textContent += nodes[i].getTextContent();
        }
        return textContent;
      };
      _proto18.deleteNodes = function deleteNodes() {
        var nodes = this.getNodes().filter(function (node) {
          return $getSlotHostKey(node) === null;
        });
        if (($getSelection() || $getPreviousSelection()) === this && nodes[0]) {
          var firstCaret = $getSiblingCaret(nodes[0], "next");
          $setSelectionFromCaretRange($getCaretRange(firstCaret, firstCaret));
        }
        for (var node of nodes) {
          node.remove();
        }
        $ensureRootHasParagraph();
      };
      return NodeSelection;
    })();

    function $ensureRootHasParagraph() {
      var root = $getRoot();

      if (
        root.getChildrenSize() === 0 &&
        $getSelectionSlotFrame($getSelection()) === null
      ) {
        var paragraph = $createParagraphNode();
        root.append(paragraph);
        paragraph.select();
      }
    }

    function $getNodeBeforePoint(point) {
      var node = point.getNode();
      if (point.offset > 0) {
        return point.type === "element" && $isElementNode(node)
          ? node.getChildAtIndex(point.offset - 1)
          : null;
      }
      for (
        var child = node;
        child !== null &&
        !INTERNAL_$isBlock(child) &&
        !$isRootOrShadowRoot(child);
        child = child.getParent()
      ) {
        var previousSibling = child.getPreviousSibling();
        if (previousSibling !== null) {
          return previousSibling;
        }
      }
      return null;
    }

    function $isPointAfterEmptyLine(point) {
      var nodeBefore = $getNodeBeforePoint(point);
      return (
        $isLineBreakNode(nodeBefore) &&
        $isLineBreakNode(nodeBefore.getPreviousSibling())
      );
    }

    function $isRangeSelection(x) {
      return x instanceof _RangeSelection;
    }
    var _RangeSelection = (function () {
      function RangeSelection(anchor, focus, format, style) {
        this.anchor = anchor;
        this.focus = focus;
        anchor._selection = this;
        focus._selection = this;
        this._cachedNodes = null;
        this._cachedIsBackward = null;
        this.format = format;
        this.style = style;
        this.dirty = false;
      }
      var _proto19 = RangeSelection.prototype;
      _proto19.getCachedNodes = function getCachedNodes() {
        return this._cachedNodes;
      };
      _proto19.setCachedNodes = function setCachedNodes(nodes) {
        this._cachedNodes = nodes;
      };
      _proto19.is = function is(selection) {
        if (!$isRangeSelection(selection)) {
          return false;
        }
        return (
          this.anchor.is(selection.anchor) &&
          this.focus.is(selection.focus) &&
          this.format === selection.format &&
          this.style === selection.style
        );
      };
      _proto19.isCollapsed = function isCollapsed() {
        return this.anchor.is(this.focus);
      };
      _proto19.getNodes = function getNodes() {
        var cachedNodes = this._cachedNodes;
        if (cachedNodes !== null) {
          return cachedNodes;
        }
        var range = $getCaretRangeInDirection(
          $caretRangeFromSelection(this),
          "next",
        );
        var nodes = $getNodesFromCaretRangeCompat(range);
        {
          if (this.isCollapsed() && nodes.length > 1) {
            {
              formatDevErrorMessage(
                "RangeSelection.getNodes() returned " +
                  String(nodes.length) +
                  " > 1 nodes in a collapsed selection",
              );
            }
          }
        }
        if (!isCurrentlyReadOnlyMode()) {
          this._cachedNodes = nodes;
        }
        return nodes;
      };
      _proto19.setTextNodeRange = function setTextNodeRange(
        anchorNode,
        anchorOffset,
        focusNode,
        focusOffset,
      ) {
        this.anchor.set(anchorNode.__key, anchorOffset, "text");
        this.focus.set(focusNode.__key, focusOffset, "text");
        return this;
      };
      _proto19.getTextContent = function getTextContent() {
        if (this.isCollapsed()) {
          return "";
        }
        var nodes = this.getNodes();
        var slices = $caretRangeFromSelection(this).getTextSlices();
        var textContent = "";
        var prevWasElement = true;
        for (var i = 0; i < nodes.length; i++) {
          var node = nodes[i];
          if ($isElementNode(node) && !node.isInline()) {
            if (!prevWasElement) {
              textContent += "\n";
            }

            var slotText = "";
            for (var slotName of $getSlotNames(node)) {
              var slot = $getSlot(node, slotName);
              if (slot !== null) {
                slotText += slot.getTextContent();
              }
            }
            if (slotText !== "") {
              textContent += slotText;
              prevWasElement = false;
            } else if (node.isEmpty()) {
              prevWasElement = false;
            } else {
              prevWasElement = true;
            }
          } else {
            prevWasElement = false;
            if ($isTextNode(node)) {
              var slice = $getTextPointCaretSliceForNode(slices, node);
              textContent += slice
                ? slice.getTextContent()
                : node.getTextContent();
            } else if ($isDecoratorNode(node) || $isLineBreakNode(node)) {
              textContent += node.getTextContent();
            }
          }
        }
        return textContent;
      };
      _proto19.applyDOMRange = function applyDOMRange(range) {
        var editor = getActiveEditor();
        var currentEditorState = editor.getEditorState();
        var lastSelection = currentEditorState._selection;
        var resolvedSelectionPoints = $internalResolveSelectionPoints(
          range.startContainer,
          range.startOffset,
          range.endContainer,
          range.endOffset,
          editor,
          lastSelection,
        );
        if (resolvedSelectionPoints === null) {
          return;
        }
        var anchorPoint = resolvedSelectionPoints[0],
          focusPoint = resolvedSelectionPoints[1],
          dirty = resolvedSelectionPoints[2];
        this.anchor.set(
          anchorPoint.key,
          anchorPoint.offset,
          anchorPoint.type,
          true,
        );
        this.focus.set(
          focusPoint.key,
          focusPoint.offset,
          focusPoint.type,
          true,
        );
        if (dirty) {
          this.dirty = true;
        }

        $normalizeSelection(this);
      };
      _proto19.clone = function clone() {
        var anchor = this.anchor;
        var focus = this.focus;
        var selection = new RangeSelection(
          $createPoint(anchor.key, anchor.offset, anchor.type),
          $createPoint(focus.key, focus.offset, focus.type),
          this.format,
          this.style,
        );
        return selection;
      };
      _proto19.toggleFormat = function toggleFormat(format) {
        this.format = toggleTextFormatType(this.format, format, null);
        this.dirty = true;
      };
      _proto19.setFormat = function setFormat(format) {
        this.format = format;
        this.dirty = true;
      };
      _proto19.setStyle = function setStyle(style) {
        this.style = style;
        this.dirty = true;
      };
      _proto19.hasFormat = function hasFormat(type) {
        var formatFlag = TEXT_TYPE_TO_FORMAT[type];
        return (this.format & formatFlag) !== 0;
      };
      _proto19.insertRawText = function insertRawText(text) {
        this.insertNodes($generateNodesFromRawText(text));
      };
      _proto19.insertText = function insertText(text) {
        $insertText(this, text, false);
      };
      _proto19.removeText = function removeText() {
        var isCurrentSelection = $getSelection() === this;
        var previousAnchorKey = this.anchor.key;
        var newRange = $removeTextFromCaretRange(
          $caretRangeFromSelection(this),
        );
        $updateRangeSelectionFromCaretRange(this, newRange);

        if (this.isCollapsed()) {
          $internalRefreshSelectionFormatAndStyle(this, previousAnchorKey);
        }
        if (isCurrentSelection && $getSelection() !== this) {
          $setSelection(this);
        }
      };
      _proto19.formatText = function formatText(formatType, alignWithFormat) {
        if (alignWithFormat === void 0) {
          alignWithFormat = null;
        }
        $formatText(this, formatType, alignWithFormat);
      };
      _proto19.insertNodes = function insertNodes(nodes) {
        if (nodes.length === 0) {
          return;
        }
        if (!this.isCollapsed()) {
          this.removeText();
        }

        var anchorNode = this.anchor.getNode();
        if (
          this.anchor.type === "element" &&
          $isElementNode(anchorNode) &&
          anchorNode.isShadowRoot() &&
          $getSlotHostKey(anchorNode) !== null
        ) {
          var _anchorNode$getFirstC;

          var firstChild =
            (_anchorNode$getFirstC = anchorNode.getFirstChild()) != null
              ? _anchorNode$getFirstC
              : anchorNode.append($createParagraphNode()).getFirstChild();

          if (firstChild !== null && !$isElementNode(firstChild)) {
            var seed = $createParagraphNode();
            firstChild.insertBefore(seed);
            firstChild = seed;
          }
          if (firstChild !== null) {
            firstChild.selectStart();
            var redirected = $getSelection();
            if (!$isRangeSelection(redirected)) {
              formatDevErrorMessage(
                "Expected RangeSelection after redirecting into slot subtree",
              );
            }
            return redirected.insertNodes(nodes);
          }
        }

        if (this.anchor.type === "element" && $isBlockContainer(anchorNode)) {
          var _blocksParent = $wrapInlineNodes(nodes);
          var _nodeToSelect = _blocksParent.getLastDescendant();
          anchorNode.splice(this.anchor.offset, 0, _blocksParent.getChildren());
          if (_nodeToSelect !== null) {
            _nodeToSelect.selectEnd();
          }
          return;
        }
        var firstPoint = this.isBackward() ? this.focus : this.anchor;
        var firstNode = firstPoint.getNode();
        var firstBlock = $findMatchingParent(firstNode, INTERNAL_$isBlock);
        var last = nodes[nodes.length - 1];

        if ($isElementNode(firstBlock) && "__language" in firstBlock) {
          if ("__language" in nodes[0]) {
            this.insertText(nodes[0].getTextContent());
          } else {
            var _$removeTextAndSplitB = $removeTextAndSplitBlock(this),
              index = _$removeTextAndSplitB[1];
            firstBlock.splice(index, 0, nodes);
            last.selectEnd();
          }
          return;
        }

        var notInline = function notInline(node) {
          return (
            ($isElementNode(node) || $isDecoratorNode(node)) && !node.isInline()
          );
        };
        if (!nodes.some(notInline)) {
          if (!$isElementNode(firstBlock)) {
            formatDevErrorMessage(
              "Expected node " +
                firstNode.constructor.name +
                " of type " +
                firstNode.getType() +
                " to have a block ElementNode ancestor",
            );
          }

          var _$removeTextAndSplitB2 = $removeTextAndSplitBlock(this, true),
            container = _$removeTextAndSplitB2[0],
            _index = _$removeTextAndSplitB2[1];
          var insertionParent = $isElementNode(container)
            ? container
            : firstBlock;
          insertionParent.splice(_index, 0, nodes);
          last.selectEnd();
          return;
        }

        if (firstBlock === null) {
          var _blocksParent2 = $wrapInlineNodes(nodes);
          var _nodeToSelect2 = _blocksParent2.getLastDescendant();

          var caret = $caretFromPoint(this.anchor, "next");
          for (var block of _blocksParent2.getChildren()) {
            caret = $insertNodeToNearestRootAtCaret(block, caret);
          }
          if (_nodeToSelect2 !== null) {
            _nodeToSelect2.selectEnd();
          }
          return;
        }

        if (
          $isElementNode(firstBlock) &&
          ($getSlotHostKey(firstBlock) !== null ||
            (!firstBlock.isParentRequired() &&
              !$isBlockContainer(firstBlock.getParentOrThrow())))
        ) {
          var _$removeTextAndSplitB3 = $removeTextAndSplitBlock(this),
            _index2 = _$removeTextAndSplitB3[1];
          var inlineNodes = $extractInlineFromBlocks(nodes);
          firstBlock.splice(_index2, 0, inlineNodes);
          var lastInserted = inlineNodes[inlineNodes.length - 1];
          if (lastInserted !== undefined) {
            lastInserted.selectEnd();
          } else {
            firstBlock.select(_index2, _index2);
          }
          return;
        }

        var blocksParent = $wrapInlineNodes(nodes);
        var nodeToSelect = blocksParent.getLastDescendant();
        var blocks = blocksParent.getChildren();

        var isAfterEmptyLine = $isPointAfterEmptyLine(firstPoint);
        var isMergeable = function isMergeable(node) {
          return (
            !isAfterEmptyLine &&
            $isElementNode(node) &&
            INTERNAL_$isBlock(node) &&
            !node.isEmpty() &&
            $isElementNode(firstBlock) &&
            (!firstBlock.isEmpty() || firstBlock.canMergeWhenEmpty())
          );
        };
        var shouldInsert = !$isElementNode(firstBlock) || !firstBlock.isEmpty();
        var insertedParagraph = shouldInsert ? this.insertParagraph() : null;
        if (insertedParagraph && !firstBlock.isAttached()) {
          firstNode = this.anchor.getNode();
          firstBlock = $findMatchingParent(firstNode, INTERNAL_$isBlock);
        }
        var lastToInsert = blocks[blocks.length - 1];
        var firstToInsert = blocks[0];
        if (isMergeable(firstToInsert)) {
          if (!$isElementNode(firstBlock)) {
            formatDevErrorMessage(
              "Expected node " +
                firstNode.constructor.name +
                " of type " +
                firstNode.getType() +
                " to have a block ElementNode ancestor",
            );
          }
          $appendAll(firstBlock, firstToInsert.getChildren());
          firstToInsert = blocks[1];
        }
        if (firstToInsert) {
          if (!(firstBlock !== null)) {
            formatDevErrorMessage(
              "Expected node " +
                firstNode.constructor.name +
                " of type " +
                firstNode.getType() +
                " to have a block ancestor",
            );
          }
          insertRangeAfter(firstBlock, firstToInsert);
        }
        var lastInsertedBlock = $findMatchingParent(
          nodeToSelect,
          INTERNAL_$isBlock,
        );

        var insertSelection = nodeToSelect.selectEnd();
        if (insertedParagraph) {
          if (
            $isElementNode(lastInsertedBlock) &&
            (insertedParagraph.canMergeWhenEmpty() ||
              INTERNAL_$isBlock(lastToInsert))
          ) {
            $appendAll(lastInsertedBlock, insertedParagraph.getChildren());
            insertedParagraph.remove();
          } else if (insertedParagraph.isEmpty()) {
            insertedParagraph.remove();
          }
        }
        if ($isElementNode(firstBlock) && firstBlock.isEmpty()) {
          firstBlock.remove();
        }

        var lastChild = $isElementNode(firstBlock)
          ? firstBlock.getLastChild()
          : null;
        if ($isLineBreakNode(lastChild) && lastInsertedBlock !== firstBlock) {
          lastChild.remove();
        }

        var normalizedCaret = $normalizeCaret(
          $caretFromPoint(insertSelection.anchor, "next"),
        );
        $setPointFromCaret(insertSelection.anchor, normalizedCaret);
        $setPointFromCaret(insertSelection.focus, normalizedCaret);
      };
      _proto19.insertParagraph = function insertParagraph() {
        if (!this.isCollapsed()) {
          this.removeText();
        }
        var anchorNode = this.anchor.getNode();
        if (this.anchor.type === "element" && $isBlockContainer(anchorNode)) {
          var paragraph = $createParagraphNode();
          anchorNode.splice(this.anchor.offset, 0, [paragraph]);
          paragraph.select();
          return paragraph;
        }
        var _$removeTextAndSplitB4 = $removeTextAndSplitBlock(this),
          index = _$removeTextAndSplitB4[1];
        var block = $findMatchingParent(
          this.anchor.getNode(),
          INTERNAL_$isBlock,
        );
        if (block !== null && $getSlotHostKey(block) !== null) {
          return null;
        }
        if (!$isElementNode(block)) {
          formatDevErrorMessage("Expected ancestor to be a block ElementNode");
        }
        var firstToAppend = block.getChildAtIndex(index);
        var nodesToInsert = firstToAppend
          ? [firstToAppend].concat(Array.from(firstToAppend.getNextSiblings()))
          : [];
        var newBlock = block.insertNewAfter(this, false);
        if (newBlock) {
          $appendAll(newBlock, nodesToInsert);
          newBlock.selectStart();
          return newBlock;
        }

        return null;
      };
      _proto19.insertLineBreak = function insertLineBreak(selectStart) {
        var lineBreak = $createLineBreakNode();
        this.insertNodes([lineBreak]);

        if (selectStart) {
          var parent = lineBreak.getParentOrThrow();
          var index = lineBreak.getIndexWithinParent();
          parent.select(index, index);
        }
      };
      _proto19.extract = function extract() {
        var nodes = this.getNodes();
        if (this.isCollapsed()) {
          return [].concat(Array.from(nodes));
        }
        var backward = this.isBackward();
        var slices = $caretRangeFromSelection(this).getTextSlices();
        var extracted = [];
        for (var node of nodes) {
          var slice = $getTextPointCaretSliceForNode(slices, node);
          var replacement = slice
            ? $splitTextPointCaretSlice(slice, this)
            : node;
          if (replacement !== null) {
            extracted.push(replacement);
          }
        }

        if (
          nodes.length === 1 &&
          extracted.length === 1 &&
          $isTextNode(extracted[0])
        ) {
          var _node12 = extracted[0];
          var _ref113 = backward
              ? [this.focus, this.anchor]
              : [this.anchor, this.focus],
            start = _ref113[0],
            end = _ref113[1];
          start.set(_node12.getKey(), 0, "text");
          end.set(_node12.getKey(), _node12.getTextContentSize(), "text");
        }
        return extracted;
      };
      _proto19.modify = function modify(alter, isBackward, granularity) {
        if (
          $modifySelectionAroundDecoratorsAndBlocks(
            this,
            alter,
            isBackward,
            granularity,
          )
        ) {
          return;
        }
        var collapse = alter === "move";
        var editor = getActiveEditor();
        var domSelection = getDOMSelection(getWindow(editor));
        if (!domSelection) {
          return;
        }
        var blockCursorElement = editor._blockCursorElement;
        var rootElement = editor._rootElement;
        var focusNode = this.focus.getNode();

        if (
          rootElement !== null &&
          blockCursorElement !== null &&
          $isElementNode(focusNode) &&
          !focusNode.isInline() &&
          !focusNode.canBeEmpty()
        ) {
          removeDOMBlockCursorElement(blockCursorElement, editor, rootElement);
        }
        var focusKeyedDOM = getElementByKeyOrThrow(editor, this.focus.key);
        var nextFocusDOM = focusKeyedDOM;
        if (this.focus.type === "text") {
          nextFocusDOM = $isTextNode(focusNode)
            ? $getDOMTextNode(focusNode, focusKeyedDOM, editor)
            : null;
        }
        if (this.dirty) {
          var anchorKeyedDOM = getElementByKeyOrThrow(editor, this.anchor.key);
          var nextAnchorDOM = anchorKeyedDOM;
          if (this.anchor.type === "text") {
            var node = this.anchor.getNode();
            nextAnchorDOM = $isTextNode(node)
              ? $getDOMTextNode(node, anchorKeyedDOM, editor)
              : null;
          }
          if (nextAnchorDOM && nextFocusDOM) {
            setDOMSelectionBaseAndExtent(
              domSelection,
              nextAnchorDOM,
              this.anchor.offset,
              nextFocusDOM,
              this.focus.offset,
            );
          }
        }

        if (
          granularity === "character" &&
          $isTextNode(focusNode) &&
          focusNode.isUnmergeable()
        ) {
          var atBoundary = isBackward
            ? this.focus.offset === 0
            : this.focus.offset === focusNode.getTextContentSize();
          if (atBoundary) {
            var sibling = $getSiblingCaret(
              focusNode,
              isBackward ? "previous" : "next",
            ).getNodeAtCaret();
            if ($isTextNode(sibling)) {
              if (collapse) {
                var sibKeyedDOM = editor.getElementByKey(sibling.getKey());
                var sibDOM = sibKeyedDOM
                  ? $getDOMTextNode(sibling, sibKeyedDOM, editor)
                  : null;
                if (sibDOM) {
                  var sibOffset = isBackward ? sibDOM.length : 0;
                  setDOMSelectionBaseAndExtent(
                    domSelection,
                    sibDOM,
                    sibOffset,
                    sibDOM,
                    sibOffset,
                  );
                }
              } else {
                var sibLen = sibling.getTextContentSize();
                if (isBackward) {
                  this.focus.set(sibling.__key, sibLen - 1, "text");
                } else {
                  this.focus.set(sibling.__key, 1, "text");
                }
                this.dirty = true;
                return;
              }
            }
          }
        }

        moveNativeSelection(
          domSelection,
          alter,
          isBackward ? "backward" : "forward",
          granularity,
          rootElement,
        );

        if (domSelection.rangeCount > 0) {
          var composedRange = getComposedStaticRange(
            domSelection,
            editor._rootElement,
          );
          var range = composedRange || domSelection.getRangeAt(0);

          var anchorNode = this.anchor.getNode();
          var root = $isRootNode(anchorNode)
            ? anchorNode
            : $getNearestRootOrShadowRoot(anchorNode);
          this.applyDOMRange(range);
          this.dirty = true;
          if (!collapse) {
            $shrinkSelectionToRoot(this, isBackward, root);

            var anchorIsAtRangeStart = composedRange
              ? domSelection.direction !== "backward"
              : domSelection.anchorNode === range.startContainer &&
                domSelection.anchorOffset === range.startOffset;
            if (!anchorIsAtRangeStart) {
              $swapPoints(this);
            }
          }
        }
        if (granularity === "lineboundary") {
          $modifySelectionAroundDecoratorsAndBlocks(
            this,
            alter,
            isBackward,
            granularity,
            "decorators",
          );
        }
      };
      _proto19.forwardDeletion = function forwardDeletion(
        anchor,
        anchorNode,
        isBackward,
      ) {
        if (
          !isBackward &&
          ((anchor.type === "element" &&
            $isElementNode(anchorNode) &&
            anchor.offset === anchorNode.getChildrenSize()) ||
            (anchor.type === "text" &&
              anchor.offset === anchorNode.getTextContentSize()))
        ) {
          var parent = anchorNode.getParent();
          var nextSibling =
            anchorNode.getNextSibling() ||
            (parent === null ? null : parent.getNextSibling());
          if ($isElementNode(nextSibling) && nextSibling.isShadowRoot()) {
            return true;
          }
        }
        return false;
      };
      _proto19.deleteCharacter = function deleteCharacter(isBackward) {
        var wasCollapsed = this.isCollapsed();
        if (this.isCollapsed()) {
          var anchor = this.anchor;
          var anchorNode = anchor.getNode();
          if (this.forwardDeletion(anchor, anchorNode, isBackward)) {
            var nextSibling = $isElementNode(anchorNode)
              ? anchorNode.getNextSibling()
              : null;
            if (
              !(
                $isElementNode(anchorNode) &&
                anchorNode.isEmpty() &&
                $isElementNode(nextSibling) &&
                nextSibling.isShadowRoot()
              )
            ) {
              return;
            }
          }
          var direction = isBackward ? "previous" : "next";
          var initialCaret = $caretFromPoint(anchor, direction);
          var initialRange = $extendCaretToRange(initialCaret);
          if (
            initialRange.getTextSlices().every(function (slice) {
              return slice === null || slice.distance === 0;
            })
          ) {
            if (anchor.type === "element") {
              var adjacent = initialCaret.getNodeAtCaret();
              if (
                $isElementNode(adjacent) &&
                $needsBlockCursorBeside(adjacent)
              ) {
                var container = adjacent.getParent();
                adjacent.remove();

                var restored = $restoreEmptyContainerParagraph(
                  container,
                  adjacent,
                );
                if (restored !== null) {
                  restored.selectStart();
                }
                return;
              }
            }

            var state = {
              type: "initial",
            };
            for (var caret of initialRange.iterNodeCarets("shadowRoot")) {
              if ($isChildCaret(caret)) {
                if (caret.origin.isInline());
                else if (caret.origin.isShadowRoot()) {
                  if (state.type === "merge-block") {
                    break;
                  }

                  if (
                    $isElementNode(initialRange.anchor.origin) &&
                    initialRange.anchor.origin.isEmpty()
                  ) {
                    var normCaret = $normalizeCaret(caret);
                    $updateRangeSelectionFromCaretRange(
                      this,
                      $getCaretRange(normCaret, normCaret),
                    );
                    initialRange.anchor.origin.remove();
                  }
                  return;
                } else if (
                  state.type === "merge-next-block" ||
                  state.type === "merge-block"
                ) {
                  state = {
                    block: state.block,
                    caret: caret,
                    type: "merge-block",
                  };
                }
              } else if (state.type === "merge-block") {
                break;
              } else if ($isSiblingCaret(caret)) {
                if ($isElementNode(caret.origin)) {
                  if (!caret.origin.isInline()) {
                    state = {
                      block: caret.origin,
                      type: "merge-next-block",
                    };
                  } else if (
                    !caret.origin.isParentOf(initialRange.anchor.origin)
                  ) {
                    break;
                  }
                  continue;
                } else if ($isDecoratorNode(caret.origin)) {
                  if (caret.origin.isIsolated());
                  else if (
                    state.type === "merge-next-block" &&
                    (caret.origin.isKeyboardSelectable() ||
                      !caret.origin.isInline()) &&
                    $isElementNode(initialRange.anchor.origin) &&
                    initialRange.anchor.origin.isEmpty()
                  ) {
                    initialRange.anchor.origin.remove();
                    var nodeSelection = $createNodeSelection();
                    nodeSelection.add(caret.origin.getKey());
                    $setSelection(nodeSelection);
                  } else {
                    var decorator = caret.origin;
                    var _container = decorator.getParent();
                    decorator.remove();
                    var _restored = $restoreEmptyContainerParagraph(
                      _container,
                      decorator,
                    );
                    if (_restored !== null) {
                      _restored.selectStart();
                    }
                  }

                  return;
                } else if ($isLineBreakNode(caret.origin)) {
                  caret.origin.remove();
                  return;
                }
                break;
              }
            }
            if (state.type === "merge-block") {
              var _state = state,
                _caret3 = _state.caret,
                block = _state.block;

              if ($getSlotNames(block).length > 0) {
                return;
              }

              if (
                _caret3.origin.isEmpty() &&
                !block.isEmpty() &&
                _caret3.origin.getParent() === block.getParent()
              ) {
                _caret3.origin.remove(true);
                return;
              }
              $updateRangeSelectionFromCaretRange(
                this,
                $getCaretRange(
                  !_caret3.origin.isEmpty() && block.isEmpty()
                    ? $rewindSiblingCaret(
                        $getSiblingCaret(block, _caret3.direction),
                      )
                    : initialRange.anchor,
                  _caret3,
                ),
              );
              return this.removeText();
            }

            for (var node = anchor.getNode(); node !== null; ) {
              if ($getSlotHostKey(node) !== null) {
                return;
              }
              if ($isElementNode(node) && node.isShadowRoot()) {
                break;
              }
              node = node.getParent();
            }
          }

          var focus = this.focus;

          $extendSelectionForDeletion(this, isBackward, "character");
          if (!this.isCollapsed()) {
            var focusNode = focus.type === "text" ? focus.getNode() : null;
            anchorNode = anchor.type === "text" ? anchor.getNode() : null;
            if (focusNode !== null && focusNode.isSegmented()) {
              var offset = focus.offset;
              var textContentSize = focusNode.getTextContentSize();
              if (
                focusNode.is(anchorNode) ||
                (isBackward && offset !== textContentSize) ||
                (!isBackward && offset !== 0)
              ) {
                $removeSegment(focusNode, isBackward, offset);
                return;
              }
            } else if (anchorNode !== null && anchorNode.isSegmented()) {
              var _offset2 = anchor.offset;
              var _textContentSize = anchorNode.getTextContentSize();
              if (
                anchorNode.is(focusNode) ||
                (isBackward && _offset2 !== 0) ||
                (!isBackward && _offset2 !== _textContentSize)
              ) {
                $removeSegment(anchorNode, isBackward, _offset2);
                return;
              }
            }
            $updateCaretSelectionForUnicodeCharacter(this, isBackward);
          } else if (isBackward && anchor.offset === 0) {
            if ($collapseAtStart(this, anchor.getNode())) {
              return;
            }
          }
        }
        if (!wasCollapsed) {
          INTERNAL_$expandSelectionToWholeDocument(this);
        }
        this.removeText();
        if (
          isBackward &&
          !wasCollapsed &&
          this.isCollapsed() &&
          this.anchor.type === "element" &&
          this.anchor.offset === 0
        ) {
          $ensureRootHasParagraph();
        }
      };
      _proto19.deleteLine = function deleteLine(isBackward) {
        $deleteTextByGranularity(this, isBackward, "lineboundary");
      };
      _proto19.deleteWord = function deleteWord(isBackward) {
        $deleteTextByGranularity(this, isBackward, "word");
      };
      _proto19.isBackward = function isBackward() {
        var cached = this._cachedIsBackward;
        if (cached !== null) {
          return cached;
        }
        var isBackward = this.focus.isBefore(this.anchor);
        if (!isCurrentlyReadOnlyMode()) {
          this._cachedIsBackward = isBackward;
        }
        return isBackward;
      };
      _proto19.getStartEndPoints = function getStartEndPoints() {
        return [this.anchor, this.focus];
      };
      return RangeSelection;
    })();

    function $isNodeSelection(x) {
      return x instanceof _NodeSelection;
    }

    function $deleteTextByGranularity(selection, isBackward, granularity) {
      var wasCollapsed = selection.isCollapsed();
      var anchor = selection.anchor,
        focus = selection.focus;

      var stoppedAtSlot = false;
      if (wasCollapsed) {
        if (
          granularity === "word" &&
          selection.forwardDeletion(anchor, anchor.getNode(), isBackward)
        ) {
          return;
        }
        stoppedAtSlot = $extendSelectionForDeletion(
          selection,
          isBackward,
          granularity,
        );
        if (granularity === "lineboundary") {
          $stopLineDeletionAtLineBreak(selection);
        }
      }

      if (
        granularity === "lineboundary" &&
        !selection.isCollapsed() &&
        $findMatchingParent(anchor.getNode(), INTERNAL_$isBlock) !==
          $findMatchingParent(focus.getNode(), INTERNAL_$isBlock)
      ) {
        focus.set(anchor.key, anchor.offset, anchor.type);
      }
      if (selection.isCollapsed()) {
        if (!stoppedAtSlot) {
          selection.deleteCharacter(isBackward);
        }
      } else {
        if (!wasCollapsed) {
          INTERNAL_$expandSelectionToWholeDocument(selection);
        }
        selection.removeText();
      }
    }

    function $stopLineDeletionAtLineBreak(selection) {
      for (var caret of $caretRangeFromSelection(selection).iterNodeCarets(
        "shadowRoot",
      )) {
        if ($isSiblingCaret(caret) && $isLineBreakNode(caret.origin)) {
          $setPointFromCaret(selection.focus, $rewindSiblingCaret(caret));
          return;
        }
      }
    }

    function $updateTextFormat(selection, applyFormat) {
      if ($isNodeSelection(selection)) {
        for (var node of selection.getNodes()) {
          if ($isInlineFormattable(node)) {
            node.setFormat(applyFormat(node.getFormat()));
          }
        }
        return;
      }
      var nodes = selection.isCollapsed() ? [] : selection.getNodes();
      var slices = nodes.length
        ? $caretRangeFromSelection(selection).getTextSlices()
        : [];
      var hasText = false;
      var skippedStart;
      var firstText;
      var firstFormat;
      var lastFormat = 0;
      for (var _node13 of nodes) {
        if ($isTextNode(_node13)) {
          if (skippedStart && firstText) {
            skippedStart.set(firstText.__key, 0, "text");
            skippedStart = undefined;
          }
          var slice = $getTextPointCaretSliceForNode(slices, _node13);
          if (!hasText && slice && slice.distance === 0) {
            var start = selection.isBackward()
              ? selection.focus
              : selection.anchor;
            if (start.type === "text" && start.key === _node13.__key) {
              skippedStart = start;
            }
          }
          hasText = true;
          if (slice && slice.distance === 0) {
            continue;
          }
          var nextFormat = applyFormat(_node13.getFormat());
          var originalSize = skippedStart ? _node13.getTextContentSize() : 0;
          var replacement =
            slice && !$isTokenOrSegmented(_node13)
              ? $splitTextPointCaretSlice(slice, selection)
              : _node13;
          if (replacement !== null) {
            replacement.setFormat(nextFormat);
            if (firstFormat === undefined) {
              firstFormat = nextFormat;
              firstText = replacement;

              if (
                skippedStart &&
                replacement.getTextContentSize() !== originalSize
              ) {
                skippedStart.set(replacement.__key, 0, "text");
                skippedStart = undefined;
              }
            }
            lastFormat = nextFormat;
          }
        } else if ($isElementNode(_node13)) {
          _node13.setTextFormat(applyFormat(_node13.getTextFormat()));
        } else if ($isInlineFormattable(_node13)) {
          _node13.setFormat(applyFormat(_node13.getFormat()));
        }
      }
      if (!hasText) {
        selection.setFormat(applyFormat(selection.format));
        $setCompositionKey(null);
      } else if (firstFormat !== undefined) {
        selection.format = firstFormat | lastFormat;
      }
    }

    function $setTextFormat(selection, formats) {
      var entries = [];
      for (var _ref115 of Object.entries(formats)) {
        var type = _ref115[0];
        var value = _ref115[1];
        if (typeof value === "boolean") {
          entries.push([type, value]);
        }
      }
      if (entries.length === 0) {
        return;
      }
      $updateTextFormat(selection, function (format) {
        for (var _ref117 of entries) {
          var _type2 = _ref117[0];
          var _value3 = _ref117[1];
          format = toggleTextFormatType(
            format,
            _type2,
            _value3 ? TEXT_TYPE_TO_FORMAT[_type2] : 0,
          );
        }
        return format;
      });
    }

    function $formatText(selection, formatType, alignWithFormat) {
      if (alignWithFormat === void 0) {
        alignWithFormat = null;
      }
      var effectiveAlign =
        alignWithFormat === null && $isRangeSelection(selection)
          ? toggleTextFormatType(selection.format, formatType, null)
          : alignWithFormat;
      $updateTextFormat(selection, function (format) {
        return toggleTextFormatType(format, formatType, effectiveAlign);
      });
    }
    function getCharacterOffset(point) {
      var offset = point.offset;
      if (point.type === "text") {
        return offset;
      }
      var parent = point.getNode();
      return offset === parent.getChildrenSize()
        ? parent.getTextContent().length
        : 0;
    }

    function $getCharacterOffsets(selection) {
      var anchorAndFocus = selection.getStartEndPoints();
      if (anchorAndFocus === null) {
        return [0, 0];
      }
      var anchor = anchorAndFocus[0],
        focus = anchorAndFocus[1];
      if (
        anchor.type === "element" &&
        focus.type === "element" &&
        anchor.key === focus.key &&
        anchor.offset === focus.offset
      ) {
        return [0, 0];
      }
      return [getCharacterOffset(anchor), getCharacterOffset(focus)];
    }
    function $collapseAtStart(selection, startNode) {
      for (var node = startNode; node; node = node.getParent()) {
        if ($isElementNode(node)) {
          if (node.collapseAtStart(selection)) {
            return true;
          }
          if ($isRootOrShadowRoot(node)) {
            break;
          }
        }
        if (node.getPreviousSibling()) {
          break;
        }
      }
      return false;
    }

    function INTERNAL_$expandSelectionToWholeDocument(selection) {
      var root = $getRoot();
      if (root.isEmpty() || !$isBlockFullySelected(root, selection)) {
        return;
      }
      selection.anchor.set(root.getKey(), 0, "element");
      selection.focus.set(root.getKey(), root.getChildrenSize(), "element");
    }
    function $swapPoints(selection) {
      var focus = selection.focus;
      var anchor = selection.anchor;
      var anchorKey = anchor.key;
      var anchorOffset = anchor.offset;
      var anchorType = anchor.type;
      anchor.set(focus.key, focus.offset, focus.type, true);
      focus.set(anchorKey, anchorOffset, anchorType, true);
    }

    function canMoveWithinDOMText(node, offset, direction) {
      if (node === null || node.nodeType !== DOM_TEXT_TYPE) {
        return false;
      }
      if (direction === "backward") {
        return offset > 0;
      } else if (direction === "forward") {
        return offset < node.length;
      }

      return false;
    }
    function moveNativeSelection(
      domSelection,
      alter,
      direction,
      granularity,
      rootElement,
    ) {
      var points =
        granularity === "character"
          ? getDOMSelectionPoints(domSelection, rootElement)
          : null;

      var focusNode = points && points.focusNode;
      var focusOffset = points ? points.focusOffset : 0;

      domSelection.modify(alter, direction, granularity);
      if (
        points === null ||
        !canMoveWithinDOMText(focusNode, focusOffset, direction)
      ) {
        return;
      }
      var nextPoints = getDOMSelectionPoints(domSelection, rootElement);
      if (
        nextPoints.focusNode === focusNode &&
        nextPoints.focusOffset === focusOffset
      ) {
        domSelection.modify(alter, direction, granularity);
      }
    }

    function $shrinkSelectionToRoot(selection, isBackward, root) {
      var nodes = selection.getNodes();
      var validNodes = nodes.filter(function (node) {
        return $hasAncestor(node, root);
      });
      if (validNodes.length === 0 || validNodes.length === nodes.length) {
        return false;
      }
      var edgeNode = isBackward
        ? validNodes[0]
        : validNodes[validNodes.length - 1];
      var edgeElement = $isElementNode(edgeNode)
        ? edgeNode
        : edgeNode.getParentOrThrow();
      if (isBackward) {
        edgeElement.selectStart();
      } else {
        edgeElement.selectEnd();
      }
      return true;
    }

    function $extendSelectionForDeletion(selection, isBackward, granularity) {
      if (
        $modifySelectionAroundDecoratorsAndBlocks(
          selection,
          "extend",
          isBackward,
          granularity,
        )
      ) {
        return false;
      }
      var editor = getActiveEditor();
      var domSelection = getDOMSelection(getWindow(editor));
      if (!domSelection || typeof domSelection.modify !== "function") {
        return false;
      }
      var blockCursorElement = editor._blockCursorElement;
      var rootElement = editor._rootElement;
      var anchor = selection.anchor;
      var focusNode = selection.focus.getNode();

      if (
        rootElement !== null &&
        blockCursorElement !== null &&
        $isElementNode(focusNode) &&
        !focusNode.isInline() &&
        !focusNode.canBeEmpty()
      ) {
        removeDOMBlockCursorElement(blockCursorElement, editor, rootElement);
      }
      var $resolvePointDOM = function $resolvePointDOM(point) {
        var pointNode = point.getNode();
        var keyedDOM = editor.getElementByKey(point.key);
        return keyedDOM !== null &&
          point.type === "text" &&
          $isTextNode(pointNode)
          ? $getDOMTextNode(pointNode, keyedDOM, editor)
          : keyedDOM;
      };

      var anchorNode = anchor.getNode();
      var anchorDOM = $resolvePointDOM(anchor);
      if (anchorDOM === null) {
        return false;
      }
      var anchorOffset = anchor.offset;

      var wasCollapsed = selection.isCollapsed();
      var focus = selection.focus;
      var focusDOM = wasCollapsed ? anchorDOM : $resolvePointDOM(focus);
      if (focusDOM === null) {
        return false;
      }
      var focusOffset = focus.offset;

      setDOMSelectionBaseAndExtent(
        domSelection,
        focusDOM,
        focusOffset,
        focusDOM,
        focusOffset,
      );
      moveNativeSelection(
        domSelection,
        "move",
        isBackward ? "backward" : "forward",
        granularity,
        rootElement,
      );
      if (domSelection.rangeCount === 0) {
        return false;
      }

      var landedRange =
        getComposedStaticRange(domSelection, rootElement) ||
        domSelection.getRangeAt(0);
      var landedContainer = landedRange.startContainer;
      var landedOffset = landedRange.startOffset;
      if (
        granularity === "lineboundary" &&
        isDOMTextNode(landedContainer) &&
        getNearestEditorFromDOMNode(landedContainer) === editor
      ) {
        var _landedNode = $getNodeFromDOM(landedContainer);
        if (
          $isDecoratorNode(_landedNode) &&
          _landedNode.isInline() &&
          !_landedNode.isIsolated()
        ) {
          var decoratorDOM = editor.getElementByKey(_landedNode.getKey());
          if (decoratorDOM !== null && decoratorDOM.contains(landedContainer)) {
            landedContainer = decoratorDOM;
            landedOffset = isBackward ? 0 : decoratorDOM.childNodes.length;
          }
        }
      }

      if (
        wasCollapsed &&
        granularity === "character" &&
        anchor.type === "text" &&
        $isTextNode(anchorNode) &&
        anchorNode.isUnmergeable()
      ) {
        var boundaryOffset = isBackward ? 0 : anchorNode.getTextContentSize();
        if (anchorOffset === boundaryOffset) {
          var sibling = $getSiblingCaret(
            anchorNode,
            isBackward ? "previous" : "next",
          ).getNodeAtCaret();
          if ($isTextNode(sibling)) {
            var sibOffset = isBackward ? sibling.getTextContentSize() - 1 : 1;
            selection.focus.set(sibling.__key, sibOffset, "text");
            selection.dirty = true;
            return false;
          }
        }
      }

      if (
        wasCollapsed &&
        granularity === "character" &&
        anchor.type === "text"
      ) {
        var edgeOffset = isBackward ? 0 : anchorNode.getTextContentSize();
        var clampedOffset =
          landedContainer === anchorDOM
            ? landedOffset
            : anchorOffset !== edgeOffset
              ? edgeOffset
              : -1;
        if (clampedOffset >= 0) {
          if (clampedOffset !== anchorOffset) {
            selection.focus.set(anchor.key, clampedOffset, "text");
            selection.dirty = true;
          }
          return false;
        }
      }

      var landedNode =
        editor._slotsUsed && $getNearestNodeFromDOMNode(landedContainer);
      var anchorFrame = landedNode ? $getSlotFrame(anchorNode) : null;
      var landedFrame = landedNode ? $getSlotFrame(landedNode) : null;
      if (
        landedNode &&
        !$isSameFrame(landedFrame, anchorFrame) &&
        $setPointAtSlotBoundary(
          selection.focus,
          anchorNode,
          anchorFrame,
          landedFrame,
          "deletion",
          function () {
            return !isBackward;
          },
        )
      ) {
        return true;
      }

      var _ref118 = isBackward
          ? [landedContainer, landedOffset, anchorDOM, anchorOffset]
          : [anchorDOM, anchorOffset, landedContainer, landedOffset],
        startContainer = _ref118[0],
        startOffset = _ref118[1],
        endContainer = _ref118[2],
        endOffset = _ref118[3];
      var root = $isRootNode(anchorNode)
        ? anchorNode
        : $getNearestRootOrShadowRoot(anchorNode);
      selection.applyDOMRange({
        collapsed: false,
        endContainer: endContainer,
        endOffset: endOffset,
        startContainer: startContainer,
        startOffset: startOffset,
      });
      selection.dirty = true;
      if (!$shrinkSelectionToRoot(selection, isBackward, root) && isBackward) {
        $swapPoints(selection);
      }
      return false;
    }

    function $setPointAtSlotBoundary(
      point,
      anchorNode,
      anchorFrame,
      focusFrame,
      mode,
      resolveFocusAfterAnchor,
    ) {
      var host = focusFrame && $getSlotHostInFrame(focusFrame, anchorFrame);
      if (host === null && anchorFrame === null) {
        return false;
      }
      var focusAfterAnchor = resolveFocusAfterAnchor();
      var hostParent = host && host.getParent();
      var parent;
      var offset;
      if (
        host === null ||
        hostParent === null ||
        (anchorNode !== null &&
          (host.is(anchorNode) || host.isParentOf(anchorNode)))
      ) {
        var edge = host || anchorFrame;
        if (!$isElementNode(edge)) {
          if (edge !== null) {
            $setPointToFrameEdge(point, edge, focusAfterAnchor);
          }
          return true;
        }
        parent = edge;
        offset = focusAfterAnchor ? edge.getChildrenSize() : 0;
      } else {
        parent = hostParent;
        offset =
          host.getIndexWithinParent() +
          (focusAfterAnchor === (mode === "selection") ? 1 : 0);
      }
      if (mode === "deletion") {
        $setDeletionFocus(point, parent, offset, !focusAfterAnchor);
      } else {
        point.set(parent.getKey(), offset, "element");
      }
      return true;
    }

    function $setDeletionFocus(focus, parent, offset, isBackward) {
      for (;;) {
        var child = parent.getChildAtIndex(isBackward ? offset : offset - 1);
        if ($isTextNode(child)) {
          focus.set(
            child.getKey(),
            isBackward ? 0 : child.getTextContentSize(),
            "text",
          );
          return;
        }
        if (!$isElementNode(child) || $isRootOrShadowRoot(child)) {
          break;
        }
        parent = child;
        offset = isBackward ? 0 : child.getChildrenSize();
      }
      focus.set(parent.getKey(), offset, "element");
    }

    function $updateCaretSelectionForUnicodeCharacter(selection, isBackward) {
      var anchor = selection.anchor;
      var focus = selection.focus;
      var anchorNode = anchor.getNode();
      var focusNode = focus.getNode();
      if (
        anchorNode === focusNode &&
        anchor.type === "text" &&
        focus.type === "text"
      ) {
        var anchorOffset = anchor.offset;
        var focusOffset = focus.offset;
        var isBefore = anchorOffset < focusOffset;
        var startOffset = isBefore ? anchorOffset : focusOffset;
        var endOffset = isBefore ? focusOffset : anchorOffset;
        var characterOffset = endOffset - 1;
        if (startOffset !== characterOffset) {
          var text = anchorNode.getTextContent().slice(startOffset, endOffset);
          if (shouldDeleteExactlyOneCodeUnit(text)) {
            if (isBackward) {
              focus.set(focus.key, characterOffset, focus.type);
            } else {
              anchor.set(anchor.key, characterOffset, anchor.type);
            }
          }
        }
      }
    }
    function shouldDeleteExactlyOneCodeUnit(text) {
      {
        if (!(text.length > 1)) {
          formatDevErrorMessage(
            "shouldDeleteExactlyOneCodeUnit: expecting to be called only with sequences of two or more code units",
          );
        }
      }
      return !(doesContainSurrogatePair(text) || doesContainEmoji(text));
    }

    function createEmojiTest() {
      try {
        var re = new RegExp("\\p{Emoji}", "u");
        var test = re.test.bind(re);

        if (
          test("\u2764\ufe0f") &&
          test("#\ufe0f\u20e3") &&
          test("\ud83d\udc4d")
        ) {
          return test;
        }
      } catch (_e) {}

      return function () {
        return false;
      };
    }
    var doesContainEmoji = createEmojiTest();
    function $removeSegment(node, isBackward, offset) {
      var textNode = node;
      var textContent = textNode.getTextContent();
      var split = textContent.split(/(?=\s)/g);
      var splitLength = split.length;
      var segmentOffset = 0;
      var restoreOffset = 0;
      for (var i = 0; i < splitLength; i++) {
        var text = split[i];
        var isLast = i === splitLength - 1;
        restoreOffset = segmentOffset;
        segmentOffset += text.length;
        if (
          (isBackward && segmentOffset === offset) ||
          segmentOffset > offset ||
          isLast
        ) {
          split.splice(i, 1);
          if (isLast) {
            restoreOffset = undefined;
          }
          break;
        }
      }
      var nextTextContent = split.join("").trim();
      if (nextTextContent === "") {
        textNode.remove();
      } else {
        textNode.setTextContent(nextTextContent);
        textNode.select(restoreOffset, restoreOffset);
      }
    }
    function shouldResolveAncestor(resolvedElement, resolvedOffset, lastPoint) {
      var parent = resolvedElement.getParent();
      return (
        lastPoint === null ||
        parent === null ||
        !parent.canBeEmpty() ||
        parent !== lastPoint.getNode()
      );
    }
    function $internalResolveSelectionPoint(dom, offset, lastPoint, editor) {
      var resolvedOffset = offset;
      var resolvedNode;

      var dirty = false;

      if (isHTMLElement(dom)) {
        var moveSelectionToEnd = false;

        var childNodes = dom.childNodes;
        var childNodesLength = childNodes.length;
        var blockCursorElement = editor._blockCursorElement;

        if (resolvedOffset === childNodesLength && childNodesLength > 0) {
          moveSelectionToEnd = true;
          resolvedOffset = childNodesLength - 1;
        }
        if (
          getNodeKeyFromDOMNode(dom, editor) === undefined &&
          !isDOMCapturingSelection(dom, editor)
        ) {
          dirty = true;
        }
        var childDOM = childNodes[resolvedOffset];
        var hasBlockCursor = false;
        if (childDOM === blockCursorElement) {
          childDOM = childNodes[resolvedOffset + 1];
          hasBlockCursor = true;
        } else if (blockCursorElement !== null) {
          var blockCursorElementParent = blockCursorElement.parentNode;
          if (dom === blockCursorElementParent) {
            var blockCursorOffset = Array.prototype.indexOf.call(
              blockCursorElementParent.children,
              blockCursorElement,
            );
            if (offset > blockCursorOffset) {
              resolvedOffset--;
            }
          }
        }
        resolvedNode = $getNodeFromDOM(childDOM);
        if ($isTextNode(resolvedNode)) {
          resolvedOffset = $getTextNodeOffset(
            resolvedNode,
            moveSelectionToEnd ? "next" : "previous",
          );
        } else {
          var resolvedElement = $getNodeFromDOM(dom);

          if (resolvedElement === null) {
            return null;
          }
          if ($isElementNode(resolvedElement)) {
            var elementDOM = editor.getElementByKey(resolvedElement.getKey());
            if (!(elementDOM !== null)) {
              formatDevErrorMessage(
                "$internalResolveSelectionPoint: node in DOM but not keyToDOMMap",
              );
            }
            var slot = $getDOMSlot(resolvedElement, elementDOM, editor);
            var _slot$resolveChildInd = slot.resolveChildIndex(
              resolvedElement,
              elementDOM,
              dom,
              offset,
            );
            resolvedElement = _slot$resolveChildInd[0];
            resolvedOffset = _slot$resolveChildInd[1];

            if (!$isElementNode(resolvedElement)) {
              formatDevErrorMessage(
                "$internalResolveSelectionPoint: resolvedElement is not an ElementNode",
              );
            }
            if (
              moveSelectionToEnd &&
              resolvedOffset >= resolvedElement.getChildrenSize()
            ) {
              resolvedOffset = Math.max(
                0,
                resolvedElement.getChildrenSize() - 1,
              );
            }
            var child = resolvedElement.getChildAtIndex(resolvedOffset);
            if (
              $isElementNode(child) &&
              shouldResolveAncestor(child, resolvedOffset, lastPoint)
            ) {
              var descendant = moveSelectionToEnd
                ? child.getLastDescendant()
                : child.getFirstDescendant();
              if (descendant === null) {
                resolvedElement = child;
              } else {
                child = descendant;
                resolvedElement = $isElementNode(child)
                  ? child
                  : child.getParentOrThrow();
              }
              resolvedOffset = 0;
            }
            if ($isTextNode(child)) {
              resolvedNode = child;
              resolvedElement = null;
              resolvedOffset = $getTextNodeOffset(
                child,
                moveSelectionToEnd ? "next" : "previous",
              );
            } else if (
              child !== resolvedElement &&
              moveSelectionToEnd &&
              !hasBlockCursor
            ) {
              if (!$isElementNode(resolvedElement)) {
                formatDevErrorMessage("invariant");
              }
              resolvedOffset = Math.min(
                resolvedElement.getChildrenSize(),
                resolvedOffset + 1,
              );
            }
          } else {
            var slotHost = $getSlotHost(resolvedElement);
            var anchorNode = slotHost !== null ? slotHost : resolvedElement;
            var index = anchorNode.getIndexWithinParent();

            var _elementDOM = editor.getElementByKey(resolvedElement.getKey());
            var position = "after";
            if (
              _elementDOM !== null &&
              $getNodeFromDOM(dom) === resolvedElement
            ) {
              var _slot = $getDOMSlot(resolvedElement, _elementDOM, editor);
              if (_slot.element !== _elementDOM) {
                position = _slot.resolveLeafPosition(_elementDOM, dom, offset);
              } else if (offset === 0 && $isDecoratorNode(resolvedElement)) {
                position = "before";
              }
            }
            resolvedOffset = position === "before" ? index : index + 1;
            resolvedElement = anchorNode.getParentOrThrow();
          }
          if ($isElementNode(resolvedElement)) {
            return [
              $createPoint(resolvedElement.__key, resolvedOffset, "element"),
              dirty,
            ];
          }
        }
      } else {
        resolvedNode = $getNodeFromDOM(dom);
      }
      if (!$isTextNode(resolvedNode)) {
        return null;
      }
      return [
        $createPoint(
          resolvedNode.__key,
          $getTextNodeOffset(resolvedNode, resolvedOffset, "clamp"),
          "text",
        ),
        dirty,
      ];
    }
    function $resolveSelectionPointOnBoundary(point, isBackward, isCollapsed) {
      var node = point.getNode();
      if ($isEmptyCompositionTarget(node)) {
        return;
      }
      var before = point.offset === 0;
      if (!before && point.offset !== node.getTextContent().length) {
        return;
      }
      var direction = before ? "previous" : "next";
      var sibling = $getSiblingCaret(node, direction).getNodeAtCaret();
      if (
        before !== isBackward &&
        $isElementNode(sibling) &&
        sibling.isInline() &&
        (!before || !isCollapsed)
      ) {
        point.set(
          sibling.__key,
          before ? sibling.getChildrenSize() : 0,
          "element",
        );
      } else if (before && !isBackward) {
        if ($isTextNode(sibling) && !node.isUnmergeable()) {
          point.set(sibling.__key, sibling.getTextContent().length, "text");
        }
      } else if (sibling === null && (isCollapsed || (!before && isBackward))) {
        var parent = node.getParent();
        if (
          $isElementNode(parent) &&
          parent.isInline() &&
          (before ||
            (!parent.canInsertTextAfter() && parent.getTextContentSize() > 1))
        ) {
          var parentSibling = $getSiblingCaret(
            parent,
            direction,
          ).getNodeAtCaret();
          if ($isTextNode(parentSibling)) {
            point.set(
              parentSibling.__key,
              before ? parentSibling.getTextContent().length : 0,
              "text",
            );
          }
        }
      }
    }
    function $normalizeSelectionPointsForBoundaries(
      anchor,
      focus,
      lastSelection,
    ) {
      if (anchor.type === "text" && focus.type === "text") {
        var isBackward = anchor.isBefore(focus);
        var isCollapsed = anchor.is(focus);

        $resolveSelectionPointOnBoundary(anchor, isBackward, isCollapsed);
        $resolveSelectionPointOnBoundary(focus, !isBackward, isCollapsed);
        if (isCollapsed) {
          focus.set(anchor.key, anchor.offset, anchor.type);
        }
      }
    }

    function $getPointSlotFrame(point) {
      var node = $getNodeByKey(point.key);
      return node === null ? null : $getSlotFrame(node);
    }

    function $clampSelectionPointsToSlotFrame(
      anchorPoint,
      focusPoint,
      resolveFocusAfterAnchor,
    ) {
      var anchorFrame = $getPointSlotFrame(anchorPoint);
      var focusFrame = $getPointSlotFrame(focusPoint);
      return (
        !$isSameFrame(anchorFrame, focusFrame) &&
        $setPointAtSlotBoundary(
          focusPoint,
          $getNodeByKey(anchorPoint.key),
          anchorFrame,
          focusFrame,
          "selection",
          resolveFocusAfterAnchor,
        )
      );
    }
    function $isSameFrame(a, b) {
      return a === null ? b === null : a.is(b);
    }

    function $setPointToFrameEdge(point, frame, atEnd) {
      if ($isElementNode(frame)) {
        point.set(
          frame.getKey(),
          atEnd ? frame.getChildrenSize() : 0,
          "element",
        );
      } else {
        point.set(
          frame.getKey(),
          atEnd ? frame.getTextContentSize() : 0,
          "text",
        );
      }
    }

    function $getSlotHostInFrame(frame, target) {
      for (var host = $getSlotHost(frame); host !== null; ) {
        var hostFrame = $getSlotFrame(host);
        if ($isSameFrame(hostFrame, target)) {
          return hostFrame !== null || host.isAttached() ? host : null;
        }
        host = hostFrame && $getSlotHost(hostFrame);
      }
      return null;
    }

    function $clampRangeSelectionToSlotFrame(selection) {
      var clamped = $clampSelectionPointsToSlotFrame(
        selection.anchor,
        selection.focus,
        function () {
          return (
            $comparePointCaretNextAcrossSlots(
              $caretFromPoint(selection.anchor, "next"),
              $caretFromPoint(selection.focus, "next"),
            ) !== 1
          );
        },
      );
      if (clamped) {
        selection.dirty = true;
      }
      return clamped;
    }

    function isDOMPointAtOrAfter(a, aOffset, b, bOffset) {
      if (a === b) {
        return bOffset >= aOffset;
      }
      var position = a.compareDocumentPosition(b);
      if (position & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        return getIndexOfChildContaining(a, b) >= aOffset;
      }
      if (position & Node.DOCUMENT_POSITION_CONTAINS) {
        return bOffset > getIndexOfChildContaining(b, a);
      }
      return (position & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    }

    function getIndexOfChildContaining(parent, node) {
      var child = node;
      while (child !== null && child.parentNode !== parent) {
        child = child.parentNode;
      }
      var index = 0;
      for (var n = child && child.previousSibling; n; n = n.previousSibling) {
        index++;
      }
      return index;
    }
    function $internalResolveSelectionPoints(
      anchorDOM,
      anchorOffset,
      focusDOM,
      focusOffset,
      editor,
      lastSelection,
    ) {
      if (
        anchorDOM === null ||
        focusDOM === null ||
        !isSelectionWithinEditor(editor, anchorDOM, focusDOM)
      ) {
        return null;
      }
      var resolvedAnchor = $internalResolveSelectionPoint(
        anchorDOM,
        anchorOffset,
        $isRangeSelection(lastSelection) ? lastSelection.anchor : null,
        editor,
      );
      if (resolvedAnchor === null) {
        return null;
      }
      var resolvedFocus = $internalResolveSelectionPoint(
        focusDOM,
        focusOffset,
        $isRangeSelection(lastSelection) ? lastSelection.focus : null,
        editor,
      );
      if (resolvedFocus === null) {
        return null;
      }
      var resolvedAnchorPoint = resolvedAnchor[0],
        anchorDirty = resolvedAnchor[1];
      var resolvedFocusPoint = resolvedFocus[0],
        focusDirty = resolvedFocus[1];
      {
        $validatePoint("anchor", resolvedAnchorPoint);
        $validatePoint("focus", resolvedFocusPoint);
      }
      if (
        resolvedAnchorPoint.type === "element" &&
        resolvedFocusPoint.type === "element"
      ) {
        var anchorNode = $getNodeFromDOM(anchorDOM);
        var focusNode = $getNodeFromDOM(focusDOM);

        if ($isDecoratorNode(anchorNode) && $isDecoratorNode(focusNode)) {
          return null;
        }
      }

      var slotClamped =
        editor._slotsUsed &&
        $clampSelectionPointsToSlotFrame(
          resolvedAnchorPoint,
          resolvedFocusPoint,
          function () {
            return isDOMPointAtOrAfter(
              anchorDOM,
              anchorOffset,
              focusDOM,
              focusOffset,
            );
          },
        );

      $normalizeSelectionPointsForBoundaries(
        resolvedAnchorPoint,
        resolvedFocusPoint,
      );
      return [
        resolvedAnchorPoint,
        resolvedFocusPoint,
        anchorDirty || focusDirty || slotClamped,
      ];
    }

    function $isBlockElementNode(node) {
      return $isElementNode(node) && !node.isInline();
    }

    function $internalMakeRangeSelection(
      anchorKey,
      anchorOffset,
      focusKey,
      focusOffset,
      anchorType,
      focusType,
    ) {
      var editorState = getActiveEditorState();
      var selection = new _RangeSelection(
        $createPoint(anchorKey, anchorOffset, anchorType),
        $createPoint(focusKey, focusOffset, focusType),
        0,
        "",
      );
      selection.dirty = true;
      editorState._selection = selection;
      return selection;
    }

    function $createRangeSelection() {
      var anchor = $createPoint("root", 0, "element");
      var focus = $createPoint("root", 0, "element");
      return new _RangeSelection(anchor, focus, 0, "");
    }

    function $createNodeSelection() {
      return new _NodeSelection(new Set());
    }
    function $internalCreateSelection(editor, event) {
      var currentEditorState = editor.getEditorState();
      var lastSelection = currentEditorState._selection;
      var domSelection = getDOMSelection(getWindow(editor));
      if ($isRangeSelection(lastSelection) || lastSelection == null) {
        return $internalCreateRangeSelection(
          lastSelection,
          domSelection,
          editor,
          event,
        );
      }
      return lastSelection.clone();
    }

    function $createRangeSelectionFromDom(domSelection, editor) {
      return $internalCreateRangeSelection(null, domSelection, editor, null);
    }

    var SELECTION_KEYS = new Set([
      " ",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "Backspace",
      "Delete",
      "End",
      "Enter",
      "Home",
      "Tab",
    ]);
    function $internalCreateRangeSelection(
      lastSelection,
      domSelection,
      editor,
      event,
    ) {
      var windowObj = editor._window;
      if (windowObj === null) {
        return null;
      }

      var windowEvent = event || windowObj.event;
      var eventType = windowEvent ? windowEvent.type : undefined;
      var isSelectionChange = eventType === "selectionchange";

      var keyDown = eventType === "keydown" && windowEvent;
      var target = keyDown && getComposedEventTarget(keyDown);
      var isSelectionKeyDown =
        keyDown &&
        (keyDown.ctrlKey ||
          keyDown.metaKey ||
          SELECTION_KEYS.has(keyDown.key)) &&
        isDOMNode(target) &&
        getNearestEditorFromDOMNode(target) === editor;
      var useDOMSelection =
        !getIsProcessingMutations(editor) &&
        (isSelectionChange ||
          isSelectionKeyDown ||
          eventType === "beforeinput" ||
          eventType === "compositionstart" ||
          eventType === "compositionend" ||
          (eventType === "click" && windowEvent && windowEvent.detail === 3) ||
          eventType === "drop" ||
          eventType === undefined);
      var anchorDOM, focusDOM, anchorOffset, focusOffset;
      if (!$isRangeSelection(lastSelection) || useDOMSelection) {
        if (domSelection === null) {
          return null;
        }
        var points = getDOMSelectionPoints(domSelection, editor._rootElement);
        anchorDOM = points.anchorNode;
        focusDOM = points.focusNode;
        anchorOffset = points.anchorOffset;
        focusOffset = points.focusOffset;
        if (
          (isSelectionChange ||
            isSelectionKeyDown ||
            eventType === undefined) &&
          $isRangeSelection(lastSelection) &&
          !isSelectionWithinEditor(editor, anchorDOM, focusDOM)
        ) {
          return lastSelection.clone();
        }
      } else {
        return lastSelection.clone();
      }

      var resolvedSelectionPoints = $internalResolveSelectionPoints(
        anchorDOM,
        anchorOffset,
        focusDOM,
        focusOffset,
        editor,
        lastSelection,
      );
      if (resolvedSelectionPoints === null) {
        return null;
      }
      var resolvedAnchorPoint = resolvedSelectionPoints[0],
        resolvedFocusPoint = resolvedSelectionPoints[1],
        dirty = resolvedSelectionPoints[2];
      var previousRange = $isRangeSelection(lastSelection)
        ? lastSelection
        : null;
      var newSelection = new _RangeSelection(
        resolvedAnchorPoint,
        resolvedFocusPoint,
        previousRange ? previousRange.format : 0,
        previousRange ? previousRange.style : "",
      );
      if (previousRange) {
        $internalRefreshSelectionFormatAndStyle(
          newSelection,
          previousRange.anchor.key,
        );
      }

      newSelection.dirty = dirty;
      return newSelection;
    }

    function $internalRefreshSelectionFormatAndStyle(
      selection,
      previousAnchorKey,
    ) {
      var anchor = selection.anchor;
      if (anchor.key === previousAnchorKey) {
        return;
      }
      var anchorNode = anchor.getNode();
      var format = 0;
      var style = "";
      if ($isTextNode(anchorNode)) {
        format = anchorNode.getFormat();
        style = anchorNode.getStyle();
      } else if ($isElementNode(anchorNode)) {
        format = anchorNode.getTextFormat();
        style = anchorNode.getTextStyle();
      }
      if (selection.format !== format || selection.style !== style) {
        selection.format = format;
        selection.style = style;
        selection.dirty = true;
      }
    }
    function $validatePoint(name, point) {
      var node = $getNodeByKey(point.key);
      if (!(node !== undefined)) {
        formatDevErrorMessage(
          "$validatePoint: " +
            name +
            " key " +
            point.key +
            " not found in current editorState",
        );
      }
      if (point.type === "text") {
        if (!$isTextNode(node)) {
          formatDevErrorMessage(
            "$validatePoint: " +
              name +
              " key " +
              point.key +
              " is not a TextNode",
          );
        }
        var size = node.getTextContentSize();
        if (!(point.offset <= size)) {
          formatDevErrorMessage(
            "$validatePoint: " +
              name +
              " point.offset > node.getTextContentSize() (" +
              String(point.offset) +
              " > " +
              String(size) +
              ")",
          );
        }
      } else {
        if (!$isElementNode(node)) {
          formatDevErrorMessage(
            "$validatePoint: " +
              name +
              " key " +
              point.key +
              " is not an ElementNode",
          );
        }
        var _size = node.getChildrenSize();
        if (!(point.offset <= _size)) {
          formatDevErrorMessage(
            "$validatePoint: " +
              name +
              " point.offset > node.getChildrenSize() (" +
              String(point.offset) +
              " > " +
              String(_size) +
              ")",
          );
        }
      }
    }

    function $getSelection() {
      var editorState = getActiveEditorState();
      return editorState._selection;
    }

    function $getPreviousSelection() {
      var editor = getActiveEditor();
      return editor._editorState._selection;
    }

    function $selectionTouchesElement(selection, parentNode) {
      var parentKey = parentNode.__key;
      return (
        selection.anchor.key === parentKey || selection.focus.key === parentKey
      );
    }
    function $updateElementSelectionOnCreateDeleteNode(
      selection,
      parentNode,
      nodeOffset,
      times,
    ) {
      if (times === void 0) {
        times = 1;
      }
      if (!$selectionTouchesElement(selection, parentNode)) {
        return;
      }

      for (var point of [selection.anchor, selection.focus]) {
        if (
          point.key === parentNode.__key &&
          ((nodeOffset <= point.offset && times > 0) ||
            (nodeOffset < point.offset && times < 0))
        ) {
          point.set(
            parentNode.__key,
            Math.max(0, point.offset + times),
            "element",
          );
        }
        var node = point.getNode();
        if ($isElementNode(node)) {
          var size = node.getChildrenSize();
          var atEnd = point.offset >= size;
          var child = node.getChildAtIndex(atEnd ? size - 1 : point.offset);
          if ($isTextNode(child)) {
            point.set(
              child.__key,
              atEnd ? child.getTextContentSize() : 0,
              "text",
            );
          }
        }
      }
    }
    function applySelectionTransforms(nextEditorState, editor) {
      var prevEditorState = editor.getEditorState();
      var prevSelection = prevEditorState._selection;
      var nextSelection = nextEditorState._selection;
      if ($isRangeSelection(nextSelection)) {
        var anchor = nextSelection.anchor;
        var focus = nextSelection.focus;
        var anchorNode;
        if (anchor.type === "text") {
          anchorNode = anchor.getNode();
          anchorNode.selectionTransform(prevSelection, nextSelection);
        }
        if (focus.type === "text") {
          var focusNode = focus.getNode();
          if (anchorNode !== focusNode) {
            focusNode.selectionTransform(prevSelection, nextSelection);
          }
        }
      }
    }
    function moveSelectionPointToSibling(
      point,
      node,
      parent,
      prevSibling,
      nextSibling,
    ) {
      var sibling = prevSibling || nextSibling;
      if ($isTextNode(sibling) || $isElementNode(sibling)) {
        var isText = $isTextNode(sibling);
        point.set(
          sibling.__key,
          prevSibling === null
            ? 0
            : isText
              ? sibling.getTextContentSize()
              : sibling.getChildrenSize(),
          isText ? "text" : "element",
        );
      } else {
        var offset = node.getIndexWithinParent();
        point.set(
          parent.__key,
          offset === -1 ? parent.getChildrenSize() : offset,
          "element",
        );
      }
    }
    function adjustPointOffsetForMergedSibling(
      point,
      isBefore,
      key,
      target,
      textLength,
    ) {
      if (point.type === "text") {
        point.set(key, point.offset + (isBefore ? 0 : textLength), "text");
      } else if (point.offset > target.getIndexWithinParent()) {
        point.set(point.key, point.offset - 1, "element");
      }
    }
    function setDOMSelectionBaseAndExtent(
      domSelection,
      nextAnchorDOM,
      nextAnchorOffset,
      nextFocusDOM,
      nextFocusOffset,
    ) {
      try {
        domSelection.setBaseAndExtent(
          nextAnchorDOM,
          nextAnchorOffset,
          nextFocusDOM,
          nextFocusOffset,
        );
      } catch (error) {
        {
          console.warn(error);
        }
      }
    }

    function $getElementAndOffsetForPoint(editor, node, offset) {
      var element = getElementByKeyOrThrow(editor, node.getKey());
      if ($isElementNode(node)) {
        var slot = $getDOMSlot(node, element, editor);
        return [slot.element, offset + slot.getFirstChildOffset()];
      }
      return [element, offset];
    }

    function $getElementPointScrollTarget(editor, slotElement, offset) {
      var child = slotElement.childNodes[offset];
      if (!isHTMLElement(child)) {
        return child || null;
      }
      var key = getNodeKeyFromDOMNode(child, editor);
      var node = key !== undefined ? $getNodeByKey(key) : null;
      return node !== null && !$isElementNode(node)
        ? $getDOMSlot(node, child, editor).element
        : child;
    }

    function $updateDOMSelection(
      prevSelection,
      nextSelection,
      editor,
      domSelection,
      tags,
      rootElement,
    ) {
      var rootForActive = rootElement.getRootNode();
      var activeElement =
        isDOMDocumentNode(rootForActive) || isDOMShadowRoot(rootForActive)
          ? getActiveElementDeep(rootForActive)
          : null;

      if (
        (tags.has(COLLABORATION_TAG) &&
          !isEditorFocusHost(editor, rootElement, activeElement)) ||
        (activeElement !== null &&
          $isSelectionCapturedInDecoratorInput(activeElement, activeElement))
      ) {
        return;
      }

      var currentPoints = getDOMSelectionPoints(domSelection, rootElement);
      var currentRangeCache;
      var getCurrentRange = function getCurrentRange() {
        if (currentRangeCache === undefined) {
          currentRangeCache = getDOMSelectionRange(domSelection, rootElement);
        }
        return currentRangeCache;
      };
      if (!$isRangeSelection(nextSelection)) {
        if (
          prevSelection !== null &&
          isSelectionWithinEditor(
            editor,
            currentPoints.anchorNode,
            currentPoints.focusNode,
          )
        ) {
          domSelection.removeAllRanges();
        }
        return;
      }

      var anchor = nextSelection.anchor;
      var focus = nextSelection.focus;
      var anchorNode = anchor.getNode();
      var focusNode = focus.getNode();
      var _$getElementAndOffset = $getElementAndOffsetForPoint(
          editor,
          anchorNode,
          anchor.offset,
        ),
        anchorDOM = _$getElementAndOffset[0],
        nextAnchorOffset = _$getElementAndOffset[1];
      var _$getElementAndOffset2 = $getElementAndOffsetForPoint(
          editor,
          focusNode,
          focus.offset,
        ),
        focusDOM = _$getElementAndOffset2[0],
        modelFocusOffset = _$getElementAndOffset2[1];
      var nextFormat = nextSelection.format;
      var nextStyle = nextSelection.style;
      var isCollapsed = nextSelection.isCollapsed();
      var nextAnchorNode = anchorDOM;
      var nextFocusNode = focusDOM;
      var anchorFormatOrStyleChanged = false;
      if (anchor.type === "text") {
        nextAnchorNode = $isTextNode(anchorNode)
          ? $getDOMTextNode(anchorNode, anchorDOM, editor)
          : null;
        anchorFormatOrStyleChanged =
          anchorNode.getFormat() !== nextFormat ||
          anchorNode.getStyle() !== nextStyle;
      } else if (
        $isRangeSelection(prevSelection) &&
        prevSelection.anchor.type === "text"
      ) {
        anchorFormatOrStyleChanged = true;
      }
      if (focus.type === "text") {
        nextFocusNode = $isTextNode(focusNode)
          ? $getDOMTextNode(focusNode, focusDOM, editor)
          : null;
      }

      if (nextAnchorNode === null || nextFocusNode === null) {
        return;
      }

      var nextFocusOffset =
        isCollapsed &&
        $isTextNode(focusNode) &&
        $isEmptyCompositionTarget(focusNode) &&
        isDOMTextNode(nextFocusNode) &&
        nextFocusNode.nodeValue === COMPOSITION_SUFFIX
          ? COMPOSITION_SUFFIX.length
          : modelFocusOffset;
      if (
        isCollapsed &&
        (prevSelection === null ||
          anchorFormatOrStyleChanged ||
          ($isRangeSelection(prevSelection) &&
            (prevSelection.format !== nextFormat ||
              prevSelection.style !== nextStyle)))
      ) {
        markCollapsedSelectionFormat(
          editor,
          nextFormat,
          nextStyle,

          anchor.offset,
          anchor.key,
          performance.now(),
        );
      }

      if (
        !(domSelection.type === "Range" && isCollapsed) &&
        currentPoints.anchorOffset === nextAnchorOffset &&
        currentPoints.focusOffset === nextFocusOffset &&
        currentPoints.anchorNode === nextAnchorNode &&
        currentPoints.focusNode === nextFocusNode
      ) {
        if (activeElement === null || !rootElement.contains(activeElement)) {
          var focusEditor =
            activeElement !== null
              ? getNearestEditorFromDOMNode(activeElement)
              : null;
          if (
            (focusEditor === null || focusEditor === editor) &&
            !tags.has(SKIP_SELECTION_FOCUS_TAG)
          ) {
            rootElement.focus({
              preventScroll: true,
            });
          }
        }
        if (anchor.type !== "element") {
          return;
        }
      }

      setDOMSelectionBaseAndExtent(
        domSelection,
        nextAnchorNode,
        nextAnchorOffset,
        nextFocusNode,
        nextFocusOffset,
      );

      if (
        IS_FIREFOX &&
        nextSelection.isCollapsed() &&
        rootElement !== null &&
        !tags.has(SKIP_SELECTION_FOCUS_TAG)
      ) {
        var focusedElement = getActiveElement(rootElement);
        if (focusedElement === null || !rootElement.contains(focusedElement)) {
          var deepFocusedElement = getActiveElementDeep(
            rootElement.ownerDocument,
          );
          var _focusEditor =
            deepFocusedElement !== null
              ? getNearestEditorFromDOMNode(deepFocusedElement)
              : null;
          if (_focusEditor === null || _focusEditor === editor) {
            rootElement.focus({
              preventScroll: true,
            });
          }
        }
      }
      if (
        !tags.has(SKIP_SCROLL_INTO_VIEW_TAG) &&
        nextSelection.isCollapsed() &&
        rootElement !== null &&
        isEditorFocusHost(editor, rootElement, getActiveElement(rootElement))
      ) {
        var selectionTarget =
          $isRangeSelection(nextSelection) &&
          nextSelection.anchor.type === "element"
            ? $getElementPointScrollTarget(
                editor,
                nextAnchorNode,
                nextAnchorOffset,
              )
            : getCurrentRange();
        if (selectionTarget !== null) {
          var selectionRect;
          if (isDOMTextNode(selectionTarget)) {
            var range = selectionTarget.ownerDocument.createRange();
            range.selectNode(selectionTarget);
            selectionRect = range.getBoundingClientRect();
          } else if (isHTMLElement(selectionTarget)) {
            selectionRect = selectionTarget.getBoundingClientRect();
          } else {
            selectionRect = getCaretRect(selectionTarget);
          }
          scrollIntoViewIfNeeded(
            editor,
            selectionRect,
            rootElement,
            nextAnchorNode,
          );
        }
      }
      markSelectionChangeFromDOMUpdate(
        editor,
        nextAnchorNode,
        nextAnchorOffset,
        nextFocusNode,
        nextFocusOffset,
      );
    }

    function $insertNodes(nodes) {
      var selection = $getSelection() || $getPreviousSelection();
      if (selection === null) {
        selection = $getRoot().selectEnd();
      }
      selection.insertNodes(nodes);
    }

    function tokenizeRawText(text, visitor) {
      for (var part of text.split(/(\r?\n|\t)/)) {
        if (part === "\n" || part === "\r\n") {
          visitor.linebreak();
        } else if (part === "\t") {
          visitor.tab();
        } else if (part !== "") {
          visitor.text(part);
        }
      }
    }

    function $generateNodesFromRawText(text) {
      var nodes = [];
      tokenizeRawText(text, {
        linebreak: function linebreak() {
          return nodes.push($createLineBreakNode());
        },
        tab: function tab() {
          return nodes.push($createTabNode());
        },
        text: function text(part) {
          return nodes.push($createTextNode(part));
        },
      });
      return nodes;
    }

    function $getTextContent() {
      var selection = $getSelection();
      if (selection === null) {
        return "";
      }
      return selection.getTextContent();
    }

    function $extractInlineFromBlocks(nodes) {
      var inlineNodes = [];
      for (var node of nodes) {
        if ($isLineBreakNode(node)) {
          continue;
        }
        if (
          ($isElementNode(node) || $isDecoratorNode(node)) &&
          !node.isInline()
        ) {
          if ($isElementNode(node)) {
            for (var inline of $extractInlineFromBlocks(node.getChildren())) {
              inlineNodes.push(inline);
            }
          }
          continue;
        }
        inlineNodes.push(node);
      }
      return inlineNodes;
    }

    function $removeTextAndSplitBlock(selection, stopAtUnsplittableNode) {
      if (stopAtUnsplittableNode === void 0) {
        stopAtUnsplittableNode = false;
      }
      var selection_ = selection;
      if (!selection.isCollapsed()) {
        selection_.removeText();
      }

      var newSelection = $getSelection();
      if ($isRangeSelection(newSelection)) {
        selection_ = newSelection;
      }
      if (!$isRangeSelection(selection_)) {
        formatDevErrorMessage("Unexpected dirty selection to be null");
      }
      var anchor = selection_.anchor;
      var node = anchor.getNode();
      var offset = anchor.offset;

      while (!INTERNAL_$isBlock(node) && $getSlotHostKey(node) === null) {
        var prevNode = node;
        var _$splitNodeAtPoint = $splitNodeAtPoint(
          node,
          offset,
          stopAtUnsplittableNode,
        );
        node = _$splitNodeAtPoint[0];
        offset = _$splitNodeAtPoint[1];
        if (prevNode.is(node)) {
          break;
        }
      }
      return [node, offset];
    }

    function $splitNodeAtPoint(node, offset, stopAtUnsplittableNode) {
      if (stopAtUnsplittableNode === void 0) {
        stopAtUnsplittableNode = false;
      }
      var parent = node.getParent();
      if (!parent) {
        var paragraph = $createParagraphNode();
        $getRoot().append(paragraph);
        paragraph.select();
        return [$getRoot(), 0];
      }
      if ($isTextNode(node)) {
        var split = node.splitText(offset);
        if (split.length === 0) {
          return [parent, node.getIndexWithinParent()];
        }
        var x = offset === 0 ? 0 : 1;
        var index = split[0].getIndexWithinParent() + x;
        return [parent, index];
      }
      if (!$isElementNode(node) || offset === 0) {
        return [parent, node.getIndexWithinParent()];
      }
      var firstToAppend = node.getChildAtIndex(offset);
      if (firstToAppend) {
        var insertPoint = new _RangeSelection(
          $createPoint(node.__key, offset, "element"),
          $createPoint(node.__key, offset, "element"),
          0,
          "",
        );
        var newElement = node.insertNewAfter(insertPoint);
        if (newElement) {
          $appendAll(
            newElement,
            [firstToAppend].concat(Array.from(firstToAppend.getNextSiblings())),
          );
        } else if (stopAtUnsplittableNode) {
          return [node, offset];
        }
      }
      return [parent, node.getIndexWithinParent() + 1];
    }
    function $isInlineRunNode(node) {
      return (
        $isLineBreakNode(node) ||
        $isInlineElementOrDecoratorNode(node) ||
        $isTextNode(node) ||
        node.isParentRequired()
      );
    }
    function $wrapInlineNodes(nodes) {
      var virtualRoot = $createParagraphNode();
      var currentBlock = null;
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        if ($isInlineRunNode(node)) {
          if (currentBlock === null) {
            currentBlock = node.createParentElementNode();
            virtualRoot.append(currentBlock);

            var nextNode = nodes[i + 1];
            if (
              $isLineBreakNode(node) &&
              (nextNode === undefined || !$isInlineRunNode(nextNode))
            ) {
              continue;
            }
          }
          currentBlock.append(node);
        } else {
          virtualRoot.append(node);
          currentBlock = null;
        }
      }
      return virtualRoot;
    }

    function $getNodesFromCaretRangeCompat(range) {
      var nodes = [];
      var _range$getTextSlices = range.getTextSlices(),
        beforeSlice = _range$getTextSlices[0],
        afterSlice = _range$getTextSlices[1];
      if (beforeSlice) {
        nodes.push(beforeSlice.caret.origin);
      }
      var seenAncestors = new Set();

      var openElements = 0;
      for (var caret of range) {
        if ($isChildCaret(caret)) {
          var origin = caret.origin;
          if (nodes.length === 0) {
            seenAncestors.add(origin);
          } else {
            openElements++;
            nodes.push(origin);
          }
        } else {
          var _origin2 = caret.origin;
          if (!$isElementNode(_origin2) || openElements === 0) {
            nodes.push(_origin2);
          } else {
            openElements--;
          }
        }
      }
      if (afterSlice) {
        nodes.push(afterSlice.caret.origin);
      }

      if (
        $isSiblingCaret(range.focus) &&
        $isElementNode(range.focus.origin) &&
        range.focus.getNodeAtCaret() === null
      ) {
        for (
          var reverseCaret = $getChildCaret(range.focus.origin, "previous");
          $isChildCaret(reverseCaret) &&
          seenAncestors.has(reverseCaret.origin) &&
          !reverseCaret.origin.isEmpty() &&
          reverseCaret.origin.is(nodes[nodes.length - 1]);
          reverseCaret = $getAdjacentChildCaret(reverseCaret)
        ) {
          seenAncestors["delete"](reverseCaret.origin);
          nodes.pop();
        }
      }
      while (nodes.length > 1) {
        var lastIncludedNode = nodes[nodes.length - 1];
        if ($isElementNode(lastIncludedNode)) {
          if (
            openElements > 0 ||
            lastIncludedNode.isEmpty() ||
            seenAncestors.has(lastIncludedNode)
          );
          else {
            nodes.pop();
            continue;
          }
        }
        break;
      }
      if (nodes.length === 0 && range.isCollapsed()) {
        var normCaret = $normalizeCaret(range.anchor);
        var flippedNormCaret = $normalizeCaret(range.anchor.getFlipped());
        var $getCandidate = function $getCandidate(caret) {
          return $isTextPointCaret(caret)
            ? caret.origin
            : caret.getNodeAtCaret();
        };
        var node =
          $getCandidate(normCaret) ||
          $getCandidate(flippedNormCaret) ||
          (range.anchor.getNodeAtCaret()
            ? normCaret.origin
            : flippedNormCaret.origin);
        nodes.push(node);
      }
      return nodes;
    }

    function $modifySelectionAroundDecoratorsAndBlocks(
      selection,
      alter,
      isBackward,
      granularity,
      mode,
    ) {
      if (mode === void 0) {
        mode = "decorators-and-blocks";
      }
      if (
        alter === "move" &&
        granularity === "character" &&
        !selection.isCollapsed()
      ) {
        var _ref119 =
            isBackward === selection.isBackward()
              ? [selection.focus, selection.anchor]
              : [selection.anchor, selection.focus],
          src = _ref119[0],
          dst = _ref119[1];
        dst.set(src.key, src.offset, src.type);
        return true;
      }
      var initialFocus = $caretFromPoint(
        selection.focus,
        isBackward ? "previous" : "next",
      );
      var isLineBoundary = granularity === "lineboundary";
      var collapse = alter === "move";
      var focus = initialFocus;
      var checkForBlock = mode === "decorators-and-blocks";

      var isolated = false;
      if (!$isExtendableTextPointCaret(focus)) {
        for (var siblingCaret of focus) {
          checkForBlock = false;
          var origin = siblingCaret.origin;
          if ($isDecoratorNode(origin)) {
            if (origin.isIsolated()) {
              isolated = true;
              break;
            }
            focus = siblingCaret;
            if (isLineBoundary && origin.isInline()) {
              continue;
            }
          }
          break;
        }
        if (isolated) {
          return true;
        }
        if (checkForBlock) {
          for (var nextCaret of $extendCaretToRange(
            initialFocus,
          ).iterNodeCarets(alter === "extend" ? "shadowRoot" : "root")) {
            if ($isChildCaret(nextCaret)) {
              if (!nextCaret.origin.isInline()) {
                focus = nextCaret;
              }
            } else if ($isElementNode(nextCaret.origin)) {
              continue;
            } else if (
              $isDecoratorNode(nextCaret.origin) &&
              !nextCaret.origin.isInline()
            ) {
              focus = nextCaret;
            }
            break;
          }
        }
      }
      if (focus === initialFocus) {
        return false;
      }

      if (
        collapse &&
        !isLineBoundary &&
        $isDecoratorNode(focus.origin) &&
        focus.origin.isKeyboardSelectable()
      ) {
        var nodeSelection = $createNodeSelection();
        nodeSelection.add(focus.origin.getKey());
        $setSelection(nodeSelection);
        return true;
      }
      focus = $normalizeCaret(focus);
      if (collapse) {
        $setPointFromCaret(selection.anchor, focus);
      }
      $setPointFromCaret(selection.focus, focus);
      return checkForBlock || !isLineBoundary;
    }

    function $linkSiblings(writableParent, writablePrevious, writableNext) {
      var previousKey =
        writablePrevious === null ? null : writablePrevious.__key;
      var nextKey = writableNext === null ? null : writableNext.__key;
      if (writablePrevious === null) {
        writableParent.__first = nextKey;
      } else {
        writablePrevious.__next = nextKey;
      }
      if (writableNext === null) {
        writableParent.__last = previousKey;
      } else {
        writableNext.__prev = previousKey;
      }
    }

    function $recordNodeMove(node, parent) {
      var editor = getActiveEditor();
      if (editor._recordTextEdits) {
        $textEditLog(editor).push(["detach", node.__key, parent.__key]);
      }
      if (!editor._recordNodeMoves) {
        return;
      }
      var prevNodeMap = editor._editorState._nodeMap;
      if (prevNodeMap.has(node.__key)) {
        var editorState = getActiveEditorState();
        var movedNodes =
          editorState._movedNodes || (editorState._movedNodes = new WeakMap());
        var movedKeys = movedNodes.get(prevNodeMap);
        if (movedKeys === undefined) {
          movedKeys = new Set();
          movedNodes.set(prevNodeMap, movedKeys);
        }
        movedKeys.add(node.__key);
      }
    }

    function $insertNodeBetween(
      writableParent,
      writableNode,
      writablePrevious,
      writableNext,
    ) {
      var key = writableNode.__key;
      if (writablePrevious === null) {
        writableParent.__first = key;
      } else {
        writablePrevious.__next = key;
      }
      if (writableNext === null) {
        writableParent.__last = key;
      } else {
        writableNext.__prev = key;
      }
      writableNode.__prev =
        writablePrevious === null ? null : writablePrevious.__key;
      writableNode.__next = writableNext === null ? null : writableNext.__key;
      writableNode.__parent = writableParent.__key;
      var editor = getActiveEditor();
      if (editor._recordTextEdits) {
        $textEditLog(editor).push([
          "attach",
          key,
          writableParent.__key,
          writableNode.__prev,
          writableNode.__next,
          $isTextNode(writableNode) ? writableNode.__text : null,
        ]);
      }
    }

    function $detachNode(writableNode) {
      if (!($getSlotHostKey(writableNode) === null)) {
        formatDevErrorMessage(
          "$removeFromParent: node " +
            writableNode.__key +
            " is slotted into host " +
            String($getSlotHostKey(writableNode)) +
            "; a slotted node and a child are mutually exclusive. Remove it from its slot first.",
        );
      }
      var parent = writableNode.getParent();
      if (parent !== null) {
        var writableParent = parent.getWritable();
        $recordNodeMove(writableNode, writableParent);
        var previous = writableNode.getPreviousSibling();
        var next = writableNode.getNextSibling();
        $linkSiblings(
          writableParent,
          previous && previous.getWritable(),
          next && next.getWritable(),
        );
        writableNode.__prev = null;
        writableNode.__next = null;
        writableNode.__parent = null;
        writableParent.__size--;
      }
    }

    function $detachSiblingRange(writableParent, first, count, before) {
      var nodes = [];
      var node = first;
      for (var i = 0; i < count; i++) {
        if (!(node !== null)) {
          formatDevErrorMessage("splice: sibling not found");
        }
        var _next = node.getNextSibling();
        nodes.push(node.getWritable());
        node = _next;
      }
      var previous = before && before.getWritable();
      var next = node && node.getWritable();
      $linkSiblings(writableParent, previous, next);
      writableParent.__size -= nodes.length;
      return nodes.map(function (writable) {
        $recordNodeMove(writable, writableParent);
        writable.__prev = null;
        writable.__next = null;
        writable.__parent = null;
        return writable.__key;
      });
    }

    function $detachNodeWithSelection(node, selection) {
      var parent = selection && node.getParent();

      var index =
        selection && parent && $selectionTouchesElement(selection, parent)
          ? node.getIndexWithinParent()
          : -1;
      var points =
        selection && parent && index !== -1
          ? [selection.anchor, selection.focus].filter(function (point) {
              return (
                point.type === "element" &&
                point.key === parent.__key &&
                point.offset === index + 1
              );
            })
          : null;
      if (selection && parent && index !== -1) {
        selection.isBackward();
      }
      $detachNode(node);
      if (selection && parent && index !== -1) {
        $updateElementSelectionOnCreateDeleteNode(selection, parent, index, -1);
      }
      if (selection) {
        selection._cachedIsBackward = null;
      }
      return points;
    }

    function $insertSibling(origin, direction, node, restoreSelection) {
      errorOnReadOnly();
      var isNext = direction === "next";
      errorOnInsertTextNodeOnRoot(origin, node);
      var writableOrigin = origin.getWritable();
      var writableNode = node.getWritable();
      $errorOnSlotCycleChild(origin.getParentOrThrow(), writableNode);
      var currentSelection = $getSelection();
      var selection =
        restoreSelection && $isRangeSelection(currentSelection)
          ? currentSelection
          : null;
      var points = $detachNodeWithSelection(writableNode, selection);
      var parent = origin.getParentOrThrow().getWritable();

      var index =
        selection &&
        ((isNext && points !== null && points.length > 0) ||
          $selectionTouchesElement(selection, parent))
          ? origin.getIndexWithinParent() + (isNext ? 1 : 0)
          : -1;
      var sibling = isNext
        ? origin.getNextSibling()
        : origin.getPreviousSibling();
      var writableSibling = sibling && sibling.getWritable();
      $insertNodeBetween(
        parent,
        writableNode,
        isNext ? writableOrigin : writableSibling,
        isNext ? writableSibling : writableOrigin,
      );
      parent.__size++;
      if (selection && index !== -1) {
        $updateElementSelectionOnCreateDeleteNode(selection, parent, index);
        if (isNext && points !== null) {
          for (var point of points) {
            point.set(parent.__key, index + 1, "element");
          }
        }
      }
      return node;
    }

    function $selectAdjacentNode(caret, anchorOffset, focusOffset) {
      errorOnReadOnly();
      var origin = caret.origin,
        direction = caret.direction;
      var isNext = direction === "next";

      var slotHost = $getSlotHost(origin);
      if (slotHost !== null) {
        return isNext
          ? slotHost.selectNext(anchorOffset, focusOffset)
          : slotHost.selectPrevious(anchorOffset, focusOffset);
      }
      var sibling = caret.getNodeAtCaret();
      var parent = origin.getParentOrThrow();
      if (sibling === null) {
        return isNext ? parent.select() : parent.select(0, 0);
      }
      if ($isElementNode(sibling)) {
        return isNext ? sibling.select(0, 0) : sibling.select();
      }
      if ($isTextNode(sibling)) {
        return sibling.select(anchorOffset, focusOffset);
      }
      var index = sibling.getIndexWithinParent() + (isNext ? 0 : 1);
      return parent.select(index, index);
    }

    function $getAdjacentNodes(initialCaret) {
      return $collectSiblingNodes(
        initialCaret.getNodeAtCaret(),
        initialCaret.direction,
      );
    }

    function $collectSiblingNodes(start, direction) {
      var siblings = [];
      for (
        var node = start;
        node !== null;
        node =
          direction === "next"
            ? node.getNextSibling()
            : node.getPreviousSibling()
      ) {
        siblings.push(node);
      }
      return siblings;
    }

    var EMPTY_SLOTS = new Map();

    function $isSlotHost(node) {
      return $isElementNode(node) || $isDecoratorNode(node);
    }

    function $isSlotChild(node) {
      return $isElementNode(node) || $isDecoratorNode(node);
    }

    function $getSlotHostKey(node) {
      var latest = node.getLatest();
      return $isSlotChild(latest) ? latest.__slotHost : null;
    }

    function $getSlotHost(node) {
      var slotHostKey = $getSlotHostKey(node);
      if (slotHostKey === null) {
        return null;
      }
      var host = $getNodeByKey(slotHostKey);
      if (!($isElementNode(host) || $isDecoratorNode(host))) {
        formatDevErrorMessage(
          "slotHost must be an ElementNode or a DecoratorNode",
        );
      }
      return host;
    }

    function $getSlotNameWithinHost(slotChild) {
      var host = $getSlotHost(slotChild);
      if (host === null) {
        return null;
      }
      var childKey = slotChild.getLatest().__key;
      for (var _ref121 of $getSlotMap(host)) {
        var name = _ref121[0];
        var key = _ref121[1];
        if (key === childKey) {
          return name;
        }
      }
      return null;
    }

    function $getSlotFrame(node) {
      var current = node.getLatest();
      while (current !== null) {
        if ($getSlotHostKey(current) !== null) {
          return current;
        }
        current = current.getParent();
      }
      return null;
    }

    function $getSelectionSlotFrame(selection) {
      var _selection$getNodes$;
      if (selection === null) {
        return null;
      }
      var anchorNode = $isRangeSelection(selection)
        ? selection.anchor.getNode()
        : (_selection$getNodes$ = selection.getNodes()[0]) != null
          ? _selection$getNodes$
          : null;
      return anchorNode === null ? null : $getSlotFrame(anchorNode);
    }

    function $getSlotMap(node) {
      var latest = node.getLatest();
      return $isSlotHost(latest) && latest.__slots !== null
        ? latest.__slots
        : EMPTY_SLOTS;
    }

    function $getSlotNames(node) {
      return Array.from($getSlotMap(node).keys());
    }

    function $getSlot(node, name) {
      var key = $getSlotMap(node).get(name);
      return key === undefined ? null : $getNodeByKey(key);
    }
    var RESERVED_SLOT_NAMES = ["__proto__", "constructor", "prototype"];

    var SLOT_MAP_OWNER = Symbol("slotMapOwner");

    function $getWritableSlots(writableHost) {
      var slots = writableHost.__slots;
      if (slots === null || slots[SLOT_MAP_OWNER] !== writableHost) {
        slots = new Map(slots);
        slots[SLOT_MAP_OWNER] = writableHost;
        writableHost.__slots = slots;
      }
      return slots;
    }
    var slotRankCache = new WeakMap();
    var EMPTY_DECLARED_SLOTS = [];

    function getDeclaredSlots(klass) {
      for (var _ref123 of iterStaticNodeConfigChain(klass)) {
        var ownNodeConfig = _ref123.ownNodeConfig;
        var declared = ownNodeConfig && ownNodeConfig.slots;
        if (declared) {
          return declared;
        }
      }
      return EMPTY_DECLARED_SLOTS;
    }

    function $getSlotsTextContent(node) {
      var textContent = "";
      for (var key of $getSlotMap(node).values()) {
        var slot = $getNodeByKey(key);
        if (slot !== null) {
          textContent += slot.getTextContent();
        }
      }
      return textContent;
    }

    function $getSlotsTextContentSize(node) {
      var textContentSize = 0;
      for (var key of $getSlotMap(node).values()) {
        var slot = $getNodeByKey(key);
        if (slot !== null) {
          textContentSize += slot.getTextContentSize();
        }
      }
      return textContentSize;
    }

    function getDeclaredSlotRank(klass) {
      var rank = slotRankCache.get(klass);
      if (rank === undefined) {
        var declared = getDeclaredSlots(klass);
        var built = new Map();
        for (var name of declared) {
          if (!!RESERVED_SLOT_NAMES.includes(name)) {
            formatDevErrorMessage(
              "getDeclaredSlotRank: " +
                klass.name +
                ' declares reserved slot name "' +
                name +
                '"; __proto__, constructor, and prototype break the plain-object serialization of slots',
            );
          }
          if (!!built.has(name)) {
            formatDevErrorMessage(
              "getDeclaredSlotRank: " +
                klass.name +
                ' declares slot name "' +
                name +
                '" more than once; the canonical order would be ambiguous',
            );
          }
          built.set(name, built.size);
        }
        rank = built;
        slotRankCache.set(klass, rank);
      }
      return rank;
    }

    function compareSlotNames(a, b, rank) {
      var rankA = rank.get(a);
      var rankB = rank.get(b);
      if (rankA !== undefined) {
        return rankB !== undefined ? rankA - rankB : -1;
      }
      if (rankB !== undefined) {
        return 1;
      }
      return a < b ? -1 : a > b ? 1 : 0;
    }

    function $canonicalizeSlotOrder(host) {
      var slots = host.__slots;
      if (slots === null || slots.size < 2) {
        return;
      }
      var rank = getDeclaredSlotRank(host.constructor);
      var previous = null;
      var sorted = true;
      for (var name of slots.keys()) {
        if (previous !== null && compareSlotNames(previous, name, rank) > 0) {
          sorted = false;
          break;
        }
        previous = name;
      }
      if (sorted) {
        return;
      }
      var entries = Array.from(slots).sort(function (_ref124, _ref125) {
        var a = _ref124[0];
        var b = _ref125[0];
        return compareSlotNames(a, b, rank);
      });
      slots.clear();
      for (var _ref127 of entries) {
        var _name2 = _ref127[0];
        var key = _ref127[1];
        slots.set(_name2, key);
      }
    }

    function $setSlot(host, name, node) {
      if (
        !(
          name !== "__proto__" &&
          name !== "constructor" &&
          name !== "prototype"
        )
      ) {
        formatDevErrorMessage(
          '$setSlot: "' +
            name +
            '" is a reserved slot name; __proto__, constructor, and prototype break the plain-object serialization of slots',
        );
      }

      var latestHost = host.getLatest();
      if (
        latestHost.__slots !== null &&
        latestHost.__slots.get(name) === node.getLatest().__key
      ) {
        return latestHost;
      }
      if (
        !(($isElementNode(node) || $isDecoratorNode(node)) && !node.isInline())
      ) {
        formatDevErrorMessage(
          "$setSlot: node " +
            node.__key +
            " is not a valid slot value; a slot value must be a non-inline ElementNode or DecoratorNode (the slot link itself is the shadow boundary).",
        );
      }

      {
        if (!!$isSlotAncestorOrSelf(node, host)) {
          formatDevErrorMessage(
            "$setSlot: node " +
              node.__key +
              " cannot be slotted into " +
              host.__key +
              "; a node may not host itself or an ancestor reached through children or slot up-links \u2014 the slot up-link would form a cycle that loops isAttached/GC.",
          );
        }
      }
      var writableSelf = host.getWritable();
      var slots = $getWritableSlots(writableSelf);
      var previousKey = slots.get(name);
      if (previousKey !== undefined) {
        $detachSlottedNode(previousKey);
      }
      var writableNode = node.getWritable();

      var previousHost = $getSlotHost(writableNode);
      if (previousHost !== null) {
        var previousName = $getSlotNameWithinHost(writableNode);
        if (previousName !== null) {
          $getWritableSlots(previousHost.getWritable())["delete"](previousName);
        }
        writableNode.__slotHost = null;
      }

      $detachNode(writableNode);
      writableNode.__slotHost = writableSelf.__key;
      slots.set(name, writableNode.__key);
      $canonicalizeSlotOrder(writableSelf);
      $markSlotsUsed();
      return writableSelf;
    }

    function $removeSlot(host, name) {
      var writableSelf = host.getWritable();
      if (writableSelf.__slots === null) {
        return writableSelf;
      }
      var previousKey = writableSelf.__slots.get(name);
      if (previousKey !== undefined) {
        $detachSlottedNode(previousKey);
        $getWritableSlots(writableSelf)["delete"](name);
      }
      return writableSelf;
    }

    function $isSlotAncestorOrSelf(node, host) {
      var key = host.__key;
      while (key !== null) {
        if (key === node.__key) {
          return true;
        }
        var current = $getNodeByKey(key);
        if (current === null) {
          break;
        }
        key =
          current.__parent !== null
            ? current.__parent
            : $getSlotHostKey(current);
      }
      return false;
    }

    function $errorOnSlotCycleChild(parent, child) {
      if (!$getEditor()._slotsUsed) {
        return;
      }
      if (!!$isSlotAncestorOrSelf(child, parent)) {
        formatDevErrorMessage(
          "insert: node " +
            child.__key +
            " cannot become a child of " +
            parent.__key +
            "; the parent is reachable from the node through slot up-links, so the insertion would form a cycle that loops isAttached/GC.",
        );
      }
    }

    function $detachSlottedNode(slotKey) {
      var previous = $getNodeByKey(slotKey);
      if (previous === null) {
        return;
      }
      var writablePrevious = previous.getWritable();
      if (!$isSlotChild(writablePrevious)) {
        formatDevErrorMessage(
          "detach: slotted node " +
            slotKey +
            " must be an ElementNode or a DecoratorNode",
        );
      }
      writablePrevious.__slotHost = null;
      writablePrevious.remove();
    }

    var FLIP_DIRECTION = {
      next: "previous",
      previous: "next",
    };
    var _AbstractCaret4 = (function () {
      function AbstractCaret(origin) {
        this.origin = origin;
      }
      var _proto20 = AbstractCaret.prototype;
      _proto20[typeof Symbol === "function" ? Symbol.iterator : "@@iterator"] =
        function () {
          return makeStepwiseIterator({
            hasNext: $isSiblingCaret,
            initial: this.getAdjacentCaret(),
            map: function map(caret) {
              return caret;
            },
            step: function step(caret) {
              return caret.getAdjacentCaret();
            },
          });
        };
      _proto20.getAdjacentCaret = function getAdjacentCaret() {
        return $getSiblingCaret(this.getNodeAtCaret(), this.direction);
      };
      _proto20.getSiblingCaret = function getSiblingCaret() {
        return $getSiblingCaret(this.origin, this.direction);
      };
      _proto20.remove = function remove() {
        var node = this.getNodeAtCaret();
        if (node) {
          node.remove();
        }
        return this;
      };
      _proto20.replaceOrInsert = function replaceOrInsert(
        node,
        includeChildren,
      ) {
        var target = this.getNodeAtCaret();
        if (node.is(this.origin) || node.is(target));
        else if (target === null) {
          this.insert(node);
        } else {
          target.replace(node, includeChildren);
        }
        return this;
      };
      _proto20.splice = function splice(deleteCount, nodes, nodesDirection) {
        if (nodesDirection === void 0) {
          nodesDirection = "next";
        }
        var nodeIter =
          nodesDirection === this.direction
            ? nodes
            : Array.from(nodes).reverse();
        var caret = this;
        var parent = this.getParentAtCaret();
        var nodesToRemove = new Map();

        for (
          var removeCaret = caret.getAdjacentCaret();
          removeCaret !== null && nodesToRemove.size < deleteCount;
          removeCaret = removeCaret.getAdjacentCaret()
        ) {
          var writableNode = removeCaret.origin.getWritable();
          nodesToRemove.set(writableNode.getKey(), writableNode);
        }

        for (var node of nodeIter) {
          if (nodesToRemove.size > 0) {
            var target = caret.getNodeAtCaret();
            if (target) {
              nodesToRemove["delete"](target.getKey());
              nodesToRemove["delete"](node.getKey());
              if (target.is(node) || caret.origin.is(node));
              else {
                var nodeParent = node.getParent();
                if (nodeParent && nodeParent.is(parent)) {
                  node.remove();
                }
                target.replace(node);
              }
            } else {
              if (!(target !== null)) {
                formatDevErrorMessage(
                  "NodeCaret.splice: Underflow of expected nodesToRemove during splice (keys: " +
                    Array.from(nodesToRemove).join(" ") +
                    ")",
                );
              }
            }
          } else {
            caret.insert(node);
          }
          caret = $getSiblingCaret(node, this.direction);
        }
        for (var _node14 of nodesToRemove.values()) {
          _node14.remove();
        }
        return this;
      };
      return AbstractCaret;
    })();
    var _AbstractChildCaret3 = (function (_AbstractCaret) {
      function AbstractChildCaret() {
        var _this6;
        for (
          var _len7 = arguments.length, args = new Array(_len7), _key10 = 0;
          _key10 < _len7;
          _key10++
        ) {
          args[_key10] = arguments[_key10];
        }
        return (
          ((_this6 =
            _AbstractCaret.call.apply(_AbstractCaret, [this].concat(args)) ||
            this),
          (_this6.type = "child"),
          babelHelpers.assertThisInitialized(_this6)) ||
          babelHelpers.assertThisInitialized(_this6)
        );
      }
      babelHelpers.inheritsLoose(AbstractChildCaret, _AbstractCaret);
      var _proto21 = AbstractChildCaret.prototype;
      _proto21.getLatest = function getLatest() {
        var origin = this.origin.getLatest();
        return origin === this.origin
          ? this
          : $getChildCaret(origin, this.direction);
      };
      _proto21.getParentCaret = function getParentCaret(mode) {
        if (mode === void 0) {
          mode = "root";
        }
        return $getSiblingCaret(
          $filterByMode(this.getParentAtCaret(), mode),
          this.direction,
        );
      };
      _proto21.getFlipped = function getFlipped() {
        var dir = flipDirection(this.direction);
        return (
          $getSiblingCaret(this.getNodeAtCaret(), dir) ||
          $getChildCaret(this.origin, dir)
        );
      };
      _proto21.getParentAtCaret = function getParentAtCaret() {
        return this.origin;
      };
      _proto21.getChildCaret = function getChildCaret() {
        return this;
      };
      _proto21.isSameNodeCaret = function isSameNodeCaret(other) {
        return (
          other instanceof AbstractChildCaret &&
          this.direction === other.direction &&
          this.origin.is(other.origin)
        );
      };
      _proto21.isSamePointCaret = function isSamePointCaret(other) {
        return this.isSameNodeCaret(other);
      };
      return AbstractChildCaret;
    })(_AbstractCaret4);
    var _ChildCaretFirst = (function (_AbstractChildCaret) {
      function ChildCaretFirst() {
        var _this7;
        for (
          var _len8 = arguments.length, args = new Array(_len8), _key11 = 0;
          _key11 < _len8;
          _key11++
        ) {
          args[_key11] = arguments[_key11];
        }
        return (
          ((_this7 =
            _AbstractChildCaret.call.apply(
              _AbstractChildCaret,
              [this].concat(args),
            ) || this),
          (_this7.direction = "next"),
          babelHelpers.assertThisInitialized(_this7)) ||
          babelHelpers.assertThisInitialized(_this7)
        );
      }
      babelHelpers.inheritsLoose(ChildCaretFirst, _AbstractChildCaret);
      var _proto22 = ChildCaretFirst.prototype;
      _proto22.getNodeAtCaret = function getNodeAtCaret() {
        return this.origin.getFirstChild();
      };
      _proto22.insert = function insert(node) {
        this.origin.splice(0, 0, [node]);
        return this;
      };
      return ChildCaretFirst;
    })(_AbstractChildCaret3);
    var _ChildCaretLast = (function (_AbstractChildCaret2) {
      function ChildCaretLast() {
        var _this8;
        for (
          var _len9 = arguments.length, args = new Array(_len9), _key12 = 0;
          _key12 < _len9;
          _key12++
        ) {
          args[_key12] = arguments[_key12];
        }
        return (
          ((_this8 =
            _AbstractChildCaret2.call.apply(
              _AbstractChildCaret2,
              [this].concat(args),
            ) || this),
          (_this8.direction = "previous"),
          babelHelpers.assertThisInitialized(_this8)) ||
          babelHelpers.assertThisInitialized(_this8)
        );
      }
      babelHelpers.inheritsLoose(ChildCaretLast, _AbstractChildCaret2);
      var _proto23 = ChildCaretLast.prototype;
      _proto23.getNodeAtCaret = function getNodeAtCaret() {
        return this.origin.getLastChild();
      };
      _proto23.insert = function insert(node) {
        this.origin.splice(this.origin.getChildrenSize(), 0, [node]);
        return this;
      };
      return ChildCaretLast;
    })(_AbstractChildCaret3);

    var MODE_PREDICATE = {
      root: $isRootNode,
      shadowRoot: $isRootOrShadowRoot,
    };

    function flipDirection(direction) {
      return FLIP_DIRECTION[direction];
    }
    function $filterByMode(node, mode) {
      if (mode === void 0) {
        mode = "root";
      }
      if (node === null || MODE_PREDICATE[mode](node)) {
        return null;
      }

      return $getSlotHostKey(node) === null ? node : null;
    }
    var _AbstractSiblingCaret3 = (function (_AbstractCaret2) {
      function AbstractSiblingCaret() {
        var _this9;
        for (
          var _len0 = arguments.length, args = new Array(_len0), _key13 = 0;
          _key13 < _len0;
          _key13++
        ) {
          args[_key13] = arguments[_key13];
        }
        return (
          ((_this9 =
            _AbstractCaret2.call.apply(_AbstractCaret2, [this].concat(args)) ||
            this),
          (_this9.type = "sibling"),
          babelHelpers.assertThisInitialized(_this9)) ||
          babelHelpers.assertThisInitialized(_this9)
        );
      }
      babelHelpers.inheritsLoose(AbstractSiblingCaret, _AbstractCaret2);
      var _proto24 = AbstractSiblingCaret.prototype;
      _proto24.getLatest = function getLatest() {
        var origin = this.origin.getLatest();
        return origin === this.origin
          ? this
          : $getSiblingCaret(origin, this.direction);
      };
      _proto24.getSiblingCaret = function getSiblingCaret() {
        return this;
      };
      _proto24.getParentAtCaret = function getParentAtCaret() {
        return this.origin.getParent();
      };
      _proto24.getChildCaret = function getChildCaret() {
        return $isElementNode(this.origin)
          ? $getChildCaret(this.origin, this.direction)
          : null;
      };
      _proto24.getParentCaret = function getParentCaret(mode) {
        if (mode === void 0) {
          mode = "root";
        }
        return $getSiblingCaret(
          $filterByMode(this.getParentAtCaret(), mode),
          this.direction,
        );
      };
      _proto24.getFlipped = function getFlipped() {
        var dir = flipDirection(this.direction);
        return (
          $getSiblingCaret(this.getNodeAtCaret(), dir) ||
          $getChildCaret(this.origin.getParentOrThrow(), dir)
        );
      };
      _proto24.isSamePointCaret = function isSamePointCaret(other) {
        return (
          other instanceof AbstractSiblingCaret &&
          this.direction === other.direction &&
          this.origin.is(other.origin)
        );
      };
      _proto24.isSameNodeCaret = function isSameNodeCaret(other) {
        return (
          (other instanceof AbstractSiblingCaret ||
            other instanceof _AbstractTextPointCaret) &&
          this.direction === other.direction &&
          this.origin.is(other.origin)
        );
      };
      return AbstractSiblingCaret;
    })(_AbstractCaret4);
    var _AbstractTextPointCaret = (function (_AbstractCaret3) {
      function AbstractTextPointCaret(origin, offset) {
        var _this0;
        _this0 = _AbstractCaret3.call(this, origin) || this;
        _this0.type = "text";
        _this0.offset = offset;
        return _this0;
      }
      babelHelpers.inheritsLoose(AbstractTextPointCaret, _AbstractCaret3);
      var _proto25 = AbstractTextPointCaret.prototype;
      _proto25.getLatest = function getLatest() {
        var origin = this.origin.getLatest();
        return origin === this.origin
          ? this
          : $getTextPointCaret(origin, this.direction, this.offset);
      };
      _proto25.getParentAtCaret = function getParentAtCaret() {
        return this.origin.getParent();
      };
      _proto25.getChildCaret = function getChildCaret() {
        return null;
      };
      _proto25.getParentCaret = function getParentCaret(mode) {
        if (mode === void 0) {
          mode = "root";
        }
        return $getSiblingCaret(
          $filterByMode(this.getParentAtCaret(), mode),
          this.direction,
        );
      };
      _proto25.getFlipped = function getFlipped() {
        return $getTextPointCaret(
          this.origin,
          flipDirection(this.direction),
          this.offset,
        );
      };
      _proto25.isSamePointCaret = function isSamePointCaret(other) {
        return (
          other instanceof AbstractTextPointCaret &&
          this.direction === other.direction &&
          this.origin.is(other.origin) &&
          this.offset === other.offset
        );
      };
      _proto25.isSameNodeCaret = function isSameNodeCaret(other) {
        return (
          (other instanceof _AbstractSiblingCaret3 ||
            other instanceof AbstractTextPointCaret) &&
          this.direction === other.direction &&
          this.origin.is(other.origin)
        );
      };
      _proto25.getSiblingCaret = function getSiblingCaret() {
        return $getSiblingCaret(this.origin, this.direction);
      };
      return AbstractTextPointCaret;
    })(_AbstractCaret4);

    function $isTextPointCaret(caret) {
      return caret instanceof _AbstractTextPointCaret;
    }

    function $isNodeCaret(caret) {
      return caret instanceof _AbstractCaret4;
    }

    function $isSiblingCaret(caret) {
      return caret instanceof _AbstractSiblingCaret3;
    }

    function $isChildCaret(caret) {
      return caret instanceof _AbstractChildCaret3;
    }
    var _SiblingCaretNext = (function (_AbstractSiblingCaret) {
      function SiblingCaretNext() {
        var _this1;
        for (
          var _len1 = arguments.length, args = new Array(_len1), _key14 = 0;
          _key14 < _len1;
          _key14++
        ) {
          args[_key14] = arguments[_key14];
        }
        return (
          ((_this1 =
            _AbstractSiblingCaret.call.apply(
              _AbstractSiblingCaret,
              [this].concat(args),
            ) || this),
          (_this1.direction = "next"),
          babelHelpers.assertThisInitialized(_this1)) ||
          babelHelpers.assertThisInitialized(_this1)
        );
      }
      babelHelpers.inheritsLoose(SiblingCaretNext, _AbstractSiblingCaret);
      var _proto26 = SiblingCaretNext.prototype;
      _proto26.getNodeAtCaret = function getNodeAtCaret() {
        return this.origin.getNextSibling();
      };
      _proto26.insert = function insert(node) {
        this.origin.insertAfter(node);
        return this;
      };
      return SiblingCaretNext;
    })(_AbstractSiblingCaret3);
    var _SiblingCaretPrevious = (function (_AbstractSiblingCaret2) {
      function SiblingCaretPrevious() {
        var _this10;
        for (
          var _len10 = arguments.length, args = new Array(_len10), _key15 = 0;
          _key15 < _len10;
          _key15++
        ) {
          args[_key15] = arguments[_key15];
        }
        return (
          ((_this10 =
            _AbstractSiblingCaret2.call.apply(
              _AbstractSiblingCaret2,
              [this].concat(args),
            ) || this),
          (_this10.direction = "previous"),
          babelHelpers.assertThisInitialized(_this10)) ||
          babelHelpers.assertThisInitialized(_this10)
        );
      }
      babelHelpers.inheritsLoose(SiblingCaretPrevious, _AbstractSiblingCaret2);
      var _proto27 = SiblingCaretPrevious.prototype;
      _proto27.getNodeAtCaret = function getNodeAtCaret() {
        return this.origin.getPreviousSibling();
      };
      _proto27.insert = function insert(node) {
        this.origin.insertBefore(node);
        return this;
      };
      return SiblingCaretPrevious;
    })(_AbstractSiblingCaret3);
    var _TextPointCaretNext = (function (_AbstractTextPointCar) {
      function TextPointCaretNext() {
        var _this11;
        for (
          var _len11 = arguments.length, args = new Array(_len11), _key16 = 0;
          _key16 < _len11;
          _key16++
        ) {
          args[_key16] = arguments[_key16];
        }
        return (
          ((_this11 =
            _AbstractTextPointCar.call.apply(
              _AbstractTextPointCar,
              [this].concat(args),
            ) || this),
          (_this11.direction = "next"),
          babelHelpers.assertThisInitialized(_this11)) ||
          babelHelpers.assertThisInitialized(_this11)
        );
      }
      babelHelpers.inheritsLoose(TextPointCaretNext, _AbstractTextPointCar);
      var _proto28 = TextPointCaretNext.prototype;
      _proto28.getNodeAtCaret = function getNodeAtCaret() {
        return this.origin.getNextSibling();
      };
      _proto28.insert = function insert(node) {
        this.origin.insertAfter(node);
        return this;
      };
      return TextPointCaretNext;
    })(_AbstractTextPointCaret);
    var _TextPointCaretPrevious = (function (_AbstractTextPointCar2) {
      function TextPointCaretPrevious() {
        var _this12;
        for (
          var _len12 = arguments.length, args = new Array(_len12), _key17 = 0;
          _key17 < _len12;
          _key17++
        ) {
          args[_key17] = arguments[_key17];
        }
        return (
          ((_this12 =
            _AbstractTextPointCar2.call.apply(
              _AbstractTextPointCar2,
              [this].concat(args),
            ) || this),
          (_this12.direction = "previous"),
          babelHelpers.assertThisInitialized(_this12)) ||
          babelHelpers.assertThisInitialized(_this12)
        );
      }
      babelHelpers.inheritsLoose(
        TextPointCaretPrevious,
        _AbstractTextPointCar2,
      );
      var _proto29 = TextPointCaretPrevious.prototype;
      _proto29.getNodeAtCaret = function getNodeAtCaret() {
        return this.origin.getPreviousSibling();
      };
      _proto29.insert = function insert(node) {
        this.origin.insertBefore(node);
        return this;
      };
      return TextPointCaretPrevious;
    })(_AbstractTextPointCaret);

    var TEXT_CTOR = {
      next: _TextPointCaretNext,
      previous: _TextPointCaretPrevious,
    };
    var SIBLING_CTOR = {
      next: _SiblingCaretNext,
      previous: _SiblingCaretPrevious,
    };
    var CHILD_CTOR = {
      next: _ChildCaretFirst,
      previous: _ChildCaretLast,
    };

    function $getSiblingCaret(origin, direction) {
      return origin ? new SIBLING_CTOR[direction](origin) : null;
    }

    function $getTextPointCaret(origin, direction, offset) {
      return origin
        ? new TEXT_CTOR[direction](origin, $getTextNodeOffset(origin, offset))
        : null;
    }

    function $getTextNodeOffset(origin, offset, mode) {
      if (mode === void 0) {
        mode = "error";
      }
      var size = origin.getTextContentSize();
      var numericOffset =
        offset === "next" ? size : offset === "previous" ? 0 : offset;
      if (numericOffset < 0 || numericOffset > size) {
        if (!(mode === "clamp")) {
          formatDevErrorMessage(
            "$getTextNodeOffset: invalid offset " +
              String(offset) +
              " for size " +
              String(size) +
              " at key " +
              origin.getKey(),
          );
        }
        numericOffset = numericOffset < 0 ? 0 : size;
      }
      return numericOffset;
    }

    function $getTextPointCaretSlice(caret, distance) {
      return new _TextPointCaretSliceImpl(caret, distance);
    }

    function $getChildCaret(origin, direction) {
      return $isElementNode(origin) ? new CHILD_CTOR[direction](origin) : null;
    }

    function $getChildCaretOrSelf(caret) {
      return (caret && caret.getChildCaret()) || caret;
    }

    function $getAdjacentChildCaret(caret) {
      return caret && $getChildCaretOrSelf(caret.getAdjacentCaret());
    }
    var _CaretRangeImpl = (function () {
      function CaretRangeImpl(anchor, focus, direction) {
        this.type = "node-caret-range";
        this.anchor = anchor;
        this.focus = focus;
        this.direction = direction;
      }
      var _proto30 = CaretRangeImpl.prototype;
      _proto30.getLatest = function getLatest() {
        var anchor = this.anchor.getLatest();
        var focus = this.focus.getLatest();
        return anchor === this.anchor && focus === this.focus
          ? this
          : new CaretRangeImpl(anchor, focus, this.direction);
      };
      _proto30.isCollapsed = function isCollapsed() {
        return this.anchor.isSamePointCaret(this.focus);
      };
      _proto30.getTextSlices = function getTextSlices() {
        var anchor = this.anchor.getLatest();
        var focus = this.focus.getLatest();
        if (
          $isTextPointCaret(anchor) &&
          $isTextPointCaret(focus) &&
          anchor.isSameNodeCaret(focus)
        ) {
          return [
            $getTextPointCaretSlice(anchor, focus.offset - anchor.offset),
            null,
          ];
        }
        return [
          $isTextPointCaret(anchor)
            ? $getSliceFromTextPointCaret(anchor, "anchor")
            : null,
          $isTextPointCaret(focus)
            ? $getSliceFromTextPointCaret(focus, "focus")
            : null,
        ];
      };
      _proto30.iterNodeCarets = function iterNodeCarets(rootMode) {
        if (rootMode === void 0) {
          rootMode = "root";
        }
        var anchor = $isTextPointCaret(this.anchor)
          ? this.anchor.getSiblingCaret()
          : this.anchor.getLatest();
        var focus = this.focus.getLatest();
        var isTextFocus = $isTextPointCaret(focus);
        var step = function step(state) {
          return state.isSameNodeCaret(focus)
            ? null
            : $getAdjacentChildCaret(state) || state.getParentCaret(rootMode);
        };
        return makeStepwiseIterator({
          hasNext: function hasNext(state) {
            return (
              state !== null && !(isTextFocus && focus.isSameNodeCaret(state))
            );
          },
          initial: anchor.isSameNodeCaret(focus) ? null : step(anchor),
          map: function map(state) {
            return state;
          },
          step: step,
        });
      };
      _proto30[typeof Symbol === "function" ? Symbol.iterator : "@@iterator"] =
        function () {
          return this.iterNodeCarets("root");
        };
      return CaretRangeImpl;
    })();
    var _TextPointCaretSliceImpl = (function () {
      function TextPointCaretSliceImpl(caret, distance) {
        this.type = "slice";
        this.caret = caret;
        this.distance = distance;
      }
      var _proto31 = TextPointCaretSliceImpl.prototype;
      _proto31.getSliceIndices = function getSliceIndices() {
        var distance = this.distance,
          offset = this.caret.offset;
        var offsetB = offset + distance;
        return offsetB < offset ? [offsetB, offset] : [offset, offsetB];
      };
      _proto31.getTextContent = function getTextContent() {
        var _this$getSliceIndices = this.getSliceIndices(),
          startIndex = _this$getSliceIndices[0],
          endIndex = _this$getSliceIndices[1];
        return this.caret.origin.getTextContent().slice(startIndex, endIndex);
      };
      _proto31.getTextContentSize = function getTextContentSize() {
        return Math.abs(this.distance);
      };
      _proto31.removeTextSlice = function removeTextSlice() {
        var _this$caret = this.caret,
          origin = _this$caret.origin,
          direction = _this$caret.direction;
        var _this$getSliceIndices2 = this.getSliceIndices(),
          indexStart = _this$getSliceIndices2[0],
          indexEnd = _this$getSliceIndices2[1];
        return $getTextPointCaret(
          $setTextContentSpliced(origin, indexStart, indexEnd - indexStart, ""),
          direction,
          indexStart,
        );
      };
      return TextPointCaretSliceImpl;
    })();

    function $getSliceFromTextPointCaret(caret, anchorOrFocus) {
      var direction = caret.direction,
        origin = caret.origin;
      var offsetB = $getTextNodeOffset(
        origin,
        anchorOrFocus === "focus" ? flipDirection(direction) : direction,
      );
      return $getTextPointCaretSlice(caret, offsetB - caret.offset);
    }

    function $isTextPointCaretSlice(caretOrSlice) {
      return caretOrSlice instanceof _TextPointCaretSliceImpl;
    }

    function $getCaretInDirection(caret, direction) {
      return caret.direction === direction ? caret : caret.getFlipped();
    }

    function $extendCaretToRange(anchor) {
      return $getCaretRange(
        anchor,
        $getCaretInDirection(
          $getChildCaret($getRoot(), flipDirection(anchor.direction)),
          anchor.direction,
        ),
      );
    }

    function $getCollapsedCaretRange(anchor) {
      return $getCaretRange(anchor, anchor);
    }

    function $getCaretRange(anchor, focus) {
      if (!(anchor.direction === focus.direction)) {
        formatDevErrorMessage(
          "$getCaretRange: anchor and focus must be in the same direction",
        );
      }
      return new _CaretRangeImpl(anchor, focus, anchor.direction);
    }

    function makeStepwiseIterator(config) {
      var _ref128;
      var initial = config.initial,
        hasNext = config.hasNext,
        step = config.step,
        map = config.map;
      var state = initial;
      return (
        (_ref128 = {}),
        (_ref128[
          typeof Symbol === "function" ? Symbol.iterator : "@@iterator"
        ] = function () {
          return this;
        }),
        (_ref128.next = function next() {
          if (!hasNext(state)) {
            return {
              done: true,
              value: undefined,
            };
          }
          var rval = {
            done: false,
            value: map(state),
          };
          state = step(state);
          return rval;
        }),
        _ref128
      );
    }
    function compareNumber(a, b) {
      return Math.sign(a - b);
    }

    function $comparePointCaretNext(a, b) {
      var compare = $getCommonAncestor(a.origin, b.origin);
      if (!(compare !== null)) {
        formatDevErrorMessage(
          "$comparePointCaretNext: a (key " +
            a.origin.getKey() +
            ") and b (key " +
            b.origin.getKey() +
            ") do not have a common ancestor",
        );
      }
      switch (compare.type) {
        case "same": {
          return $compareSameOriginCarets(a, b);
        }
        case "ancestor": {
          return a.type === "child" ? -1 : 1;
        }
        case "descendant": {
          return b.type === "child" ? 1 : -1;
        }
        case "branch": {
          return $getCommonAncestorResultBranchOrder(compare);
        }
      }
    }

    function $getCommonAncestorAcrossSlots(a, b) {
      var aPath = new Map();
      for (
        var child = null, node = a.getLatest();
        node !== null;
        child = node, node = $getParentAcrossSlots(node)
      ) {
        aPath.set(node.getKey(), child);
      }
      for (
        var _child2 = null, _node15 = b.getLatest();
        _node15 !== null;
        _child2 = _node15, _node15 = $getParentAcrossSlots(_node15)
      ) {
        var aChild = aPath.get(_node15.getKey());
        if (aChild === undefined) {
          continue;
        }
        if (aChild === null) {
          if (_child2 === null) {
            return {
              commonAncestor: a.getLatest(),
              type: "same",
            };
          }

          var link = $getLinkTo(_child2, a);
          if (link !== null) {
            var commonAncestor = link[0],
              bSlot = link[1];
            return bSlot === null
              ? {
                  commonAncestor: commonAncestor,
                  type: "ancestor",
                }
              : {
                  b: _child2,
                  bSlot: bSlot,
                  commonAncestor: commonAncestor,
                  type: "slot-ancestor",
                };
          }
        } else if (_child2 === null) {
          var _link = $getLinkTo(aChild, b);
          if (_link !== null) {
            var _commonAncestor = _link[0],
              aSlot = _link[1];
            return aSlot === null
              ? {
                  commonAncestor: _commonAncestor,
                  type: "descendant",
                }
              : {
                  a: aChild,
                  aSlot: aSlot,
                  commonAncestor: _commonAncestor,
                  type: "slot-descendant",
                };
          }
        } else {
          var aParent = aChild.getParent();
          var bParent = _child2.getParent();
          if (aParent !== null && bParent !== null) {
            return {
              a: aChild,
              b: _child2,
              commonAncestor: aParent,
              type: "branch",
            };
          }
          var host = aParent || bParent || $getSlotHost(aChild);
          if (host !== null) {
            return {
              a: aChild,
              aSlot: aParent ? null : $getSlotNameWithinHost(aChild),
              b: _child2,
              bSlot: bParent ? null : $getSlotNameWithinHost(_child2),
              commonAncestor: host,
              type: "slot-branch",
            };
          }
        }

        {
          formatDevErrorMessage(
            "$getCommonAncestorAcrossSlots: no parent or slot link from " +
              (aChild || _child2 || _node15).getKey() +
              " to " +
              _node15.getKey(),
          );
        }
        break;
      }
      return null;
    }

    function $getLinkTo(child, target) {
      var parent = child.getParent();
      if (parent !== null) {
        return $isSameNode(target, parent) ? [parent, null] : null;
      }
      var host = $getSlotHost(child);
      var name = $getSlotNameWithinHost(child);
      return host !== null && name !== null && $isSameNode(target, host)
        ? [host, name]
        : null;
    }
    function $getParentAcrossSlots(node) {
      return node.getParent() || $getSlotHost(node);
    }

    function $comparePointCaretNextAcrossSlots(a, b) {
      var compare = $getCommonAncestorAcrossSlots(a.origin, b.origin);
      if (compare === null) {
        return null;
      }
      switch (compare.type) {
        case "same":
          return $compareSameOriginCarets(a, b);
        case "ancestor":
          return a.type === "child" ? -1 : 1;
        case "descendant":
          return b.type === "child" ? 1 : -1;
        case "branch":
          return $getCommonAncestorResultBranchOrder(compare);
        case "slot-ancestor":
          return 1;
        case "slot-descendant":
          return -1;
        case "slot-branch": {
          var aSlot = compare.aSlot,
            bSlot = compare.bSlot;
          if (aSlot !== null && bSlot !== null) {
            for (var name of $getSlotMap(compare.commonAncestor).keys()) {
              if (name === aSlot || name === bSlot) {
                return name === aSlot ? -1 : 1;
              }
            }
          }

          return aSlot !== null ? -1 : 1;
        }
      }
    }

    function $compareSameOriginCarets(a, b) {
      var aIsText = a.type === "text";
      var bIsText = b.type === "text";
      return aIsText && bIsText
        ? compareNumber(a.offset, b.offset)
        : a.type === b.type
          ? 0
          : aIsText
            ? -1
            : bIsText
              ? 1
              : a.type === "child"
                ? -1
                : 1;
    }

    function $getCommonAncestorResultBranchOrder(compare) {
      var a = compare.a,
        b = compare.b;
      var aKey = a.__key;
      var bKey = b.__key;
      var na = a;
      var nb = b;
      for (; na && nb; na = na.getNextSibling(), nb = nb.getNextSibling()) {
        if (na.__key === bKey) {
          return -1;
        } else if (nb.__key === aKey) {
          return 1;
        }
      }
      return na === null ? 1 : -1;
    }

    function $isSameNode(reference, other) {
      return other.is(reference);
    }
    function $initialElementTuple(node) {
      return $isElementNode(node)
        ? [node.getLatest(), null]
        : [node.getParent(), node.getLatest()];
    }

    function $getCommonAncestor(a, b) {
      if (a.is(b)) {
        return {
          commonAncestor: a,
          type: "same",
        };
      }

      var aMap = new Map();
      for (
        var _$initialElementTuple = $initialElementTuple(a),
          parent = _$initialElementTuple[0],
          child = _$initialElementTuple[1];
        parent;
        child = parent, parent = parent.getParent()
      ) {
        aMap.set(parent, child);
      }
      for (
        var _$initialElementTuple2 = $initialElementTuple(b),
          _parent4 = _$initialElementTuple2[0],
          _child3 = _$initialElementTuple2[1];
        _parent4;
        _child3 = _parent4, _parent4 = _parent4.getParent()
      ) {
        var aChild = aMap.get(_parent4);
        if (aChild === undefined);
        else if (aChild === null) {
          if (!$isSameNode(a, _parent4)) {
            formatDevErrorMessage("$originComparison: ancestor logic error");
          }
          return {
            commonAncestor: _parent4,
            type: "ancestor",
          };
        } else if (_child3 === null) {
          if (!$isSameNode(b, _parent4)) {
            formatDevErrorMessage("$originComparison: descendant logic error");
          }
          return {
            commonAncestor: _parent4,
            type: "descendant",
          };
        } else {
          if (
            !(
              ($isElementNode(aChild) || $isSameNode(a, aChild)) &&
              ($isElementNode(_child3) || $isSameNode(b, _child3)) &&
              _parent4.is(aChild.getParent()) &&
              _parent4.is(_child3.getParent())
            )
          ) {
            formatDevErrorMessage("$originComparison: branch logic error");
          }
          return {
            a: aChild,
            b: _child3,
            commonAncestor: _parent4,
            type: "branch",
          };
        }
      }
      return null;
    }
    var _LexicalWarning = (function (_Error) {
      function LexicalWarning(code, message, data) {
        var _this13;
        _this13 = _Error.call(this, message) || this;
        _this13.name = "LexicalWarning";
        _this13.code = code;
        _this13.data = data;
        return _this13;
      }
      babelHelpers.inheritsLoose(LexicalWarning, _Error);
      return LexicalWarning;
    })(babelHelpers.wrapNativeSuper(Error));

    function defineExtension(extension) {
      return extension;
    }

    function configExtension() {
      for (
        var _len13 = arguments.length, args = new Array(_len13), _key18 = 0;
        _key18 < _len13;
        _key18++
      ) {
        args[_key18] = arguments[_key18];
      }
      return args;
    }

    function declarePeerDependency() {
      for (
        var _len14 = arguments.length, args = new Array(_len14), _key19 = 0;
        _key19 < _len14;
        _key19++
      ) {
        args[_key19] = arguments[_key19];
      }
      return args;
    }

    function safeCast(value) {
      return value;
    }

    function shallowMergeConfig(config, overrides) {
      if (!overrides || config === overrides) {
        return config;
      }
      for (var k in overrides) {
        if (config[k] !== overrides[k]) {
          return babelHelpers["extends"]({}, config, overrides);
        }
      }
      return config;
    }

    function normalizeClassNames() {
      var rval = [];
      for (
        var _len15 = arguments.length,
          classNames = new Array(_len15),
          _key20 = 0;
        _key20 < _len15;
        _key20++
      ) {
        classNames[_key20] = arguments[_key20];
      }
      for (var className of classNames) {
        if (className && typeof className === "string") {
          for (var _ref130 of className.matchAll(/\S+/g)) {
            var s = _ref130[0];
            rval.push(s);
          }
        }
      }
      return rval;
    }

    function addClassNamesToElement(element) {
      for (
        var _len16 = arguments.length,
          classNames = new Array(_len16 > 1 ? _len16 - 1 : 0),
          _key21 = 1;
        _key21 < _len16;
        _key21++
      ) {
        classNames[_key21 - 1] = arguments[_key21];
      }
      var classesToAdd = normalizeClassNames.apply(
        void 0,
        Array.from(classNames),
      );
      if (classesToAdd.length > 0) {
        var _element$classList2;
        (_element$classList2 = element.classList).add.apply(
          _element$classList2,
          Array.from(classesToAdd),
        );
      }
    }

    function removeClassNamesFromElement(element) {
      for (
        var _len17 = arguments.length,
          classNames = new Array(_len17 > 1 ? _len17 - 1 : 0),
          _key22 = 1;
        _key22 < _len17;
        _key22++
      ) {
        classNames[_key22 - 1] = arguments[_key22];
      }
      var classesToRemove = normalizeClassNames.apply(
        void 0,
        Array.from(classNames),
      );
      if (classesToRemove.length > 0) {
        var _element$classList3;
        (_element$classList3 = element.classList).remove.apply(
          _element$classList3,
          Array.from(classesToRemove),
        );
      }
    }

    exports.$addUpdateTag = $addUpdateTag;
    exports.$appendAll = $appendAll;
    exports.$applyNodeReplacement = $applyNodeReplacement;
    exports.$assumeActiveEditor = $assumeActiveEditor;
    exports.$caretFromPoint = $caretFromPoint;
    exports.$caretRangeFromSelection = $caretRangeFromSelection;
    exports.$cloneWithProperties = $cloneWithProperties;
    exports.$cloneWithPropertiesEphemeral = $cloneWithPropertiesEphemeral;
    exports.$comparePointCaretNext = $comparePointCaretNext;
    exports.$copyNode = $copyNode;
    exports.$create = $create;
    exports.$createChildrenArray = $createChildrenArray;
    exports.$createLineBreakNode = $createLineBreakNode;
    exports.$createNodeSelection = $createNodeSelection;
    exports.$createParagraphNode = $createParagraphNode;
    exports.$createPoint = $createPoint;
    exports.$createRangeSelection = $createRangeSelection;
    exports.$createRangeSelectionFromDom = $createRangeSelectionFromDom;
    exports.$createTabNode = $createTabNode;
    exports.$createTextNode = $createTextNode;
    exports.$deepCopy = $deepCopy;
    exports.$exportNodeJSON = $exportNodeJSON;
    exports.$extendCaretToRange = $extendCaretToRange;
    exports.$findMatchingParent = $findMatchingParent;
    exports.$flushSyncAfterUpdate = $flushSyncAfterUpdate;
    exports.$formatText = $formatText;
    exports.$fullReconcile = $fullReconcile;
    exports.$generateNodesFromRawText = $generateNodesFromRawText;
    exports.$getAdjacentChildCaret = $getAdjacentChildCaret;
    exports.$getAdjacentNode = $getAdjacentNode;
    exports.$getAdjacentSiblingOrParentSiblingCaret =
      $getAdjacentSiblingOrParentSiblingCaret;
    exports.$getCaretInDirection = $getCaretInDirection;
    exports.$getCaretRange = $getCaretRange;
    exports.$getCaretRangeInDirection = $getCaretRangeInDirection;
    exports.$getCharacterOffsets = $getCharacterOffsets;
    exports.$getChildCaret = $getChildCaret;
    exports.$getChildCaretAtIndex = $getChildCaretAtIndex;
    exports.$getChildCaretOrSelf = $getChildCaretOrSelf;
    exports.$getCollapsedCaretRange = $getCollapsedCaretRange;
    exports.$getCommonAncestor = $getCommonAncestor;
    exports.$getCommonAncestorResultBranchOrder =
      $getCommonAncestorResultBranchOrder;
    exports.$getDOMSlot = $getDOMSlot;
    exports.$getDOMTextNode = $getDOMTextNode;
    exports.$getDocument = $getDocument;
    exports.$getEditor = $getEditor;
    exports.$getEditorDOMRenderConfig = $getEditorDOMRenderConfig;
    exports.$getElementAndOffsetForPoint = $getElementAndOffsetForPoint;
    exports.$getNearestNodeFromDOMNode = $getNearestNodeFromDOMNode;
    exports.$getNearestRootOrShadowRoot = $getNearestRootOrShadowRoot;
    exports.$getNodeByKey = $getNodeByKey;
    exports.$getNodeByKeyOrThrow = $getNodeByKeyOrThrow;
    exports.$getNodeFromDOMNode = $getNodeFromDOMNode;
    exports.$getPreviousSelection = $getPreviousSelection;
    exports.$getRoot = $getRoot;
    exports.$getSelection = $getSelection;
    exports.$getSelectionSlotFrame = $getSelectionSlotFrame;
    exports.$getSiblingCaret = $getSiblingCaret;
    exports.$getSlot = $getSlot;
    exports.$getSlotFrame = $getSlotFrame;
    exports.$getSlotHost = $getSlotHost;
    exports.$getSlotNameWithinHost = $getSlotNameWithinHost;
    exports.$getSlotNames = $getSlotNames;
    exports.$getState = $getState;
    exports.$getStateChange = $getStateChange;
    exports.$getTextContent = $getTextContent;
    exports.$getTextNodeOffset = $getTextNodeOffset;
    exports.$getTextPointCaret = $getTextPointCaret;
    exports.$getTextPointCaretSlice = $getTextPointCaretSlice;
    exports.$getTextPointCaretSliceForNode = $getTextPointCaretSliceForNode;
    exports.$getWritableNodeState = $getWritableNodeState;
    exports.$hasAncestor = $hasAncestor;
    exports.$hasUpdateTag = $hasUpdateTag;
    exports.$insertNodeToNearestRootAtCaret = $insertNodeToNearestRootAtCaret;
    exports.$insertNodes = $insertNodes;
    exports.$isBlockContainer = $isBlockContainer;
    exports.$isBlockElementNode = $isBlockElementNode;
    exports.$isBlockFullySelected = $isBlockFullySelected;
    exports.$isChildCaret = $isChildCaret;
    exports.$isCompactExport = $isCompactExport;
    exports.$isDecoratorNode = $isDecoratorNode;
    exports.$isEditorState = $isEditorState;
    exports.$isElementDOMSlot = $isElementDOMSlot;
    exports.$isElementNode = $isElementNode;
    exports.$isEventFromEmbeddedInput = $isEventFromEmbeddedInput;
    exports.$isExtendableTextPointCaret = $isExtendableTextPointCaret;
    exports.$isInlineElementOrDecoratorNode = $isInlineElementOrDecoratorNode;
    exports.$isInlineFormattable = $isInlineFormattable;
    exports.$isLeafNode = $isLeafNode;
    exports.$isLexicalNode = $isLexicalNode;
    exports.$isLineBreakNode = $isLineBreakNode;
    exports.$isNodeCaret = $isNodeCaret;
    exports.$isNodeSelection = $isNodeSelection;
    exports.$isParagraphNode = $isParagraphNode;
    exports.$isRangeSelection = $isRangeSelection;
    exports.$isRootNode = $isRootNode;
    exports.$isRootOrShadowRoot = $isRootOrShadowRoot;
    exports.$isSelectionCapturedInDecoratorInput =
      $isSelectionCapturedInDecoratorInput;
    exports.$isShadowRootNode = $isShadowRootNode;
    exports.$isSiblingCaret = $isSiblingCaret;
    exports.$isSlotChild = $isSlotChild;
    exports.$isSlotHost = $isSlotHost;
    exports.$isTabNode = $isTabNode;
    exports.$isTextNode = $isTextNode;
    exports.$isTextPointCaret = $isTextPointCaret;
    exports.$isTextPointCaretSlice = $isTextPointCaretSlice;
    exports.$isTokenOrSegmented = $isTokenOrSegmented;
    exports.$isTokenOrTab = $isTokenOrTab;
    exports.$markSlotEditable = $markSlotEditable;
    exports.$needsBlockCursorBeside = $needsBlockCursorBeside;
    exports.$nodesOfType = $nodesOfType;
    exports.$normalizeCaret = $normalizeCaret;
    exports.$normalizeSelection__EXPERIMENTAL = $normalizeSelection;
    exports.$onUpdate = $onUpdate;
    exports.$parseSerializedNode = $parseSerializedNode;
    exports.$removeFromParent = $removeFromParent;
    exports.$removeSlot = $removeSlot;
    exports.$removeTextFromCaretRange = $removeTextFromCaretRange;
    exports.$rewindSiblingCaret = $rewindSiblingCaret;
    exports.$selectAll = $selectAll;
    exports.$setCompositionKey = $setCompositionKey;
    exports.$setDirectionFromDOM = $setDirectionFromDOM;
    exports.$setFormatFromDOM = $setFormatFromDOM;
    exports.$setPointFromCaret = $setPointFromCaret;
    exports.$setSelection = $setSelection;
    exports.$setSelectionFromCaretRange = $setSelectionFromCaretRange;
    exports.$setSlot = $setSlot;
    exports.$setState = $setState;
    exports.$setTextFormat = $setTextFormat;
    exports.$splitAtPointCaretNext = $splitAtPointCaretNext;
    exports.$splitNode = $splitNode;
    exports.$splitTextPointCaretSlice = $splitTextPointCaretSlice;
    exports.$updateDOMSelection = $updateDOMSelection;
    exports.$updateRangeSelectionFromCaretRange =
      $updateRangeSelectionFromCaretRange;
    exports.$withCompactExport = $withCompactExport;
    exports.ArtificialNode__DO_NOT_USE = _ArtificialNode__DO_NOT_USE;
    exports.BEFORE_INPUT_COMMAND = BEFORE_INPUT_COMMAND;
    exports.BLUR_COMMAND = BLUR_COMMAND;
    exports.CAN_REDO_COMMAND = CAN_REDO_COMMAND;
    exports.CAN_UNDO_COMMAND = CAN_UNDO_COMMAND;
    exports.CAN_USE_BEFORE_INPUT = CAN_USE_BEFORE_INPUT;
    exports.CAN_USE_DOM = CAN_USE_DOM;
    exports.CLEAR_EDITOR_COMMAND = CLEAR_EDITOR_COMMAND;
    exports.CLEAR_HISTORY_COMMAND = CLEAR_HISTORY_COMMAND;
    exports.CLICK_COMMAND = CLICK_COMMAND;
    exports.COLLABORATION_TAG = COLLABORATION_TAG;
    exports.COMMAND_PRIORITY_BEFORE_CRITICAL = COMMAND_PRIORITY_BEFORE_CRITICAL;
    exports.COMMAND_PRIORITY_BEFORE_EDITOR = COMMAND_PRIORITY_BEFORE_EDITOR;
    exports.COMMAND_PRIORITY_BEFORE_HIGH = COMMAND_PRIORITY_BEFORE_HIGH;
    exports.COMMAND_PRIORITY_BEFORE_LOW = COMMAND_PRIORITY_BEFORE_LOW;
    exports.COMMAND_PRIORITY_BEFORE_NORMAL = COMMAND_PRIORITY_BEFORE_NORMAL;
    exports.COMMAND_PRIORITY_CRITICAL = COMMAND_PRIORITY_CRITICAL;
    exports.COMMAND_PRIORITY_EDITOR = COMMAND_PRIORITY_EDITOR;
    exports.COMMAND_PRIORITY_HIGH = COMMAND_PRIORITY_HIGH;
    exports.COMMAND_PRIORITY_LOW = COMMAND_PRIORITY_LOW;
    exports.COMMAND_PRIORITY_NORMAL = COMMAND_PRIORITY_NORMAL;
    exports.COMPOSITION_END_COMMAND = COMPOSITION_END_COMMAND;
    exports.COMPOSITION_END_TAG = COMPOSITION_END_TAG;
    exports.COMPOSITION_START_COMMAND = COMPOSITION_START_COMMAND;
    exports.COMPOSITION_START_TAG = COMPOSITION_START_TAG;
    exports.CONTROLLED_TEXT_INSERTION_COMMAND =
      CONTROLLED_TEXT_INSERTION_COMMAND;
    exports.CONTROL_OR_ALT = CONTROL_OR_ALT;
    exports.CONTROL_OR_META = CONTROL_OR_META;
    exports.CONTROL_OR_OTHER_KEY = CONTROL_OR_OTHER_KEY;
    exports.COPY_COMMAND = COPY_COMMAND;
    exports.CUT_COMMAND = CUT_COMMAND;
    exports.CUT_TAG = CUT_TAG;
    exports.DEFAULT_EDITOR_DOM_CONFIG = DEFAULT_EDITOR_DOM_CONFIG;
    exports.DEFER_COMPOSITION_MERGE_TAG = DEFER_COMPOSITION_MERGE_TAG;
    exports.DELETE_CHARACTER_COMMAND = DELETE_CHARACTER_COMMAND;
    exports.DELETE_LINE_COMMAND = DELETE_LINE_COMMAND;
    exports.DELETE_WORD_COMMAND = DELETE_WORD_COMMAND;
    exports.DRAGEND_COMMAND = DRAGEND_COMMAND;
    exports.DRAGOVER_COMMAND = DRAGOVER_COMMAND;
    exports.DRAGSTART_COMMAND = DRAGSTART_COMMAND;
    exports.DROP_COMMAND = DROP_COMMAND;
    exports.DecoratorNode = _DecoratorNode;
    exports.ElementNode = _ElementNode4;
    exports.FOCUS_COMMAND = FOCUS_COMMAND;
    exports.FORMAT_ELEMENT_COMMAND = FORMAT_ELEMENT_COMMAND;
    exports.FORMAT_TEXT_COMMAND = FORMAT_TEXT_COMMAND;
    exports.HISTORIC_TAG = HISTORIC_TAG;
    exports.HISTORY_MERGE_TAG = HISTORY_MERGE_TAG;
    exports.HISTORY_PUSH_TAG = HISTORY_PUSH_TAG;
    exports.INDENT_CONTENT_COMMAND = INDENT_CONTENT_COMMAND;
    exports.INPUT_COMMAND = INPUT_COMMAND;
    exports.INSERT_LINE_BREAK_COMMAND = INSERT_LINE_BREAK_COMMAND;
    exports.INSERT_PARAGRAPH_COMMAND = INSERT_PARAGRAPH_COMMAND;
    exports.INSERT_TAB_COMMAND = INSERT_TAB_COMMAND;
    exports.INTERNAL_$expandSelectionToWholeDocument =
      INTERNAL_$expandSelectionToWholeDocument;
    exports.INTERNAL_$isBlock = INTERNAL_$isBlock;
    exports.INTERNAL_$normalizeNodeStructure = INTERNAL_$normalizeNodeStructure;
    exports.INTERNAL_$recordTextMove = INTERNAL_$recordTextMove;
    exports.INTERNAL_$recordTextRetype = INTERNAL_$recordTextRetype;
    exports.INTERNAL_$withExportMemo = INTERNAL_$withExportMemo;
    exports.INTERNAL_getActiveEditorState = INTERNAL_getActiveEditorState;
    exports.INTERNAL_isInlineContent = INTERNAL_isInlineContent;
    exports.INTERNAL_isNodeStructureEnforced = INTERNAL_isNodeStructureEnforced;
    exports.INTERNAL_registerNodeStructure = INTERNAL_registerNodeStructure;
    exports.IS_ALL_FORMATTING = IS_ALL_FORMATTING;
    exports.IS_ANDROID = IS_ANDROID;
    exports.IS_ANDROID_CHROME = IS_ANDROID_CHROME;
    exports.IS_APPLE = IS_APPLE;
    exports.IS_APPLE_WEBKIT = IS_APPLE_WEBKIT;
    exports.IS_BOLD = IS_BOLD;
    exports.IS_CHROME = IS_CHROME;
    exports.IS_CODE = IS_CODE;
    exports.IS_FIREFOX = IS_FIREFOX;
    exports.IS_HIGHLIGHT = IS_HIGHLIGHT;
    exports.IS_IOS = IS_IOS;
    exports.IS_ITALIC = IS_ITALIC;
    exports.IS_SAFARI = IS_SAFARI;
    exports.IS_STRIKETHROUGH = IS_STRIKETHROUGH;
    exports.IS_SUBSCRIPT = IS_SUBSCRIPT;
    exports.IS_SUPERSCRIPT = IS_SUPERSCRIPT;
    exports.IS_UNDERLINE = IS_UNDERLINE;
    exports.KEY_ARROW_DOWN_COMMAND = KEY_ARROW_DOWN_COMMAND;
    exports.KEY_ARROW_LEFT_COMMAND = KEY_ARROW_LEFT_COMMAND;
    exports.KEY_ARROW_RIGHT_COMMAND = KEY_ARROW_RIGHT_COMMAND;
    exports.KEY_ARROW_UP_COMMAND = KEY_ARROW_UP_COMMAND;
    exports.KEY_BACKSPACE_COMMAND = KEY_BACKSPACE_COMMAND;
    exports.KEY_DELETE_COMMAND = KEY_DELETE_COMMAND;
    exports.KEY_DOWN_COMMAND = KEY_DOWN_COMMAND;
    exports.KEY_ENTER_COMMAND = KEY_ENTER_COMMAND;
    exports.KEY_ESCAPE_COMMAND = KEY_ESCAPE_COMMAND;
    exports.KEY_MODIFIER_COMMAND = KEY_MODIFIER_COMMAND;
    exports.KEY_SPACE_COMMAND = KEY_SPACE_COMMAND;
    exports.KEY_TAB_COMMAND = KEY_TAB_COMMAND;
    exports.LexicalWarning = _LexicalWarning;
    exports.LineBreakNode = _LineBreakNode;
    exports.MOVE_TO_END = MOVE_TO_END;
    exports.MOVE_TO_START = MOVE_TO_START;
    exports.NODE_STATE_DIRECT = NODE_STATE_DIRECT;
    exports.NODE_STATE_KEY = NODE_STATE_KEY;
    exports.NODE_STATE_LATEST = NODE_STATE_LATEST;
    exports.OUTDENT_CONTENT_COMMAND = OUTDENT_CONTENT_COMMAND;
    exports.PASTE_COMMAND = PASTE_COMMAND;
    exports.PASTE_TAG = PASTE_TAG;
    exports.ParagraphNode = _ParagraphNode;
    exports.REDO_COMMAND = REDO_COMMAND;
    exports.REMOVE_TEXT_COMMAND = REMOVE_TEXT_COMMAND;
    exports.RootNode = _RootNode;
    exports.SELECTION_CHANGE_COMMAND = SELECTION_CHANGE_COMMAND;
    exports.SELECTION_INSERT_CLIPBOARD_NODES_COMMAND =
      SELECTION_INSERT_CLIPBOARD_NODES_COMMAND;
    exports.SELECT_ALL_COMMAND = SELECT_ALL_COMMAND;
    exports.SET_TEXT_FORMAT_COMMAND = SET_TEXT_FORMAT_COMMAND;
    exports.SKIP_COLLAB_TAG = SKIP_COLLAB_TAG;
    exports.SKIP_DOM_SELECTION_TAG = SKIP_DOM_SELECTION_TAG;
    exports.SKIP_SCROLL_INTO_VIEW_TAG = SKIP_SCROLL_INTO_VIEW_TAG;
    exports.SKIP_SELECTION_FOCUS_TAG = SKIP_SELECTION_FOCUS_TAG;
    exports.TEXT_TYPE_TO_FORMAT = TEXT_TYPE_TO_FORMAT;
    exports.TabNode = _TabNode;
    exports.TextNode = _TextNode2;
    exports.UNDO_COMMAND = UNDO_COMMAND;
    exports.addClassNamesToElement = addClassNamesToElement;
    exports.aliasTableOf = aliasTableOf;
    exports.aliasedValue = aliasedValue;
    exports.arraySetValue = arraySetValue;
    exports.arrayValue = arrayValue;
    exports.booleanValue = booleanValue;
    exports.buildImportMap = buildImportMap;
    exports.compileKeyboardShortcuts = compileKeyboardShortcuts;
    exports.configExtension = configExtension;
    exports.createCommand = createCommand;
    exports.createEditor = createEditor;
    exports.createRefCountedRegistry = createRefCountedRegistry;
    exports.createSharedNodeState = createSharedNodeState;
    exports.createState = createState;
    exports.declarePeerDependency = declarePeerDependency;
    exports.declaredAccepts = declaredAccepts;
    exports.defineExtension = defineExtension;
    exports.enumValue = enumValue;
    exports.findAllLexicalElementsDeep = findAllLexicalElementsDeep;
    exports.flipDirection = flipDirection;
    exports.getActiveElement = getActiveElement;
    exports.getActiveElementDeep = getActiveElementDeep;
    exports.getComposedEventTarget = getComposedEventTarget;
    exports.getComposedSchemaFields = getComposedSchemaFields;
    exports.getComposedStaticRange = getComposedStaticRange;
    exports.getDOMOwnerDocument = getDOMOwnerDocument;
    exports.getDOMSelection = getDOMSelection;
    exports.getDOMSelectionFromTarget = getDOMSelectionFromTarget;
    exports.getDOMSelectionPoints = getDOMSelectionPoints;
    exports.getDOMSelectionRange = getDOMSelectionRange;
    exports.getDOMSelectionRangeAndPoints = getDOMSelectionRangeAndPoints;
    exports.getDOMShadowRoots = getDOMShadowRoots;
    exports.getDOMTextNode = getDOMTextNode;
    exports.getDeclaredNodeStructure = getDeclaredNodeStructure;
    exports.getDeclaredSlots = getDeclaredSlots;
    exports.getEditorPropertyFromDOMNode = getEditorPropertyFromDOMNode;
    exports.getNearestEditorFromDOMNode = getNearestEditorFromDOMNode;
    exports.getParentElement = getParentElement;
    exports.getRegisteredNode = getRegisteredNode;
    exports.getRegisteredNodeOrThrow = getRegisteredNodeOrThrow;
    exports.getRegisteredSubtypeMap = getRegisteredSubtypeMap;
    exports.getRootOwnerDocument = getRootOwnerDocument;
    exports.getStaticNodeConfig = getStaticNodeConfig;
    exports.getStyleObjectFromCSS = getStyleObjectFromCSS;
    exports.getTextDirection = getTextDirection;
    exports.getTransformSetFromKlass = getTransformSetFromKlass;
    exports.getterTableOf = getterTableOf;
    exports.isBlockDomNode = isBlockDomNode;
    exports.isCurrentlyReadOnlyMode = isCurrentlyReadOnlyMode;
    exports.isDOMCapturingSelection = isDOMCapturingSelection;
    exports.isDOMDocumentNode = isDOMDocumentNode;
    exports.isDOMNode = isDOMNode;
    exports.isDOMShadowRoot = isDOMShadowRoot;
    exports.isDOMTextNode = isDOMTextNode;
    exports.isDOMUnmanaged = isDOMUnmanaged;
    exports.isDispatchingCommitListeners = isDispatchingCommitListeners;
    exports.isDocumentFragment = isDocumentFragment;
    exports.isExactShortcutMatch = isExactShortcutMatch;
    exports.isHTMLAnchorElement = isHTMLAnchorElement;
    exports.isHTMLElement = isHTMLElement;
    exports.isHTMLTableCellElement = isHTMLTableCellElement;
    exports.isHTMLTableRowElement = isHTMLTableRowElement;
    exports.isInlineDomNode = isInlineDomNode;
    exports.isLastChildInBlockNode = isLastChildInBlockNode;
    exports.isLexicalEditor = isLexicalEditor;
    exports.isModifierMatch = isModifierMatch;
    exports.isOnlyChildInBlockNode = isOnlyChildInBlockNode;
    exports.isSchemaField = isSchemaField;
    exports.isSelectionCapturedInDecoratorInput =
      isSelectionCapturedInDecoratorInput;
    exports.isSelectionWithinEditor = isSelectionWithinEditor;
    exports.iterStaticNodeConfigChain = iterStaticNodeConfigChain;
    exports.keyboardEventMaskForPlatform = keyboardEventMaskForPlatform;
    exports.makeStepwiseIterator = makeStepwiseIterator;
    exports.mergeRegister = mergeRegister;
    exports.mountSlotContainer = mountSlotContainer;
    exports.nodeSchema = nodeSchema;
    exports.normalizeClassNames = normalizeClassNames;
    exports.nullable = nullable;
    exports.numberValue = numberValue;
    exports.objectValue = objectValue;
    exports.optional = optional;
    exports.rawValue = rawValue;
    exports.registerEventListener = registerEventListener;
    exports.registerEventListeners = registerEventListeners;
    exports.removeClassNamesFromElement = removeClassNamesFromElement;
    exports.removeFromParent = removeFromParent;
    exports.resetRandomKey = resetRandomKey;
    exports.safeCast = safeCast;
    exports.setDOMStyleFromCSS = setDOMStyleFromCSS;
    exports.setDOMStyleObject = setDOMStyleObject;
    exports.setDOMUnmanaged = setDOMUnmanaged;
    exports.setNodeIndentFromDOM = setNodeIndentFromDOM;
    exports.setterDefaultOf = setterDefaultOf;
    exports.setterTableOf = setterTableOf;
    exports.shallowMergeConfig = shallowMergeConfig;
    exports.stopLexicalPropagation = stopLexicalPropagation;
    exports.stringValue = stringValue;
    exports.toggleTextFormatType = toggleTextFormatType;
    exports.tokenizeRawText = tokenizeRawText;
    exports.transformValue = transformValue;
    exports.unionValue = unionValue;
    exports.unmountSlotContainer = unmountSlotContainer;
    exports.withAccessors = withAccessors;
    exports.withField = withField;
  },
  null,
);
