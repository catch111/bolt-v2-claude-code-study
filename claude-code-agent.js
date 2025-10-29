var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/TemplateTag/TemplateTag.js
var require_TemplateTag = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/TemplateTag/TemplateTag.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _createClass = /* @__PURE__ */ (function() {
      function defineProperties(target, props) {
        for (var i = 0; i < props.length; i++) {
          var descriptor = props[i];
          descriptor.enumerable = descriptor.enumerable || false;
          descriptor.configurable = true;
          if ("value" in descriptor) descriptor.writable = true;
          Object.defineProperty(target, descriptor.key, descriptor);
        }
      }
      return function(Constructor, protoProps, staticProps) {
        if (protoProps) defineProperties(Constructor.prototype, protoProps);
        if (staticProps) defineProperties(Constructor, staticProps);
        return Constructor;
      };
    })();
    var _templateObject = _taggedTemplateLiteral(["", ""], ["", ""]);
    function _taggedTemplateLiteral(strings, raw2) {
      return Object.freeze(Object.defineProperties(strings, { raw: { value: Object.freeze(raw2) } }));
    }
    function _classCallCheck(instance, Constructor) {
      if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
    var TemplateTag = (function() {
      function TemplateTag2() {
        var _this = this;
        for (var _len = arguments.length, transformers = Array(_len), _key = 0; _key < _len; _key++) {
          transformers[_key] = arguments[_key];
        }
        _classCallCheck(this, TemplateTag2);
        this.tag = function(strings) {
          for (var _len2 = arguments.length, expressions = Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
            expressions[_key2 - 1] = arguments[_key2];
          }
          if (typeof strings === "function") {
            return _this.interimTag.bind(_this, strings);
          }
          if (typeof strings === "string") {
            return _this.transformEndResult(strings);
          }
          strings = strings.map(_this.transformString.bind(_this));
          return _this.transformEndResult(strings.reduce(_this.processSubstitutions.bind(_this, expressions)));
        };
        if (transformers.length > 0 && Array.isArray(transformers[0])) {
          transformers = transformers[0];
        }
        this.transformers = transformers.map(function(transformer) {
          return typeof transformer === "function" ? transformer() : transformer;
        });
        return this.tag;
      }
      _createClass(TemplateTag2, [{
        key: "interimTag",
        /**
         * An intermediary template tag that receives a template tag and passes the result of calling the template with the received
         * template tag to our own template tag.
         * @param  {Function}        nextTag          - the received template tag
         * @param  {Array<String>}   template         - the template to process
         * @param  {...*}            ...substitutions - `substitutions` is an array of all substitutions in the template
         * @return {*}                                - the final processed value
         */
        value: function interimTag(previousTag, template) {
          for (var _len3 = arguments.length, substitutions = Array(_len3 > 2 ? _len3 - 2 : 0), _key3 = 2; _key3 < _len3; _key3++) {
            substitutions[_key3 - 2] = arguments[_key3];
          }
          return this.tag(_templateObject, previousTag.apply(void 0, [template].concat(substitutions)));
        }
        /**
         * Performs bulk processing on the tagged template, transforming each substitution and then
         * concatenating the resulting values into a string.
         * @param  {Array<*>} substitutions - an array of all remaining substitutions present in this template
         * @param  {String}   resultSoFar   - this iteration's result string so far
         * @param  {String}   remainingPart - the template chunk after the current substitution
         * @return {String}                 - the result of joining this iteration's processed substitution with the result
         */
      }, {
        key: "processSubstitutions",
        value: function processSubstitutions(substitutions, resultSoFar, remainingPart) {
          var substitution = this.transformSubstitution(substitutions.shift(), resultSoFar);
          return "".concat(resultSoFar, substitution, remainingPart);
        }
        /**
         * Iterate through each transformer, applying the transformer's `onString` method to the template
         * strings before all substitutions are processed.
         * @param {String}  str - The input string
         * @return {String}     - The final results of processing each transformer
         */
      }, {
        key: "transformString",
        value: function transformString(str) {
          var cb = function cb2(res, transform) {
            return transform.onString ? transform.onString(res) : res;
          };
          return this.transformers.reduce(cb, str);
        }
        /**
         * When a substitution is encountered, iterates through each transformer and applies the transformer's
         * `onSubstitution` method to the substitution.
         * @param  {*}      substitution - The current substitution
         * @param  {String} resultSoFar  - The result up to and excluding this substitution.
         * @return {*}                   - The final result of applying all substitution transformations.
         */
      }, {
        key: "transformSubstitution",
        value: function transformSubstitution(substitution, resultSoFar) {
          var cb = function cb2(res, transform) {
            return transform.onSubstitution ? transform.onSubstitution(res, resultSoFar) : res;
          };
          return this.transformers.reduce(cb, substitution);
        }
        /**
         * Iterates through each transformer, applying the transformer's `onEndResult` method to the
         * template literal after all substitutions have finished processing.
         * @param  {String} endResult - The processed template, just before it is returned from the tag
         * @return {String}           - The final results of processing each transformer
         */
      }, {
        key: "transformEndResult",
        value: function transformEndResult(endResult) {
          var cb = function cb2(res, transform) {
            return transform.onEndResult ? transform.onEndResult(res) : res;
          };
          return this.transformers.reduce(cb, endResult);
        }
      }]);
      return TemplateTag2;
    })();
    exports.default = TemplateTag;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/TemplateTag/index.js
var require_TemplateTag2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/TemplateTag/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _TemplateTag = require_TemplateTag();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _TemplateTag2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/trimResultTransformer/trimResultTransformer.js
var require_trimResultTransformer = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/trimResultTransformer/trimResultTransformer.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var trimResultTransformer = function trimResultTransformer2() {
      var side = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
      return {
        onEndResult: function onEndResult(endResult) {
          if (side === "") {
            return endResult.trim();
          }
          side = side.toLowerCase();
          if (side === "start" || side === "left") {
            return endResult.replace(/^\s*/, "");
          }
          if (side === "end" || side === "right") {
            return endResult.replace(/\s*$/, "");
          }
          throw new Error("Side not supported: " + side);
        }
      };
    };
    exports.default = trimResultTransformer;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/trimResultTransformer/index.js
var require_trimResultTransformer2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/trimResultTransformer/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _trimResultTransformer = require_trimResultTransformer();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _trimResultTransformer2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndentTransformer/stripIndentTransformer.js
var require_stripIndentTransformer = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndentTransformer/stripIndentTransformer.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    function _toConsumableArray(arr) {
      if (Array.isArray(arr)) {
        for (var i = 0, arr2 = Array(arr.length); i < arr.length; i++) {
          arr2[i] = arr[i];
        }
        return arr2;
      } else {
        return Array.from(arr);
      }
    }
    var stripIndentTransformer = function stripIndentTransformer2() {
      var type = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "initial";
      return {
        onEndResult: function onEndResult(endResult) {
          if (type === "initial") {
            var match = endResult.match(/^[^\S\n]*(?=\S)/gm);
            var indent = match && Math.min.apply(Math, _toConsumableArray(match.map(function(el) {
              return el.length;
            })));
            if (indent) {
              var regexp = new RegExp("^.{" + indent + "}", "gm");
              return endResult.replace(regexp, "");
            }
            return endResult;
          }
          if (type === "all") {
            return endResult.replace(/^[^\S\n]+/gm, "");
          }
          throw new Error("Unknown type: " + type);
        }
      };
    };
    exports.default = stripIndentTransformer;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndentTransformer/index.js
var require_stripIndentTransformer2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndentTransformer/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _stripIndentTransformer = require_stripIndentTransformer();
    var _stripIndentTransformer2 = _interopRequireDefault(_stripIndentTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _stripIndentTransformer2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceResultTransformer/replaceResultTransformer.js
var require_replaceResultTransformer = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceResultTransformer/replaceResultTransformer.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var replaceResultTransformer = function replaceResultTransformer2(replaceWhat, replaceWith) {
      return {
        onEndResult: function onEndResult(endResult) {
          if (replaceWhat == null || replaceWith == null) {
            throw new Error("replaceResultTransformer requires at least 2 arguments.");
          }
          return endResult.replace(replaceWhat, replaceWith);
        }
      };
    };
    exports.default = replaceResultTransformer;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceResultTransformer/index.js
var require_replaceResultTransformer2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceResultTransformer/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _replaceResultTransformer = require_replaceResultTransformer();
    var _replaceResultTransformer2 = _interopRequireDefault(_replaceResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _replaceResultTransformer2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceSubstitutionTransformer/replaceSubstitutionTransformer.js
var require_replaceSubstitutionTransformer = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceSubstitutionTransformer/replaceSubstitutionTransformer.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var replaceSubstitutionTransformer = function replaceSubstitutionTransformer2(replaceWhat, replaceWith) {
      return {
        onSubstitution: function onSubstitution(substitution, resultSoFar) {
          if (replaceWhat == null || replaceWith == null) {
            throw new Error("replaceSubstitutionTransformer requires at least 2 arguments.");
          }
          if (substitution == null) {
            return substitution;
          } else {
            return substitution.toString().replace(replaceWhat, replaceWith);
          }
        }
      };
    };
    exports.default = replaceSubstitutionTransformer;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceSubstitutionTransformer/index.js
var require_replaceSubstitutionTransformer2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceSubstitutionTransformer/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _replaceSubstitutionTransformer = require_replaceSubstitutionTransformer();
    var _replaceSubstitutionTransformer2 = _interopRequireDefault(_replaceSubstitutionTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _replaceSubstitutionTransformer2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceStringTransformer/replaceStringTransformer.js
var require_replaceStringTransformer = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceStringTransformer/replaceStringTransformer.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var replaceStringTransformer = function replaceStringTransformer2(replaceWhat, replaceWith) {
      return {
        onString: function onString(str) {
          if (replaceWhat == null || replaceWith == null) {
            throw new Error("replaceStringTransformer requires at least 2 arguments.");
          }
          return str.replace(replaceWhat, replaceWith);
        }
      };
    };
    exports.default = replaceStringTransformer;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceStringTransformer/index.js
var require_replaceStringTransformer2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/replaceStringTransformer/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _replaceStringTransformer = require_replaceStringTransformer();
    var _replaceStringTransformer2 = _interopRequireDefault(_replaceStringTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _replaceStringTransformer2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/inlineArrayTransformer/inlineArrayTransformer.js
var require_inlineArrayTransformer = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/inlineArrayTransformer/inlineArrayTransformer.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var defaults = {
      separator: "",
      conjunction: "",
      serial: false
    };
    var inlineArrayTransformer = function inlineArrayTransformer2() {
      var opts = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : defaults;
      return {
        onSubstitution: function onSubstitution(substitution, resultSoFar) {
          if (Array.isArray(substitution)) {
            var arrayLength = substitution.length;
            var separator = opts.separator;
            var conjunction = opts.conjunction;
            var serial = opts.serial;
            var indent = resultSoFar.match(/(\n?[^\S\n]+)$/);
            if (indent) {
              substitution = substitution.join(separator + indent[1]);
            } else {
              substitution = substitution.join(separator + " ");
            }
            if (conjunction && arrayLength > 1) {
              var separatorIndex = substitution.lastIndexOf(separator);
              substitution = substitution.slice(0, separatorIndex) + (serial ? separator : "") + " " + conjunction + substitution.slice(separatorIndex + 1);
            }
          }
          return substitution;
        }
      };
    };
    exports.default = inlineArrayTransformer;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/inlineArrayTransformer/index.js
var require_inlineArrayTransformer2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/inlineArrayTransformer/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _inlineArrayTransformer = require_inlineArrayTransformer();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _inlineArrayTransformer2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/splitStringTransformer/splitStringTransformer.js
var require_splitStringTransformer = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/splitStringTransformer/splitStringTransformer.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var splitStringTransformer = function splitStringTransformer2(splitBy) {
      return {
        onSubstitution: function onSubstitution(substitution, resultSoFar) {
          if (splitBy != null && typeof splitBy === "string") {
            if (typeof substitution === "string" && substitution.includes(splitBy)) {
              substitution = substitution.split(splitBy);
            }
          } else {
            throw new Error("You need to specify a string character to split by.");
          }
          return substitution;
        }
      };
    };
    exports.default = splitStringTransformer;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/splitStringTransformer/index.js
var require_splitStringTransformer2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/splitStringTransformer/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _splitStringTransformer = require_splitStringTransformer();
    var _splitStringTransformer2 = _interopRequireDefault(_splitStringTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _splitStringTransformer2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/removeNonPrintingValuesTransformer/removeNonPrintingValuesTransformer.js
var require_removeNonPrintingValuesTransformer = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/removeNonPrintingValuesTransformer/removeNonPrintingValuesTransformer.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var isValidValue = function isValidValue2(x) {
      return x != null && !Number.isNaN(x) && typeof x !== "boolean";
    };
    var removeNonPrintingValuesTransformer = function removeNonPrintingValuesTransformer2() {
      return {
        onSubstitution: function onSubstitution(substitution) {
          if (Array.isArray(substitution)) {
            return substitution.filter(isValidValue);
          }
          if (isValidValue(substitution)) {
            return substitution;
          }
          return "";
        }
      };
    };
    exports.default = removeNonPrintingValuesTransformer;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/removeNonPrintingValuesTransformer/index.js
var require_removeNonPrintingValuesTransformer2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/removeNonPrintingValuesTransformer/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _removeNonPrintingValuesTransformer = require_removeNonPrintingValuesTransformer();
    var _removeNonPrintingValuesTransformer2 = _interopRequireDefault(_removeNonPrintingValuesTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _removeNonPrintingValuesTransformer2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaLists/commaLists.js
var require_commaLists = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaLists/commaLists.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _stripIndentTransformer = require_stripIndentTransformer2();
    var _stripIndentTransformer2 = _interopRequireDefault(_stripIndentTransformer);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var commaLists = new _TemplateTag2.default((0, _inlineArrayTransformer2.default)({ separator: "," }), _stripIndentTransformer2.default, _trimResultTransformer2.default);
    exports.default = commaLists;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaLists/index.js
var require_commaLists2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaLists/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _commaLists = require_commaLists();
    var _commaLists2 = _interopRequireDefault(_commaLists);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _commaLists2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaListsAnd/commaListsAnd.js
var require_commaListsAnd = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaListsAnd/commaListsAnd.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _stripIndentTransformer = require_stripIndentTransformer2();
    var _stripIndentTransformer2 = _interopRequireDefault(_stripIndentTransformer);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var commaListsAnd = new _TemplateTag2.default((0, _inlineArrayTransformer2.default)({ separator: ",", conjunction: "and" }), _stripIndentTransformer2.default, _trimResultTransformer2.default);
    exports.default = commaListsAnd;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaListsAnd/index.js
var require_commaListsAnd2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaListsAnd/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _commaListsAnd = require_commaListsAnd();
    var _commaListsAnd2 = _interopRequireDefault(_commaListsAnd);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _commaListsAnd2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaListsOr/commaListsOr.js
var require_commaListsOr = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaListsOr/commaListsOr.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _stripIndentTransformer = require_stripIndentTransformer2();
    var _stripIndentTransformer2 = _interopRequireDefault(_stripIndentTransformer);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var commaListsOr = new _TemplateTag2.default((0, _inlineArrayTransformer2.default)({ separator: ",", conjunction: "or" }), _stripIndentTransformer2.default, _trimResultTransformer2.default);
    exports.default = commaListsOr;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaListsOr/index.js
var require_commaListsOr2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/commaListsOr/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _commaListsOr = require_commaListsOr();
    var _commaListsOr2 = _interopRequireDefault(_commaListsOr);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _commaListsOr2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/html/html.js
var require_html = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/html/html.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _stripIndentTransformer = require_stripIndentTransformer2();
    var _stripIndentTransformer2 = _interopRequireDefault(_stripIndentTransformer);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    var _splitStringTransformer = require_splitStringTransformer2();
    var _splitStringTransformer2 = _interopRequireDefault(_splitStringTransformer);
    var _removeNonPrintingValuesTransformer = require_removeNonPrintingValuesTransformer2();
    var _removeNonPrintingValuesTransformer2 = _interopRequireDefault(_removeNonPrintingValuesTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var html = new _TemplateTag2.default((0, _splitStringTransformer2.default)("\n"), _removeNonPrintingValuesTransformer2.default, _inlineArrayTransformer2.default, _stripIndentTransformer2.default, _trimResultTransformer2.default);
    exports.default = html;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/html/index.js
var require_html2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/html/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _html = require_html();
    var _html2 = _interopRequireDefault(_html);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _html2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/codeBlock/index.js
var require_codeBlock = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/codeBlock/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _html = require_html2();
    var _html2 = _interopRequireDefault(_html);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _html2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/source/index.js
var require_source = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/source/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _html = require_html2();
    var _html2 = _interopRequireDefault(_html);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _html2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/safeHtml/safeHtml.js
var require_safeHtml = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/safeHtml/safeHtml.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _stripIndentTransformer = require_stripIndentTransformer2();
    var _stripIndentTransformer2 = _interopRequireDefault(_stripIndentTransformer);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    var _splitStringTransformer = require_splitStringTransformer2();
    var _splitStringTransformer2 = _interopRequireDefault(_splitStringTransformer);
    var _replaceSubstitutionTransformer = require_replaceSubstitutionTransformer2();
    var _replaceSubstitutionTransformer2 = _interopRequireDefault(_replaceSubstitutionTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var safeHtml = new _TemplateTag2.default((0, _splitStringTransformer2.default)("\n"), _inlineArrayTransformer2.default, _stripIndentTransformer2.default, _trimResultTransformer2.default, (0, _replaceSubstitutionTransformer2.default)(/&/g, "&amp;"), (0, _replaceSubstitutionTransformer2.default)(/</g, "&lt;"), (0, _replaceSubstitutionTransformer2.default)(/>/g, "&gt;"), (0, _replaceSubstitutionTransformer2.default)(/"/g, "&quot;"), (0, _replaceSubstitutionTransformer2.default)(/'/g, "&#x27;"), (0, _replaceSubstitutionTransformer2.default)(/`/g, "&#x60;"));
    exports.default = safeHtml;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/safeHtml/index.js
var require_safeHtml2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/safeHtml/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _safeHtml = require_safeHtml();
    var _safeHtml2 = _interopRequireDefault(_safeHtml);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _safeHtml2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLine/oneLine.js
var require_oneLine = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLine/oneLine.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    var _replaceResultTransformer = require_replaceResultTransformer2();
    var _replaceResultTransformer2 = _interopRequireDefault(_replaceResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var oneLine = new _TemplateTag2.default((0, _replaceResultTransformer2.default)(/(?:\n(?:\s*))+/g, " "), _trimResultTransformer2.default);
    exports.default = oneLine;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLine/index.js
var require_oneLine2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLine/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _oneLine = require_oneLine();
    var _oneLine2 = _interopRequireDefault(_oneLine);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _oneLine2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineTrim/oneLineTrim.js
var require_oneLineTrim = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineTrim/oneLineTrim.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    var _replaceResultTransformer = require_replaceResultTransformer2();
    var _replaceResultTransformer2 = _interopRequireDefault(_replaceResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var oneLineTrim = new _TemplateTag2.default((0, _replaceResultTransformer2.default)(/(?:\n\s*)/g, ""), _trimResultTransformer2.default);
    exports.default = oneLineTrim;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineTrim/index.js
var require_oneLineTrim2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineTrim/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _oneLineTrim = require_oneLineTrim();
    var _oneLineTrim2 = _interopRequireDefault(_oneLineTrim);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _oneLineTrim2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaLists/oneLineCommaLists.js
var require_oneLineCommaLists = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaLists/oneLineCommaLists.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    var _replaceResultTransformer = require_replaceResultTransformer2();
    var _replaceResultTransformer2 = _interopRequireDefault(_replaceResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var oneLineCommaLists = new _TemplateTag2.default((0, _inlineArrayTransformer2.default)({ separator: "," }), (0, _replaceResultTransformer2.default)(/(?:\s+)/g, " "), _trimResultTransformer2.default);
    exports.default = oneLineCommaLists;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaLists/index.js
var require_oneLineCommaLists2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaLists/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _oneLineCommaLists = require_oneLineCommaLists();
    var _oneLineCommaLists2 = _interopRequireDefault(_oneLineCommaLists);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _oneLineCommaLists2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaListsOr/oneLineCommaListsOr.js
var require_oneLineCommaListsOr = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaListsOr/oneLineCommaListsOr.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    var _replaceResultTransformer = require_replaceResultTransformer2();
    var _replaceResultTransformer2 = _interopRequireDefault(_replaceResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var oneLineCommaListsOr = new _TemplateTag2.default((0, _inlineArrayTransformer2.default)({ separator: ",", conjunction: "or" }), (0, _replaceResultTransformer2.default)(/(?:\s+)/g, " "), _trimResultTransformer2.default);
    exports.default = oneLineCommaListsOr;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaListsOr/index.js
var require_oneLineCommaListsOr2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaListsOr/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _oneLineCommaListsOr = require_oneLineCommaListsOr();
    var _oneLineCommaListsOr2 = _interopRequireDefault(_oneLineCommaListsOr);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _oneLineCommaListsOr2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaListsAnd/oneLineCommaListsAnd.js
var require_oneLineCommaListsAnd = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaListsAnd/oneLineCommaListsAnd.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    var _replaceResultTransformer = require_replaceResultTransformer2();
    var _replaceResultTransformer2 = _interopRequireDefault(_replaceResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var oneLineCommaListsAnd = new _TemplateTag2.default((0, _inlineArrayTransformer2.default)({ separator: ",", conjunction: "and" }), (0, _replaceResultTransformer2.default)(/(?:\s+)/g, " "), _trimResultTransformer2.default);
    exports.default = oneLineCommaListsAnd;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaListsAnd/index.js
var require_oneLineCommaListsAnd2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineCommaListsAnd/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _oneLineCommaListsAnd = require_oneLineCommaListsAnd();
    var _oneLineCommaListsAnd2 = _interopRequireDefault(_oneLineCommaListsAnd);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _oneLineCommaListsAnd2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/inlineLists/inlineLists.js
var require_inlineLists = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/inlineLists/inlineLists.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _stripIndentTransformer = require_stripIndentTransformer2();
    var _stripIndentTransformer2 = _interopRequireDefault(_stripIndentTransformer);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var inlineLists = new _TemplateTag2.default(_inlineArrayTransformer2.default, _stripIndentTransformer2.default, _trimResultTransformer2.default);
    exports.default = inlineLists;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/inlineLists/index.js
var require_inlineLists2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/inlineLists/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _inlineLists = require_inlineLists();
    var _inlineLists2 = _interopRequireDefault(_inlineLists);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _inlineLists2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineInlineLists/oneLineInlineLists.js
var require_oneLineInlineLists = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineInlineLists/oneLineInlineLists.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _inlineArrayTransformer = require_inlineArrayTransformer2();
    var _inlineArrayTransformer2 = _interopRequireDefault(_inlineArrayTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    var _replaceResultTransformer = require_replaceResultTransformer2();
    var _replaceResultTransformer2 = _interopRequireDefault(_replaceResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var oneLineInlineLists = new _TemplateTag2.default(_inlineArrayTransformer2.default, (0, _replaceResultTransformer2.default)(/(?:\s+)/g, " "), _trimResultTransformer2.default);
    exports.default = oneLineInlineLists;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineInlineLists/index.js
var require_oneLineInlineLists2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/oneLineInlineLists/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _oneLineInlineLists = require_oneLineInlineLists();
    var _oneLineInlineLists2 = _interopRequireDefault(_oneLineInlineLists);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _oneLineInlineLists2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndent/stripIndent.js
var require_stripIndent = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndent/stripIndent.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _stripIndentTransformer = require_stripIndentTransformer2();
    var _stripIndentTransformer2 = _interopRequireDefault(_stripIndentTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var stripIndent3 = new _TemplateTag2.default(_stripIndentTransformer2.default, _trimResultTransformer2.default);
    exports.default = stripIndent3;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndent/index.js
var require_stripIndent2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndent/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _stripIndent = require_stripIndent();
    var _stripIndent2 = _interopRequireDefault(_stripIndent);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _stripIndent2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndents/stripIndents.js
var require_stripIndents = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndents/stripIndents.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _TemplateTag = require_TemplateTag2();
    var _TemplateTag2 = _interopRequireDefault(_TemplateTag);
    var _stripIndentTransformer = require_stripIndentTransformer2();
    var _stripIndentTransformer2 = _interopRequireDefault(_stripIndentTransformer);
    var _trimResultTransformer = require_trimResultTransformer2();
    var _trimResultTransformer2 = _interopRequireDefault(_trimResultTransformer);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    var stripIndents = new _TemplateTag2.default((0, _stripIndentTransformer2.default)("all"), _trimResultTransformer2.default);
    exports.default = stripIndents;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndents/index.js
var require_stripIndents2 = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/stripIndents/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _stripIndents = require_stripIndents();
    var _stripIndents2 = _interopRequireDefault(_stripIndents);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _stripIndents2.default;
    module.exports = exports["default"];
  }
});

// ../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/index.js
var require_lib = __commonJS({
  "../../node_modules/.pnpm/common-tags@1.8.2/node_modules/common-tags/lib/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.stripIndents = exports.stripIndent = exports.oneLineInlineLists = exports.inlineLists = exports.oneLineCommaListsAnd = exports.oneLineCommaListsOr = exports.oneLineCommaLists = exports.oneLineTrim = exports.oneLine = exports.safeHtml = exports.source = exports.codeBlock = exports.html = exports.commaListsOr = exports.commaListsAnd = exports.commaLists = exports.removeNonPrintingValuesTransformer = exports.splitStringTransformer = exports.inlineArrayTransformer = exports.replaceStringTransformer = exports.replaceSubstitutionTransformer = exports.replaceResultTransformer = exports.stripIndentTransformer = exports.trimResultTransformer = exports.TemplateTag = void 0;
    var _TemplateTag2 = require_TemplateTag2();
    var _TemplateTag3 = _interopRequireDefault(_TemplateTag2);
    var _trimResultTransformer2 = require_trimResultTransformer2();
    var _trimResultTransformer3 = _interopRequireDefault(_trimResultTransformer2);
    var _stripIndentTransformer2 = require_stripIndentTransformer2();
    var _stripIndentTransformer3 = _interopRequireDefault(_stripIndentTransformer2);
    var _replaceResultTransformer2 = require_replaceResultTransformer2();
    var _replaceResultTransformer3 = _interopRequireDefault(_replaceResultTransformer2);
    var _replaceSubstitutionTransformer2 = require_replaceSubstitutionTransformer2();
    var _replaceSubstitutionTransformer3 = _interopRequireDefault(_replaceSubstitutionTransformer2);
    var _replaceStringTransformer2 = require_replaceStringTransformer2();
    var _replaceStringTransformer3 = _interopRequireDefault(_replaceStringTransformer2);
    var _inlineArrayTransformer2 = require_inlineArrayTransformer2();
    var _inlineArrayTransformer3 = _interopRequireDefault(_inlineArrayTransformer2);
    var _splitStringTransformer2 = require_splitStringTransformer2();
    var _splitStringTransformer3 = _interopRequireDefault(_splitStringTransformer2);
    var _removeNonPrintingValuesTransformer2 = require_removeNonPrintingValuesTransformer2();
    var _removeNonPrintingValuesTransformer3 = _interopRequireDefault(_removeNonPrintingValuesTransformer2);
    var _commaLists2 = require_commaLists2();
    var _commaLists3 = _interopRequireDefault(_commaLists2);
    var _commaListsAnd2 = require_commaListsAnd2();
    var _commaListsAnd3 = _interopRequireDefault(_commaListsAnd2);
    var _commaListsOr2 = require_commaListsOr2();
    var _commaListsOr3 = _interopRequireDefault(_commaListsOr2);
    var _html2 = require_html2();
    var _html3 = _interopRequireDefault(_html2);
    var _codeBlock2 = require_codeBlock();
    var _codeBlock3 = _interopRequireDefault(_codeBlock2);
    var _source2 = require_source();
    var _source3 = _interopRequireDefault(_source2);
    var _safeHtml2 = require_safeHtml2();
    var _safeHtml3 = _interopRequireDefault(_safeHtml2);
    var _oneLine2 = require_oneLine2();
    var _oneLine3 = _interopRequireDefault(_oneLine2);
    var _oneLineTrim2 = require_oneLineTrim2();
    var _oneLineTrim3 = _interopRequireDefault(_oneLineTrim2);
    var _oneLineCommaLists2 = require_oneLineCommaLists2();
    var _oneLineCommaLists3 = _interopRequireDefault(_oneLineCommaLists2);
    var _oneLineCommaListsOr2 = require_oneLineCommaListsOr2();
    var _oneLineCommaListsOr3 = _interopRequireDefault(_oneLineCommaListsOr2);
    var _oneLineCommaListsAnd2 = require_oneLineCommaListsAnd2();
    var _oneLineCommaListsAnd3 = _interopRequireDefault(_oneLineCommaListsAnd2);
    var _inlineLists2 = require_inlineLists2();
    var _inlineLists3 = _interopRequireDefault(_inlineLists2);
    var _oneLineInlineLists2 = require_oneLineInlineLists2();
    var _oneLineInlineLists3 = _interopRequireDefault(_oneLineInlineLists2);
    var _stripIndent2 = require_stripIndent2();
    var _stripIndent3 = _interopRequireDefault(_stripIndent2);
    var _stripIndents2 = require_stripIndents2();
    var _stripIndents3 = _interopRequireDefault(_stripIndents2);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.TemplateTag = _TemplateTag3.default;
    exports.trimResultTransformer = _trimResultTransformer3.default;
    exports.stripIndentTransformer = _stripIndentTransformer3.default;
    exports.replaceResultTransformer = _replaceResultTransformer3.default;
    exports.replaceSubstitutionTransformer = _replaceSubstitutionTransformer3.default;
    exports.replaceStringTransformer = _replaceStringTransformer3.default;
    exports.inlineArrayTransformer = _inlineArrayTransformer3.default;
    exports.splitStringTransformer = _splitStringTransformer3.default;
    exports.removeNonPrintingValuesTransformer = _removeNonPrintingValuesTransformer3.default;
    exports.commaLists = _commaLists3.default;
    exports.commaListsAnd = _commaListsAnd3.default;
    exports.commaListsOr = _commaListsOr3.default;
    exports.html = _html3.default;
    exports.codeBlock = _codeBlock3.default;
    exports.source = _source3.default;
    exports.safeHtml = _safeHtml3.default;
    exports.oneLine = _oneLine3.default;
    exports.oneLineTrim = _oneLineTrim3.default;
    exports.oneLineCommaLists = _oneLineCommaLists3.default;
    exports.oneLineCommaListsOr = _oneLineCommaListsOr3.default;
    exports.oneLineCommaListsAnd = _oneLineCommaListsAnd3.default;
    exports.inlineLists = _inlineLists3.default;
    exports.oneLineInlineLists = _oneLineInlineLists3.default;
    exports.stripIndent = _stripIndent3.default;
    exports.stripIndents = _stripIndents3.default;
  }
});

// src/utils/instrument.ts
import * as Sentry from "@sentry/node";
import { nodeProfilingIntegration } from "@sentry/profiling-node";
var IGNORE_OUTGOING_REQUESTS = /* @__PURE__ */ new Set(["/bolt/api/analytics"]);
var CUSTOM_SAMPLE_RATES = /* @__PURE__ */ new Map([["/health", 0]]);
var START_TIME = /* @__PURE__ */ new Date();
var METADATA = loadMetadata();
Sentry.init({
  dsn: "https://ab4b3664095ba1154518b9a12cb9659d@o4509445939331072.ingest.us.sentry.io/4509916249522176",
  environment: process.env.BOLT_ENV || "development",
  release: process.env.COMMIT_SHA || process.env.GITHUB_SHA || "unknown",
  serverName: "claude-code-server",
  sendDefaultPii: true,
  tracesSampleRate: 1,
  sampleRate: 0.1,
  profilesSampleRate: 0,
  enableLogs: true,
  debug: false,
  // enable auto-instrumentation for Node.js modules
  integrations: [
    // auto-instrument HTTP, fs, and other Node.js modules
    Sentry.httpIntegration(),
    Sentry.nativeNodeFetchIntegration({
      ignoreOutgoingRequests(urlString) {
        const url = new URL(urlString, "http://localhost");
        return IGNORE_OUTGOING_REQUESTS.has(url.pathname);
      }
    }),
    Sentry.fsIntegration({ recordFilePaths: true }),
    Sentry.pinoIntegration({
      log: {
        levels: process.env.BOLT_ENV === "production" ? ["info", "warn", "error"] : ["debug", "info", "warn", "error"]
      }
    }),
    nodeProfilingIntegration()
  ],
  tracesSampler: (ctx) => {
    if (ctx.normalizedRequest?.url) {
      const url = new URL(ctx.normalizedRequest.url);
      if (url.pathname.startsWith("/proxy/")) {
        return 0;
      }
      if (CUSTOM_SAMPLE_RATES.has(url.pathname)) {
        return CUSTOM_SAMPLE_RATES.get(url.pathname);
      }
    }
    return ctx.inheritOrSampleWith(1);
  },
  beforeSend(event) {
    if (!event.tags) {
      event.tags = {};
    }
    event.tags.service = "claude-code-server";
    event.tags.component = "api-server";
    return event;
  },
  beforeSendLog(event) {
    const {
      timestamp,
      message,
      severity,
      serviceContext,
      "logging.googleapis.com/insertId": _insertId,
      ...attributes
    } = event.attributes || {};
    event.attributes = Object.assign(attributes, METADATA);
    if (timestamp) {
      try {
        const cursorTimestamp = new Date(timestamp.seconds * 1e3 + Math.floor(timestamp.nanos / 1e6));
        Object.assign(event, { timestamp: cursorTimestamp.toISOString() });
      } catch {
      }
    }
    return event;
  }
});
function loadMetadata() {
  const metadata = {};
  fetch("http://metadata.google.internal/computeMetadata/v1/instance/id", {
    headers: { "Metadata-Flavor": "Google" }
  }).then((res) => res.text()).then((id) => {
    metadata["server.instance_id"] = id;
    metadata["server.instance_url"] = createInstanceURL(id);
  }).catch(() => {
  });
  return metadata;
}
function createInstanceURL(id) {
  if (!process.env.GCP_PROJECT_ID) {
    return void 0;
  }
  const endTime = new Date(START_TIME);
  endTime.setHours(START_TIME.getHours() + 1);
  const filters = {
    query: `labels.instanceId="${id}"`,
    startTime: START_TIME.toISOString(),
    endTime: endTime.toISOString()
  };
  const filterString = Object.entries(filters).map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join(";");
  const url = new URL(`https://console.cloud.google.com/logs/query;${filterString}`);
  url.searchParams.append("hl", "en");
  url.searchParams.append("project", process.env.GCP_PROJECT_ID);
  return url.href;
}

// ../../node_modules/.pnpm/@hono+node-server@1.18.2_hono@4.9.1/node_modules/@hono/node-server/dist/index.mjs
import { createServer as createServerHTTP } from "http";
import { Http2ServerRequest as Http2ServerRequest2 } from "http2";
import { Http2ServerRequest } from "http2";
import { Readable } from "stream";
import crypto2 from "crypto";
var RequestError = class extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "RequestError";
  }
};
var toRequestError = (e) => {
  if (e instanceof RequestError) {
    return e;
  }
  return new RequestError(e.message, { cause: e });
};
var GlobalRequest = global.Request;
var Request2 = class extends GlobalRequest {
  constructor(input, options) {
    if (typeof input === "object" && getRequestCache in input) {
      input = input[getRequestCache]();
    }
    if (typeof options?.body?.getReader !== "undefined") {
      ;
      options.duplex ??= "half";
    }
    super(input, options);
  }
};
var wrapBodyStream = Symbol("wrapBodyStream");
var newRequestFromIncoming = (method, url, incoming, abortController) => {
  const headerRecord = [];
  const rawHeaders = incoming.rawHeaders;
  for (let i = 0; i < rawHeaders.length; i += 2) {
    const { [i]: key, [i + 1]: value } = rawHeaders;
    if (key.charCodeAt(0) !== /*:*/
    58) {
      headerRecord.push([key, value]);
    }
  }
  const init2 = {
    method,
    headers: headerRecord,
    signal: abortController.signal
  };
  if (method === "TRACE") {
    init2.method = "GET";
    const req = new Request2(url, init2);
    Object.defineProperty(req, "method", {
      get() {
        return "TRACE";
      }
    });
    return req;
  }
  if (!(method === "GET" || method === "HEAD")) {
    if ("rawBody" in incoming && incoming.rawBody instanceof Buffer) {
      init2.body = new ReadableStream({
        start(controller) {
          controller.enqueue(incoming.rawBody);
          controller.close();
        }
      });
    } else if (incoming[wrapBodyStream]) {
      let reader;
      init2.body = new ReadableStream({
        async pull(controller) {
          try {
            reader ||= Readable.toWeb(incoming).getReader();
            const { done, value } = await reader.read();
            if (done) {
              controller.close();
            } else {
              controller.enqueue(value);
            }
          } catch (error) {
            controller.error(error);
          }
        }
      });
    } else {
      init2.body = Readable.toWeb(incoming);
    }
  }
  return new Request2(url, init2);
};
var getRequestCache = Symbol("getRequestCache");
var requestCache = Symbol("requestCache");
var incomingKey = Symbol("incomingKey");
var urlKey = Symbol("urlKey");
var abortControllerKey = Symbol("abortControllerKey");
var getAbortController = Symbol("getAbortController");
var requestPrototype = {
  get method() {
    return this[incomingKey].method || "GET";
  },
  get url() {
    return this[urlKey];
  },
  [getAbortController]() {
    this[getRequestCache]();
    return this[abortControllerKey];
  },
  [getRequestCache]() {
    this[abortControllerKey] ||= new AbortController();
    return this[requestCache] ||= newRequestFromIncoming(
      this.method,
      this[urlKey],
      this[incomingKey],
      this[abortControllerKey]
    );
  }
};
[
  "body",
  "bodyUsed",
  "cache",
  "credentials",
  "destination",
  "headers",
  "integrity",
  "mode",
  "redirect",
  "referrer",
  "referrerPolicy",
  "signal",
  "keepalive"
].forEach((k) => {
  Object.defineProperty(requestPrototype, k, {
    get() {
      return this[getRequestCache]()[k];
    }
  });
});
["arrayBuffer", "blob", "clone", "formData", "json", "text"].forEach((k) => {
  Object.defineProperty(requestPrototype, k, {
    value: function() {
      return this[getRequestCache]()[k]();
    }
  });
});
Object.setPrototypeOf(requestPrototype, Request2.prototype);
var newRequest = (incoming, defaultHostname) => {
  const req = Object.create(requestPrototype);
  req[incomingKey] = incoming;
  const incomingUrl = incoming.url || "";
  if (incomingUrl[0] !== "/" && // short-circuit for performance. most requests are relative URL.
  (incomingUrl.startsWith("http://") || incomingUrl.startsWith("https://"))) {
    if (incoming instanceof Http2ServerRequest) {
      throw new RequestError("Absolute URL for :path is not allowed in HTTP/2");
    }
    try {
      const url2 = new URL(incomingUrl);
      req[urlKey] = url2.href;
    } catch (e) {
      throw new RequestError("Invalid absolute URL", { cause: e });
    }
    return req;
  }
  const host = (incoming instanceof Http2ServerRequest ? incoming.authority : incoming.headers.host) || defaultHostname;
  if (!host) {
    throw new RequestError("Missing host header");
  }
  let scheme;
  if (incoming instanceof Http2ServerRequest) {
    scheme = incoming.scheme;
    if (!(scheme === "http" || scheme === "https")) {
      throw new RequestError("Unsupported scheme");
    }
  } else {
    scheme = incoming.socket && incoming.socket.encrypted ? "https" : "http";
  }
  const url = new URL(`${scheme}://${host}${incomingUrl}`);
  if (url.hostname.length !== host.length && url.hostname !== host.replace(/:\d+$/, "")) {
    throw new RequestError("Invalid host header");
  }
  req[urlKey] = url.href;
  return req;
};
var responseCache = Symbol("responseCache");
var getResponseCache = Symbol("getResponseCache");
var cacheKey = Symbol("cache");
var GlobalResponse = global.Response;
var Response2 = class _Response {
  #body;
  #init;
  [getResponseCache]() {
    delete this[cacheKey];
    return this[responseCache] ||= new GlobalResponse(this.#body, this.#init);
  }
  constructor(body, init2) {
    let headers;
    this.#body = body;
    if (init2 instanceof _Response) {
      const cachedGlobalResponse = init2[responseCache];
      if (cachedGlobalResponse) {
        this.#init = cachedGlobalResponse;
        this[getResponseCache]();
        return;
      } else {
        this.#init = init2.#init;
        headers = new Headers(init2.#init.headers);
      }
    } else {
      this.#init = init2;
    }
    if (typeof body === "string" || typeof body?.getReader !== "undefined" || body instanceof Blob || body instanceof Uint8Array) {
      headers ||= init2?.headers || { "content-type": "text/plain; charset=UTF-8" };
      this[cacheKey] = [init2?.status || 200, body, headers];
    }
  }
  get headers() {
    const cache = this[cacheKey];
    if (cache) {
      if (!(cache[2] instanceof Headers)) {
        cache[2] = new Headers(cache[2]);
      }
      return cache[2];
    }
    return this[getResponseCache]().headers;
  }
  get status() {
    return this[cacheKey]?.[0] ?? this[getResponseCache]().status;
  }
  get ok() {
    const status = this.status;
    return status >= 200 && status < 300;
  }
};
["body", "bodyUsed", "redirected", "statusText", "trailers", "type", "url"].forEach((k) => {
  Object.defineProperty(Response2.prototype, k, {
    get() {
      return this[getResponseCache]()[k];
    }
  });
});
["arrayBuffer", "blob", "clone", "formData", "json", "text"].forEach((k) => {
  Object.defineProperty(Response2.prototype, k, {
    value: function() {
      return this[getResponseCache]()[k]();
    }
  });
});
Object.setPrototypeOf(Response2, GlobalResponse);
Object.setPrototypeOf(Response2.prototype, GlobalResponse.prototype);
async function readWithoutBlocking(readPromise) {
  return Promise.race([readPromise, Promise.resolve().then(() => Promise.resolve(void 0))]);
}
function writeFromReadableStreamDefaultReader(reader, writable, currentReadPromise) {
  const handleError = () => {
  };
  writable.on("error", handleError);
  (currentReadPromise ?? reader.read()).then(flow, handleStreamError);
  return reader.closed.finally(() => {
    writable.off("error", handleError);
  });
  function handleStreamError(error) {
    if (error) {
      writable.destroy(error);
    }
  }
  function onDrain() {
    reader.read().then(flow, handleStreamError);
  }
  function flow({ done, value }) {
    try {
      if (done) {
        writable.end();
      } else if (!writable.write(value)) {
        writable.once("drain", onDrain);
      } else {
        return reader.read().then(flow, handleStreamError);
      }
    } catch (e) {
      handleStreamError(e);
    }
  }
}
function writeFromReadableStream(stream2, writable) {
  if (stream2.locked) {
    throw new TypeError("ReadableStream is locked.");
  } else if (writable.destroyed) {
    return;
  }
  return writeFromReadableStreamDefaultReader(stream2.getReader(), writable);
}
var buildOutgoingHttpHeaders = (headers) => {
  const res = {};
  if (!(headers instanceof Headers)) {
    headers = new Headers(headers ?? void 0);
  }
  const cookies = [];
  for (const [k, v] of headers) {
    if (k === "set-cookie") {
      cookies.push(v);
    } else {
      res[k] = v;
    }
  }
  if (cookies.length > 0) {
    res["set-cookie"] = cookies;
  }
  res["content-type"] ??= "text/plain; charset=UTF-8";
  return res;
};
var X_ALREADY_SENT = "x-hono-already-sent";
var webFetch = global.fetch;
if (typeof global.crypto === "undefined") {
  global.crypto = crypto2;
}
global.fetch = (info, init2) => {
  init2 = {
    // Disable compression handling so people can return the result of a fetch
    // directly in the loader without messing with the Content-Encoding header.
    compress: false,
    ...init2
  };
  return webFetch(info, init2);
};
var outgoingEnded = Symbol("outgoingEnded");
var handleRequestError = () => new Response(null, {
  status: 400
});
var handleFetchError = (e) => new Response(null, {
  status: e instanceof Error && (e.name === "TimeoutError" || e.constructor.name === "TimeoutError") ? 504 : 500
});
var handleResponseError = (e, outgoing) => {
  const err = e instanceof Error ? e : new Error("unknown error", { cause: e });
  if (err.code === "ERR_STREAM_PREMATURE_CLOSE") {
    console.info("The user aborted a request.");
  } else {
    console.error(e);
    if (!outgoing.headersSent) {
      outgoing.writeHead(500, { "Content-Type": "text/plain" });
    }
    outgoing.end(`Error: ${err.message}`);
    outgoing.destroy(err);
  }
};
var flushHeaders = (outgoing) => {
  if ("flushHeaders" in outgoing && outgoing.writable) {
    outgoing.flushHeaders();
  }
};
var responseViaCache = async (res, outgoing) => {
  let [status, body, header] = res[cacheKey];
  if (header instanceof Headers) {
    header = buildOutgoingHttpHeaders(header);
  }
  if (typeof body === "string") {
    header["Content-Length"] = Buffer.byteLength(body);
  } else if (body instanceof Uint8Array) {
    header["Content-Length"] = body.byteLength;
  } else if (body instanceof Blob) {
    header["Content-Length"] = body.size;
  }
  outgoing.writeHead(status, header);
  if (typeof body === "string" || body instanceof Uint8Array) {
    outgoing.end(body);
  } else if (body instanceof Blob) {
    outgoing.end(new Uint8Array(await body.arrayBuffer()));
  } else {
    flushHeaders(outgoing);
    await writeFromReadableStream(body, outgoing)?.catch(
      (e) => handleResponseError(e, outgoing)
    );
  }
  ;
  outgoing[outgoingEnded]?.();
};
var responseViaResponseObject = async (res, outgoing, options = {}) => {
  if (res instanceof Promise) {
    if (options.errorHandler) {
      try {
        res = await res;
      } catch (err) {
        const errRes = await options.errorHandler(err);
        if (!errRes) {
          return;
        }
        res = errRes;
      }
    } else {
      res = await res.catch(handleFetchError);
    }
  }
  if (cacheKey in res) {
    return responseViaCache(res, outgoing);
  }
  const resHeaderRecord = buildOutgoingHttpHeaders(res.headers);
  if (res.body) {
    const reader = res.body.getReader();
    const values = [];
    let done = false;
    let currentReadPromise = void 0;
    if (resHeaderRecord["transfer-encoding"] !== "chunked") {
      let maxReadCount = 2;
      for (let i = 0; i < maxReadCount; i++) {
        currentReadPromise ||= reader.read();
        const chunk = await readWithoutBlocking(currentReadPromise).catch((e) => {
          console.error(e);
          done = true;
        });
        if (!chunk) {
          if (i === 1) {
            await new Promise((resolve3) => setTimeout(resolve3));
            maxReadCount = 3;
            continue;
          }
          break;
        }
        currentReadPromise = void 0;
        if (chunk.value) {
          values.push(chunk.value);
        }
        if (chunk.done) {
          done = true;
          break;
        }
      }
      if (done && !("content-length" in resHeaderRecord)) {
        resHeaderRecord["content-length"] = values.reduce((acc, value) => acc + value.length, 0);
      }
    }
    outgoing.writeHead(res.status, resHeaderRecord);
    values.forEach((value) => {
      ;
      outgoing.write(value);
    });
    if (done) {
      outgoing.end();
    } else {
      if (values.length === 0) {
        flushHeaders(outgoing);
      }
      await writeFromReadableStreamDefaultReader(reader, outgoing, currentReadPromise);
    }
  } else if (resHeaderRecord[X_ALREADY_SENT]) {
  } else {
    outgoing.writeHead(res.status, resHeaderRecord);
    outgoing.end();
  }
  ;
  outgoing[outgoingEnded]?.();
};
var getRequestListener = (fetchCallback, options = {}) => {
  const autoCleanupIncoming = options.autoCleanupIncoming ?? true;
  if (options.overrideGlobalObjects !== false && global.Request !== Request2) {
    Object.defineProperty(global, "Request", {
      value: Request2
    });
    Object.defineProperty(global, "Response", {
      value: Response2
    });
  }
  return async (incoming, outgoing) => {
    let res, req;
    try {
      req = newRequest(incoming, options.hostname);
      let incomingEnded = !autoCleanupIncoming || incoming.method === "GET" || incoming.method === "HEAD";
      if (!incomingEnded) {
        ;
        incoming[wrapBodyStream] = true;
        incoming.on("end", () => {
          incomingEnded = true;
        });
        if (incoming instanceof Http2ServerRequest2) {
          ;
          outgoing[outgoingEnded] = () => {
            if (!incomingEnded) {
              setTimeout(() => {
                if (!incomingEnded) {
                  setTimeout(() => {
                    incoming.destroy();
                    outgoing.destroy();
                  });
                }
              });
            }
          };
        }
      }
      outgoing.on("close", () => {
        const abortController = req[abortControllerKey];
        if (abortController) {
          if (incoming.errored) {
            req[abortControllerKey].abort(incoming.errored.toString());
          } else if (!outgoing.writableFinished) {
            req[abortControllerKey].abort("Client connection prematurely closed.");
          }
        }
        if (!incomingEnded) {
          setTimeout(() => {
            if (!incomingEnded) {
              setTimeout(() => {
                incoming.destroy();
              });
            }
          });
        }
      });
      res = fetchCallback(req, { incoming, outgoing });
      if (cacheKey in res) {
        return responseViaCache(res, outgoing);
      }
    } catch (e) {
      if (!res) {
        if (options.errorHandler) {
          res = await options.errorHandler(req ? e : toRequestError(e));
          if (!res) {
            return;
          }
        } else if (!req) {
          res = handleRequestError();
        } else {
          res = handleFetchError(e);
        }
      } else {
        return handleResponseError(e, outgoing);
      }
    }
    try {
      return await responseViaResponseObject(res, outgoing, options);
    } catch (e) {
      return handleResponseError(e, outgoing);
    }
  };
};
var createAdaptorServer = (options) => {
  const fetchCallback = options.fetch;
  const requestListener = getRequestListener(fetchCallback, {
    hostname: options.hostname,
    overrideGlobalObjects: options.overrideGlobalObjects,
    autoCleanupIncoming: options.autoCleanupIncoming
  });
  const createServer = options.createServer || createServerHTTP;
  const server = createServer(options.serverOptions || {}, requestListener);
  return server;
};
var serve = (options, listeningListener) => {
  const server = createAdaptorServer(options);
  server.listen(options?.port ?? 3e3, options.hostname, () => {
    const serverInfo = server.address();
    listeningListener && listeningListener(serverInfo);
  });
  return server;
};

// src/app.ts
import { spawnSync } from "node:child_process";

// ../cloudflare-utils/src/utils/url.ts
function normalizeSearch(url) {
  if (url.search.length === 0) {
    return "";
  }
  const params = [];
  for (const [key, value] of url.searchParams.entries()) {
    if (value === "") {
      params.push(key);
    } else {
      params.push(`${key}=${encodeURIComponent(value)}`);
    }
  }
  return `?${params.join("&")}`;
}

// ../cloudflare-utils/src/proxy.ts
var ALLOW_AUTH_EXCLUDE_REQUEST_HEADERS = ["cookie", "origin", "host", "x-forwarded-for", "cf-connecting-ip"];
var DEFAULT_EXCLUDE_REQUEST_HEADERS = [...ALLOW_AUTH_EXCLUDE_REQUEST_HEADERS, "authorization"];
var DEFAULT_EXCLUDE_RESPONSE_HEADERS = ["set-cookie", "content-encoding", "content-length", "transfer-encoding"];
var SENTRY_HEADERS = ["sentry-trace", "baggage"];
var NULL_BODY_STATUS_CODES = [101, 103, 204, 205, 304];
async function proxyTo(request, config) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const prefix = config.prefix ?? "/";
  const targetPath = config.stripPrefix ? pathname.slice(prefix.length) : pathname;
  const stripPrefix = config.stripPrefix ?? false;
  const targetUrl = new URL(config.target);
  if (targetUrl.pathname !== "/") {
    throw new Error(`Target URL ${config.target} has a pathname that is ignored.`);
  }
  targetUrl.pathname = targetPath;
  targetUrl.search = normalizeSearch(url);
  const isHalfDuplex = request.method !== "GET" && request.method !== "HEAD";
  const response = await fetch(targetUrl, {
    method: request.method,
    redirect: "manual",
    headers: transformRequestHeaders(request.headers, config.request),
    body: isHalfDuplex ? request.body : void 0,
    duplex: isHalfDuplex ? "half" : void 0,
    signal: request.signal
  });
  const body = NULL_BODY_STATUS_CODES.includes(response.status) ? null : response.body;
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: transformResponseHeaders(
      response.headers,
      {
        sourceBase: new URL(stripPrefix ? prefix : "", url.origin),
        targetBase: new URL(stripPrefix ? prefix : "", config.target)
      },
      config.response
    )
  });
}
function transformRequestHeaders(headers, { excludeHeaders = DEFAULT_EXCLUDE_REQUEST_HEADERS, addHeaders = {} } = {}) {
  return new Headers({
    ...Object.fromEntries(
      Array.from(headers.entries()).filter(
        ([key]) => !excludeHeaders.includes(key.toLowerCase()) && !SENTRY_HEADERS.includes(key.toLowerCase())
      )
    ),
    ...addHeaders
  });
}
function transformResponseHeaders(headers, { sourceBase, targetBase }, { excludeHeaders = DEFAULT_EXCLUDE_RESPONSE_HEADERS, addHeaders = {} } = {}) {
  const newHeaders = new Headers();
  for (const [key, value] of headers.entries()) {
    if (!excludeHeaders.includes(key.toLowerCase())) {
      newHeaders.set(key, value);
    }
  }
  for (const [key, value] of Object.entries(addHeaders)) {
    newHeaders.set(key, value);
  }
  const location = headers.get("location");
  let locationURL;
  if (location) {
    try {
      locationURL = new URL(location);
    } catch {
    }
  }
  if (locationURL && locationURL.origin === targetBase.origin) {
    locationURL.hostname = sourceBase.hostname;
    locationURL.port = sourceBase.port;
    locationURL.protocol = sourceBase.protocol;
    newHeaders.set("location", locationURL.toString());
  }
  return newHeaders;
}

// src/app.ts
import * as Sentry6 from "@sentry/node";

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/compose.js
var compose = (middleware, onError, onNotFound) => {
  return (context, next) => {
    let index = -1;
    return dispatch(0);
    async function dispatch(i) {
      if (i <= index) {
        throw new Error("next() called multiple times");
      }
      index = i;
      let res;
      let isError = false;
      let handler;
      if (middleware[i]) {
        handler = middleware[i][0][0];
        context.req.routeIndex = i;
      } else {
        handler = i === middleware.length && next || void 0;
      }
      if (handler) {
        try {
          res = await handler(context, () => dispatch(i + 1));
        } catch (err) {
          if (err instanceof Error && onError) {
            context.error = err;
            res = await onError(err, context);
            isError = true;
          } else {
            throw err;
          }
        }
      } else {
        if (context.finalized === false && onNotFound) {
          res = await onNotFound(context);
        }
      }
      if (res && (context.finalized === false || isError)) {
        context.res = res;
      }
      return context;
    }
  };
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/request/constants.js
var GET_MATCH_RESULT = Symbol();

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/body.js
var parseBody = async (request, options = /* @__PURE__ */ Object.create(null)) => {
  const { all = false, dot = false } = options;
  const headers = request instanceof HonoRequest ? request.raw.headers : request.headers;
  const contentType = headers.get("Content-Type");
  if (contentType?.startsWith("multipart/form-data") || contentType?.startsWith("application/x-www-form-urlencoded")) {
    return parseFormData(request, { all, dot });
  }
  return {};
};
async function parseFormData(request, options) {
  const formData = await request.formData();
  if (formData) {
    return convertFormDataToBodyData(formData, options);
  }
  return {};
}
function convertFormDataToBodyData(formData, options) {
  const form = /* @__PURE__ */ Object.create(null);
  formData.forEach((value, key) => {
    const shouldParseAllValues = options.all || key.endsWith("[]");
    if (!shouldParseAllValues) {
      form[key] = value;
    } else {
      handleParsingAllValues(form, key, value);
    }
  });
  if (options.dot) {
    Object.entries(form).forEach(([key, value]) => {
      const shouldParseDotValues = key.includes(".");
      if (shouldParseDotValues) {
        handleParsingNestedValues(form, key, value);
        delete form[key];
      }
    });
  }
  return form;
}
var handleParsingAllValues = (form, key, value) => {
  if (form[key] !== void 0) {
    if (Array.isArray(form[key])) {
      ;
      form[key].push(value);
    } else {
      form[key] = [form[key], value];
    }
  } else {
    if (!key.endsWith("[]")) {
      form[key] = value;
    } else {
      form[key] = [value];
    }
  }
};
var handleParsingNestedValues = (form, key, value) => {
  let nestedForm = form;
  const keys = key.split(".");
  keys.forEach((key2, index) => {
    if (index === keys.length - 1) {
      nestedForm[key2] = value;
    } else {
      if (!nestedForm[key2] || typeof nestedForm[key2] !== "object" || Array.isArray(nestedForm[key2]) || nestedForm[key2] instanceof File) {
        nestedForm[key2] = /* @__PURE__ */ Object.create(null);
      }
      nestedForm = nestedForm[key2];
    }
  });
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/url.js
var splitPath = (path) => {
  const paths = path.split("/");
  if (paths[0] === "") {
    paths.shift();
  }
  return paths;
};
var splitRoutingPath = (routePath) => {
  const { groups, path } = extractGroupsFromPath(routePath);
  const paths = splitPath(path);
  return replaceGroupMarks(paths, groups);
};
var extractGroupsFromPath = (path) => {
  const groups = [];
  path = path.replace(/\{[^}]+\}/g, (match, index) => {
    const mark = `@${index}`;
    groups.push([mark, match]);
    return mark;
  });
  return { groups, path };
};
var replaceGroupMarks = (paths, groups) => {
  for (let i = groups.length - 1; i >= 0; i--) {
    const [mark] = groups[i];
    for (let j = paths.length - 1; j >= 0; j--) {
      if (paths[j].includes(mark)) {
        paths[j] = paths[j].replace(mark, groups[i][1]);
        break;
      }
    }
  }
  return paths;
};
var patternCache = {};
var getPattern = (label, next) => {
  if (label === "*") {
    return "*";
  }
  const match = label.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
  if (match) {
    const cacheKey2 = `${label}#${next}`;
    if (!patternCache[cacheKey2]) {
      if (match[2]) {
        patternCache[cacheKey2] = next && next[0] !== ":" && next[0] !== "*" ? [cacheKey2, match[1], new RegExp(`^${match[2]}(?=/${next})`)] : [label, match[1], new RegExp(`^${match[2]}$`)];
      } else {
        patternCache[cacheKey2] = [label, match[1], true];
      }
    }
    return patternCache[cacheKey2];
  }
  return null;
};
var tryDecode = (str, decoder) => {
  try {
    return decoder(str);
  } catch {
    return str.replace(/(?:%[0-9A-Fa-f]{2})+/g, (match) => {
      try {
        return decoder(match);
      } catch {
        return match;
      }
    });
  }
};
var tryDecodeURI = (str) => tryDecode(str, decodeURI);
var getPath = (request) => {
  const url = request.url;
  const start = url.indexOf(
    "/",
    url.charCodeAt(9) === 58 ? 13 : 8
  );
  let i = start;
  for (; i < url.length; i++) {
    const charCode = url.charCodeAt(i);
    if (charCode === 37) {
      const queryIndex = url.indexOf("?", i);
      const path = url.slice(start, queryIndex === -1 ? void 0 : queryIndex);
      return tryDecodeURI(path.includes("%25") ? path.replace(/%25/g, "%2525") : path);
    } else if (charCode === 63) {
      break;
    }
  }
  return url.slice(start, i);
};
var getPathNoStrict = (request) => {
  const result = getPath(request);
  return result.length > 1 && result.at(-1) === "/" ? result.slice(0, -1) : result;
};
var mergePath = (base, sub, ...rest) => {
  if (rest.length) {
    sub = mergePath(sub, ...rest);
  }
  return `${base?.[0] === "/" ? "" : "/"}${base}${sub === "/" ? "" : `${base?.at(-1) === "/" ? "" : "/"}${sub?.[0] === "/" ? sub.slice(1) : sub}`}`;
};
var checkOptionalParameter = (path) => {
  if (path.charCodeAt(path.length - 1) !== 63 || !path.includes(":")) {
    return null;
  }
  const segments = path.split("/");
  const results = [];
  let basePath = "";
  segments.forEach((segment) => {
    if (segment !== "" && !/\:/.test(segment)) {
      basePath += "/" + segment;
    } else if (/\:/.test(segment)) {
      if (/\?/.test(segment)) {
        if (results.length === 0 && basePath === "") {
          results.push("/");
        } else {
          results.push(basePath);
        }
        const optionalSegment = segment.replace("?", "");
        basePath += "/" + optionalSegment;
        results.push(basePath);
      } else {
        basePath += "/" + segment;
      }
    }
  });
  return results.filter((v, i, a) => a.indexOf(v) === i);
};
var _decodeURI = (value) => {
  if (!/[%+]/.test(value)) {
    return value;
  }
  if (value.indexOf("+") !== -1) {
    value = value.replace(/\+/g, " ");
  }
  return value.indexOf("%") !== -1 ? tryDecode(value, decodeURIComponent_) : value;
};
var _getQueryParam = (url, key, multiple) => {
  let encoded;
  if (!multiple && key && !/[%+]/.test(key)) {
    let keyIndex2 = url.indexOf(`?${key}`, 8);
    if (keyIndex2 === -1) {
      keyIndex2 = url.indexOf(`&${key}`, 8);
    }
    while (keyIndex2 !== -1) {
      const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
      if (trailingKeyCode === 61) {
        const valueIndex = keyIndex2 + key.length + 2;
        const endIndex = url.indexOf("&", valueIndex);
        return _decodeURI(url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex));
      } else if (trailingKeyCode == 38 || isNaN(trailingKeyCode)) {
        return "";
      }
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    encoded = /[%+]/.test(url);
    if (!encoded) {
      return void 0;
    }
  }
  const results = {};
  encoded ??= /[%+]/.test(url);
  let keyIndex = url.indexOf("?", 8);
  while (keyIndex !== -1) {
    const nextKeyIndex = url.indexOf("&", keyIndex + 1);
    let valueIndex = url.indexOf("=", keyIndex);
    if (valueIndex > nextKeyIndex && nextKeyIndex !== -1) {
      valueIndex = -1;
    }
    let name2 = url.slice(
      keyIndex + 1,
      valueIndex === -1 ? nextKeyIndex === -1 ? void 0 : nextKeyIndex : valueIndex
    );
    if (encoded) {
      name2 = _decodeURI(name2);
    }
    keyIndex = nextKeyIndex;
    if (name2 === "") {
      continue;
    }
    let value;
    if (valueIndex === -1) {
      value = "";
    } else {
      value = url.slice(valueIndex + 1, nextKeyIndex === -1 ? void 0 : nextKeyIndex);
      if (encoded) {
        value = _decodeURI(value);
      }
    }
    if (multiple) {
      if (!(results[name2] && Array.isArray(results[name2]))) {
        results[name2] = [];
      }
      ;
      results[name2].push(value);
    } else {
      results[name2] ??= value;
    }
  }
  return key ? results[key] : results;
};
var getQueryParam = _getQueryParam;
var getQueryParams = (url, key) => {
  return _getQueryParam(url, key, true);
};
var decodeURIComponent_ = decodeURIComponent;

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/request.js
var tryDecodeURIComponent = (str) => tryDecode(str, decodeURIComponent_);
var HonoRequest = class {
  raw;
  #validatedData;
  #matchResult;
  routeIndex = 0;
  path;
  bodyCache = {};
  constructor(request, path = "/", matchResult = [[]]) {
    this.raw = request;
    this.path = path;
    this.#matchResult = matchResult;
    this.#validatedData = {};
  }
  param(key) {
    return key ? this.#getDecodedParam(key) : this.#getAllDecodedParams();
  }
  #getDecodedParam(key) {
    const paramKey = this.#matchResult[0][this.routeIndex][1][key];
    const param = this.#getParamValue(paramKey);
    return param ? /\%/.test(param) ? tryDecodeURIComponent(param) : param : void 0;
  }
  #getAllDecodedParams() {
    const decoded = {};
    const keys = Object.keys(this.#matchResult[0][this.routeIndex][1]);
    for (const key of keys) {
      const value = this.#getParamValue(this.#matchResult[0][this.routeIndex][1][key]);
      if (value && typeof value === "string") {
        decoded[key] = /\%/.test(value) ? tryDecodeURIComponent(value) : value;
      }
    }
    return decoded;
  }
  #getParamValue(paramKey) {
    return this.#matchResult[1] ? this.#matchResult[1][paramKey] : paramKey;
  }
  query(key) {
    return getQueryParam(this.url, key);
  }
  queries(key) {
    return getQueryParams(this.url, key);
  }
  header(name2) {
    if (name2) {
      return this.raw.headers.get(name2) ?? void 0;
    }
    const headerData = {};
    this.raw.headers.forEach((value, key) => {
      headerData[key] = value;
    });
    return headerData;
  }
  async parseBody(options) {
    return this.bodyCache.parsedBody ??= await parseBody(this, options);
  }
  #cachedBody = (key) => {
    const { bodyCache, raw: raw2 } = this;
    const cachedBody = bodyCache[key];
    if (cachedBody) {
      return cachedBody;
    }
    const anyCachedKey = Object.keys(bodyCache)[0];
    if (anyCachedKey) {
      return bodyCache[anyCachedKey].then((body) => {
        if (anyCachedKey === "json") {
          body = JSON.stringify(body);
        }
        return new Response(body)[key]();
      });
    }
    return bodyCache[key] = raw2[key]();
  };
  json() {
    return this.#cachedBody("text").then((text) => JSON.parse(text));
  }
  text() {
    return this.#cachedBody("text");
  }
  arrayBuffer() {
    return this.#cachedBody("arrayBuffer");
  }
  blob() {
    return this.#cachedBody("blob");
  }
  formData() {
    return this.#cachedBody("formData");
  }
  addValidatedData(target, data) {
    this.#validatedData[target] = data;
  }
  valid(target) {
    return this.#validatedData[target];
  }
  get url() {
    return this.raw.url;
  }
  get method() {
    return this.raw.method;
  }
  get [GET_MATCH_RESULT]() {
    return this.#matchResult;
  }
  get matchedRoutes() {
    return this.#matchResult[0].map(([[, route]]) => route);
  }
  get routePath() {
    return this.#matchResult[0].map(([[, route]]) => route)[this.routeIndex].path;
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/html.js
var HtmlEscapedCallbackPhase = {
  Stringify: 1,
  BeforeStream: 2,
  Stream: 3
};
var raw = (value, callbacks) => {
  const escapedString = new String(value);
  escapedString.isEscaped = true;
  escapedString.callbacks = callbacks;
  return escapedString;
};
var resolveCallback = async (str, phase, preserveCallbacks, context, buffer) => {
  if (typeof str === "object" && !(str instanceof String)) {
    if (!(str instanceof Promise)) {
      str = str.toString();
    }
    if (str instanceof Promise) {
      str = await str;
    }
  }
  const callbacks = str.callbacks;
  if (!callbacks?.length) {
    return Promise.resolve(str);
  }
  if (buffer) {
    buffer[0] += str;
  } else {
    buffer = [str];
  }
  const resStr = Promise.all(callbacks.map((c) => c({ phase, buffer, context }))).then(
    (res) => Promise.all(
      res.filter(Boolean).map((str2) => resolveCallback(str2, phase, false, context, buffer))
    ).then(() => buffer[0])
  );
  if (preserveCallbacks) {
    return raw(await resStr, callbacks);
  } else {
    return resStr;
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/context.js
var TEXT_PLAIN = "text/plain; charset=UTF-8";
var setDefaultContentType = (contentType, headers) => {
  return {
    "Content-Type": contentType,
    ...headers
  };
};
var Context = class {
  #rawRequest;
  #req;
  env = {};
  #var;
  finalized = false;
  error;
  #status;
  #executionCtx;
  #res;
  #layout;
  #renderer;
  #notFoundHandler;
  #preparedHeaders;
  #matchResult;
  #path;
  constructor(req, options) {
    this.#rawRequest = req;
    if (options) {
      this.#executionCtx = options.executionCtx;
      this.env = options.env;
      this.#notFoundHandler = options.notFoundHandler;
      this.#path = options.path;
      this.#matchResult = options.matchResult;
    }
  }
  get req() {
    this.#req ??= new HonoRequest(this.#rawRequest, this.#path, this.#matchResult);
    return this.#req;
  }
  get event() {
    if (this.#executionCtx && "respondWith" in this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no FetchEvent");
    }
  }
  get executionCtx() {
    if (this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no ExecutionContext");
    }
  }
  get res() {
    return this.#res ||= new Response(null, {
      headers: this.#preparedHeaders ??= new Headers()
    });
  }
  set res(_res) {
    if (this.#res && _res) {
      _res = new Response(_res.body, _res);
      for (const [k, v] of this.#res.headers.entries()) {
        if (k === "content-type") {
          continue;
        }
        if (k === "set-cookie") {
          const cookies = this.#res.headers.getSetCookie();
          _res.headers.delete("set-cookie");
          for (const cookie of cookies) {
            _res.headers.append("set-cookie", cookie);
          }
        } else {
          _res.headers.set(k, v);
        }
      }
    }
    this.#res = _res;
    this.finalized = true;
  }
  render = (...args) => {
    this.#renderer ??= (content) => this.html(content);
    return this.#renderer(...args);
  };
  setLayout = (layout) => this.#layout = layout;
  getLayout = () => this.#layout;
  setRenderer = (renderer) => {
    this.#renderer = renderer;
  };
  header = (name2, value, options) => {
    if (this.finalized) {
      this.#res = new Response(this.#res.body, this.#res);
    }
    const headers = this.#res ? this.#res.headers : this.#preparedHeaders ??= new Headers();
    if (value === void 0) {
      headers.delete(name2);
    } else if (options?.append) {
      headers.append(name2, value);
    } else {
      headers.set(name2, value);
    }
  };
  status = (status) => {
    this.#status = status;
  };
  set = (key, value) => {
    this.#var ??= /* @__PURE__ */ new Map();
    this.#var.set(key, value);
  };
  get = (key) => {
    return this.#var ? this.#var.get(key) : void 0;
  };
  get var() {
    if (!this.#var) {
      return {};
    }
    return Object.fromEntries(this.#var);
  }
  #newResponse(data, arg, headers) {
    const responseHeaders = this.#res ? new Headers(this.#res.headers) : this.#preparedHeaders ?? new Headers();
    if (typeof arg === "object" && "headers" in arg) {
      const argHeaders = arg.headers instanceof Headers ? arg.headers : new Headers(arg.headers);
      for (const [key, value] of argHeaders) {
        if (key.toLowerCase() === "set-cookie") {
          responseHeaders.append(key, value);
        } else {
          responseHeaders.set(key, value);
        }
      }
    }
    if (headers) {
      for (const [k, v] of Object.entries(headers)) {
        if (typeof v === "string") {
          responseHeaders.set(k, v);
        } else {
          responseHeaders.delete(k);
          for (const v2 of v) {
            responseHeaders.append(k, v2);
          }
        }
      }
    }
    const status = typeof arg === "number" ? arg : arg?.status ?? this.#status;
    return new Response(data, { status, headers: responseHeaders });
  }
  newResponse = (...args) => this.#newResponse(...args);
  body = (data, arg, headers) => this.#newResponse(data, arg, headers);
  text = (text, arg, headers) => {
    return !this.#preparedHeaders && !this.#status && !arg && !headers && !this.finalized ? new Response(text) : this.#newResponse(
      text,
      arg,
      setDefaultContentType(TEXT_PLAIN, headers)
    );
  };
  json = (object, arg, headers) => {
    return this.#newResponse(
      JSON.stringify(object),
      arg,
      setDefaultContentType("application/json", headers)
    );
  };
  html = (html, arg, headers) => {
    const res = (html2) => this.#newResponse(html2, arg, setDefaultContentType("text/html; charset=UTF-8", headers));
    return typeof html === "object" ? resolveCallback(html, HtmlEscapedCallbackPhase.Stringify, false, {}).then(res) : res(html);
  };
  redirect = (location, status) => {
    const locationString = String(location);
    this.header(
      "Location",
      !/[^\x00-\xFF]/.test(locationString) ? locationString : encodeURI(locationString)
    );
    return this.newResponse(null, status ?? 302);
  };
  notFound = () => {
    this.#notFoundHandler ??= () => new Response();
    return this.#notFoundHandler(this);
  };
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router.js
var METHOD_NAME_ALL = "ALL";
var METHOD_NAME_ALL_LOWERCASE = "all";
var METHODS = ["get", "post", "put", "delete", "options", "patch"];
var MESSAGE_MATCHER_IS_ALREADY_BUILT = "Can not add a route since the matcher is already built.";
var UnsupportedPathError = class extends Error {
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/constants.js
var COMPOSED_HANDLER = "__COMPOSED_HANDLER";

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/hono-base.js
var notFoundHandler = (c) => {
  return c.text("404 Not Found", 404);
};
var errorHandler = (err, c) => {
  if ("getResponse" in err) {
    const res = err.getResponse();
    return c.newResponse(res.body, res);
  }
  console.error(err);
  return c.text("Internal Server Error", 500);
};
var Hono = class {
  get;
  post;
  put;
  delete;
  options;
  patch;
  all;
  on;
  use;
  router;
  getPath;
  _basePath = "/";
  #path = "/";
  routes = [];
  constructor(options = {}) {
    const allMethods = [...METHODS, METHOD_NAME_ALL_LOWERCASE];
    allMethods.forEach((method) => {
      this[method] = (args1, ...args) => {
        if (typeof args1 === "string") {
          this.#path = args1;
        } else {
          this.#addRoute(method, this.#path, args1);
        }
        args.forEach((handler) => {
          this.#addRoute(method, this.#path, handler);
        });
        return this;
      };
    });
    this.on = (method, path, ...handlers) => {
      for (const p of [path].flat()) {
        this.#path = p;
        for (const m of [method].flat()) {
          handlers.map((handler) => {
            this.#addRoute(m.toUpperCase(), this.#path, handler);
          });
        }
      }
      return this;
    };
    this.use = (arg1, ...handlers) => {
      if (typeof arg1 === "string") {
        this.#path = arg1;
      } else {
        this.#path = "*";
        handlers.unshift(arg1);
      }
      handlers.forEach((handler) => {
        this.#addRoute(METHOD_NAME_ALL, this.#path, handler);
      });
      return this;
    };
    const { strict, ...optionsWithoutStrict } = options;
    Object.assign(this, optionsWithoutStrict);
    this.getPath = strict ?? true ? options.getPath ?? getPath : getPathNoStrict;
  }
  #clone() {
    const clone = new Hono({
      router: this.router,
      getPath: this.getPath
    });
    clone.errorHandler = this.errorHandler;
    clone.#notFoundHandler = this.#notFoundHandler;
    clone.routes = this.routes;
    return clone;
  }
  #notFoundHandler = notFoundHandler;
  errorHandler = errorHandler;
  route(path, app2) {
    const subApp = this.basePath(path);
    app2.routes.map((r) => {
      let handler;
      if (app2.errorHandler === errorHandler) {
        handler = r.handler;
      } else {
        handler = async (c, next) => (await compose([], app2.errorHandler)(c, () => r.handler(c, next))).res;
        handler[COMPOSED_HANDLER] = r.handler;
      }
      subApp.#addRoute(r.method, r.path, handler);
    });
    return this;
  }
  basePath(path) {
    const subApp = this.#clone();
    subApp._basePath = mergePath(this._basePath, path);
    return subApp;
  }
  onError = (handler) => {
    this.errorHandler = handler;
    return this;
  };
  notFound = (handler) => {
    this.#notFoundHandler = handler;
    return this;
  };
  mount(path, applicationHandler, options) {
    let replaceRequest;
    let optionHandler;
    if (options) {
      if (typeof options === "function") {
        optionHandler = options;
      } else {
        optionHandler = options.optionHandler;
        if (options.replaceRequest === false) {
          replaceRequest = (request) => request;
        } else {
          replaceRequest = options.replaceRequest;
        }
      }
    }
    const getOptions = optionHandler ? (c) => {
      const options2 = optionHandler(c);
      return Array.isArray(options2) ? options2 : [options2];
    } : (c) => {
      let executionContext = void 0;
      try {
        executionContext = c.executionCtx;
      } catch {
      }
      return [c.env, executionContext];
    };
    replaceRequest ||= (() => {
      const mergedPath = mergePath(this._basePath, path);
      const pathPrefixLength = mergedPath === "/" ? 0 : mergedPath.length;
      return (request) => {
        const url = new URL(request.url);
        url.pathname = url.pathname.slice(pathPrefixLength) || "/";
        return new Request(url, request);
      };
    })();
    const handler = async (c, next) => {
      const res = await applicationHandler(replaceRequest(c.req.raw), ...getOptions(c));
      if (res) {
        return res;
      }
      await next();
    };
    this.#addRoute(METHOD_NAME_ALL, mergePath(path, "*"), handler);
    return this;
  }
  #addRoute(method, path, handler) {
    method = method.toUpperCase();
    path = mergePath(this._basePath, path);
    const r = { basePath: this._basePath, path, method, handler };
    this.router.add(method, path, [handler, r]);
    this.routes.push(r);
  }
  #handleError(err, c) {
    if (err instanceof Error) {
      return this.errorHandler(err, c);
    }
    throw err;
  }
  #dispatch(request, executionCtx, env, method) {
    if (method === "HEAD") {
      return (async () => new Response(null, await this.#dispatch(request, executionCtx, env, "GET")))();
    }
    const path = this.getPath(request, { env });
    const matchResult = this.router.match(method, path);
    const c = new Context(request, {
      path,
      matchResult,
      env,
      executionCtx,
      notFoundHandler: this.#notFoundHandler
    });
    if (matchResult[0].length === 1) {
      let res;
      try {
        res = matchResult[0][0][0][0](c, async () => {
          c.res = await this.#notFoundHandler(c);
        });
      } catch (err) {
        return this.#handleError(err, c);
      }
      return res instanceof Promise ? res.then(
        (resolved) => resolved || (c.finalized ? c.res : this.#notFoundHandler(c))
      ).catch((err) => this.#handleError(err, c)) : res ?? this.#notFoundHandler(c);
    }
    const composed = compose(matchResult[0], this.errorHandler, this.#notFoundHandler);
    return (async () => {
      try {
        const context = await composed(c);
        if (!context.finalized) {
          throw new Error(
            "Context is not finalized. Did you forget to return a Response object or `await next()`?"
          );
        }
        return context.res;
      } catch (err) {
        return this.#handleError(err, c);
      }
    })();
  }
  fetch = (request, ...rest) => {
    return this.#dispatch(request, rest[1], rest[0], request.method);
  };
  request = (input, requestInit, Env, executionCtx) => {
    if (input instanceof Request) {
      return this.fetch(requestInit ? new Request(input, requestInit) : input, Env, executionCtx);
    }
    input = input.toString();
    return this.fetch(
      new Request(
        /^https?:\/\//.test(input) ? input : `http://localhost${mergePath("/", input)}`,
        requestInit
      ),
      Env,
      executionCtx
    );
  };
  fire = () => {
    addEventListener("fetch", (event) => {
      event.respondWith(this.#dispatch(event.request, event, void 0, event.request.method));
    });
  };
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/reg-exp-router/node.js
var LABEL_REG_EXP_STR = "[^/]+";
var ONLY_WILDCARD_REG_EXP_STR = ".*";
var TAIL_WILDCARD_REG_EXP_STR = "(?:|/.*)";
var PATH_ERROR = Symbol();
var regExpMetaChars = new Set(".\\+*[^]$()");
function compareKey(a, b) {
  if (a.length === 1) {
    return b.length === 1 ? a < b ? -1 : 1 : -1;
  }
  if (b.length === 1) {
    return 1;
  }
  if (a === ONLY_WILDCARD_REG_EXP_STR || a === TAIL_WILDCARD_REG_EXP_STR) {
    return 1;
  } else if (b === ONLY_WILDCARD_REG_EXP_STR || b === TAIL_WILDCARD_REG_EXP_STR) {
    return -1;
  }
  if (a === LABEL_REG_EXP_STR) {
    return 1;
  } else if (b === LABEL_REG_EXP_STR) {
    return -1;
  }
  return a.length === b.length ? a < b ? -1 : 1 : b.length - a.length;
}
var Node = class {
  #index;
  #varIndex;
  #children = /* @__PURE__ */ Object.create(null);
  insert(tokens, index, paramMap, context, pathErrorCheckOnly) {
    if (tokens.length === 0) {
      if (this.#index !== void 0) {
        throw PATH_ERROR;
      }
      if (pathErrorCheckOnly) {
        return;
      }
      this.#index = index;
      return;
    }
    const [token, ...restTokens] = tokens;
    const pattern = token === "*" ? restTokens.length === 0 ? ["", "", ONLY_WILDCARD_REG_EXP_STR] : ["", "", LABEL_REG_EXP_STR] : token === "/*" ? ["", "", TAIL_WILDCARD_REG_EXP_STR] : token.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
    let node;
    if (pattern) {
      const name2 = pattern[1];
      let regexpStr = pattern[2] || LABEL_REG_EXP_STR;
      if (name2 && pattern[2]) {
        if (regexpStr === ".*") {
          throw PATH_ERROR;
        }
        regexpStr = regexpStr.replace(/^\((?!\?:)(?=[^)]+\)$)/, "(?:");
        if (/\((?!\?:)/.test(regexpStr)) {
          throw PATH_ERROR;
        }
      }
      node = this.#children[regexpStr];
      if (!node) {
        if (Object.keys(this.#children).some(
          (k) => k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[regexpStr] = new Node();
        if (name2 !== "") {
          node.#varIndex = context.varIndex++;
        }
      }
      if (!pathErrorCheckOnly && name2 !== "") {
        paramMap.push([name2, node.#varIndex]);
      }
    } else {
      node = this.#children[token];
      if (!node) {
        if (Object.keys(this.#children).some(
          (k) => k.length > 1 && k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
        )) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[token] = new Node();
      }
    }
    node.insert(restTokens, index, paramMap, context, pathErrorCheckOnly);
  }
  buildRegExpStr() {
    const childKeys = Object.keys(this.#children).sort(compareKey);
    const strList = childKeys.map((k) => {
      const c = this.#children[k];
      return (typeof c.#varIndex === "number" ? `(${k})@${c.#varIndex}` : regExpMetaChars.has(k) ? `\\${k}` : k) + c.buildRegExpStr();
    });
    if (typeof this.#index === "number") {
      strList.unshift(`#${this.#index}`);
    }
    if (strList.length === 0) {
      return "";
    }
    if (strList.length === 1) {
      return strList[0];
    }
    return "(?:" + strList.join("|") + ")";
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/reg-exp-router/trie.js
var Trie = class {
  #context = { varIndex: 0 };
  #root = new Node();
  insert(path, index, pathErrorCheckOnly) {
    const paramAssoc = [];
    const groups = [];
    for (let i = 0; ; ) {
      let replaced = false;
      path = path.replace(/\{[^}]+\}/g, (m) => {
        const mark = `@\\${i}`;
        groups[i] = [mark, m];
        i++;
        replaced = true;
        return mark;
      });
      if (!replaced) {
        break;
      }
    }
    const tokens = path.match(/(?::[^\/]+)|(?:\/\*$)|./g) || [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const [mark] = groups[i];
      for (let j = tokens.length - 1; j >= 0; j--) {
        if (tokens[j].indexOf(mark) !== -1) {
          tokens[j] = tokens[j].replace(mark, groups[i][1]);
          break;
        }
      }
    }
    this.#root.insert(tokens, index, paramAssoc, this.#context, pathErrorCheckOnly);
    return paramAssoc;
  }
  buildRegExp() {
    let regexp = this.#root.buildRegExpStr();
    if (regexp === "") {
      return [/^$/, [], []];
    }
    let captureIndex = 0;
    const indexReplacementMap = [];
    const paramReplacementMap = [];
    regexp = regexp.replace(/#(\d+)|@(\d+)|\.\*\$/g, (_, handlerIndex, paramIndex) => {
      if (handlerIndex !== void 0) {
        indexReplacementMap[++captureIndex] = Number(handlerIndex);
        return "$()";
      }
      if (paramIndex !== void 0) {
        paramReplacementMap[Number(paramIndex)] = ++captureIndex;
        return "";
      }
      return "";
    });
    return [new RegExp(`^${regexp}`), indexReplacementMap, paramReplacementMap];
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/reg-exp-router/router.js
var emptyParam = [];
var nullMatcher = [/^$/, [], /* @__PURE__ */ Object.create(null)];
var wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
function buildWildcardRegExp(path) {
  return wildcardRegExpCache[path] ??= new RegExp(
    path === "*" ? "" : `^${path.replace(
      /\/\*$|([.\\+*[^\]$()])/g,
      (_, metaChar) => metaChar ? `\\${metaChar}` : "(?:|/.*)"
    )}$`
  );
}
function clearWildcardRegExpCache() {
  wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
}
function buildMatcherFromPreprocessedRoutes(routes) {
  const trie = new Trie();
  const handlerData = [];
  if (routes.length === 0) {
    return nullMatcher;
  }
  const routesWithStaticPathFlag = routes.map(
    (route) => [!/\*|\/:/.test(route[0]), ...route]
  ).sort(
    ([isStaticA, pathA], [isStaticB, pathB]) => isStaticA ? 1 : isStaticB ? -1 : pathA.length - pathB.length
  );
  const staticMap = /* @__PURE__ */ Object.create(null);
  for (let i = 0, j = -1, len = routesWithStaticPathFlag.length; i < len; i++) {
    const [pathErrorCheckOnly, path, handlers] = routesWithStaticPathFlag[i];
    if (pathErrorCheckOnly) {
      staticMap[path] = [handlers.map(([h]) => [h, /* @__PURE__ */ Object.create(null)]), emptyParam];
    } else {
      j++;
    }
    let paramAssoc;
    try {
      paramAssoc = trie.insert(path, j, pathErrorCheckOnly);
    } catch (e) {
      throw e === PATH_ERROR ? new UnsupportedPathError(path) : e;
    }
    if (pathErrorCheckOnly) {
      continue;
    }
    handlerData[j] = handlers.map(([h, paramCount]) => {
      const paramIndexMap = /* @__PURE__ */ Object.create(null);
      paramCount -= 1;
      for (; paramCount >= 0; paramCount--) {
        const [key, value] = paramAssoc[paramCount];
        paramIndexMap[key] = value;
      }
      return [h, paramIndexMap];
    });
  }
  const [regexp, indexReplacementMap, paramReplacementMap] = trie.buildRegExp();
  for (let i = 0, len = handlerData.length; i < len; i++) {
    for (let j = 0, len2 = handlerData[i].length; j < len2; j++) {
      const map = handlerData[i][j]?.[1];
      if (!map) {
        continue;
      }
      const keys = Object.keys(map);
      for (let k = 0, len3 = keys.length; k < len3; k++) {
        map[keys[k]] = paramReplacementMap[map[keys[k]]];
      }
    }
  }
  const handlerMap = [];
  for (const i in indexReplacementMap) {
    handlerMap[i] = handlerData[indexReplacementMap[i]];
  }
  return [regexp, handlerMap, staticMap];
}
function findMiddleware(middleware, path) {
  if (!middleware) {
    return void 0;
  }
  for (const k of Object.keys(middleware).sort((a, b) => b.length - a.length)) {
    if (buildWildcardRegExp(k).test(path)) {
      return [...middleware[k]];
    }
  }
  return void 0;
}
var RegExpRouter = class {
  name = "RegExpRouter";
  #middleware;
  #routes;
  constructor() {
    this.#middleware = { [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null) };
    this.#routes = { [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null) };
  }
  add(method, path, handler) {
    const middleware = this.#middleware;
    const routes = this.#routes;
    if (!middleware || !routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    if (!middleware[method]) {
      ;
      [middleware, routes].forEach((handlerMap) => {
        handlerMap[method] = /* @__PURE__ */ Object.create(null);
        Object.keys(handlerMap[METHOD_NAME_ALL]).forEach((p) => {
          handlerMap[method][p] = [...handlerMap[METHOD_NAME_ALL][p]];
        });
      });
    }
    if (path === "/*") {
      path = "*";
    }
    const paramCount = (path.match(/\/:/g) || []).length;
    if (/\*$/.test(path)) {
      const re = buildWildcardRegExp(path);
      if (method === METHOD_NAME_ALL) {
        Object.keys(middleware).forEach((m) => {
          middleware[m][path] ||= findMiddleware(middleware[m], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || [];
        });
      } else {
        middleware[method][path] ||= findMiddleware(middleware[method], path) || findMiddleware(middleware[METHOD_NAME_ALL], path) || [];
      }
      Object.keys(middleware).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(middleware[m]).forEach((p) => {
            re.test(p) && middleware[m][p].push([handler, paramCount]);
          });
        }
      });
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(routes[m]).forEach(
            (p) => re.test(p) && routes[m][p].push([handler, paramCount])
          );
        }
      });
      return;
    }
    const paths = checkOptionalParameter(path) || [path];
    for (let i = 0, len = paths.length; i < len; i++) {
      const path2 = paths[i];
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          routes[m][path2] ||= [
            ...findMiddleware(middleware[m], path2) || findMiddleware(middleware[METHOD_NAME_ALL], path2) || []
          ];
          routes[m][path2].push([handler, paramCount - len + i + 1]);
        }
      });
    }
  }
  match(method, path) {
    clearWildcardRegExpCache();
    const matchers = this.#buildAllMatchers();
    this.match = (method2, path2) => {
      const matcher = matchers[method2] || matchers[METHOD_NAME_ALL];
      const staticMatch = matcher[2][path2];
      if (staticMatch) {
        return staticMatch;
      }
      const match = path2.match(matcher[0]);
      if (!match) {
        return [[], emptyParam];
      }
      const index = match.indexOf("", 1);
      return [matcher[1][index], match];
    };
    return this.match(method, path);
  }
  #buildAllMatchers() {
    const matchers = /* @__PURE__ */ Object.create(null);
    Object.keys(this.#routes).concat(Object.keys(this.#middleware)).forEach((method) => {
      matchers[method] ||= this.#buildMatcher(method);
    });
    this.#middleware = this.#routes = void 0;
    return matchers;
  }
  #buildMatcher(method) {
    const routes = [];
    let hasOwnRoute = method === METHOD_NAME_ALL;
    [this.#middleware, this.#routes].forEach((r) => {
      const ownRoute = r[method] ? Object.keys(r[method]).map((path) => [path, r[method][path]]) : [];
      if (ownRoute.length !== 0) {
        hasOwnRoute ||= true;
        routes.push(...ownRoute);
      } else if (method !== METHOD_NAME_ALL) {
        routes.push(
          ...Object.keys(r[METHOD_NAME_ALL]).map((path) => [path, r[METHOD_NAME_ALL][path]])
        );
      }
    });
    if (!hasOwnRoute) {
      return null;
    } else {
      return buildMatcherFromPreprocessedRoutes(routes);
    }
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/smart-router/router.js
var SmartRouter = class {
  name = "SmartRouter";
  #routers = [];
  #routes = [];
  constructor(init2) {
    this.#routers = init2.routers;
  }
  add(method, path, handler) {
    if (!this.#routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    this.#routes.push([method, path, handler]);
  }
  match(method, path) {
    if (!this.#routes) {
      throw new Error("Fatal error");
    }
    const routers = this.#routers;
    const routes = this.#routes;
    const len = routers.length;
    let i = 0;
    let res;
    for (; i < len; i++) {
      const router = routers[i];
      try {
        for (let i2 = 0, len2 = routes.length; i2 < len2; i2++) {
          router.add(...routes[i2]);
        }
        res = router.match(method, path);
      } catch (e) {
        if (e instanceof UnsupportedPathError) {
          continue;
        }
        throw e;
      }
      this.match = router.match.bind(router);
      this.#routers = [router];
      this.#routes = void 0;
      break;
    }
    if (i === len) {
      throw new Error("Fatal error");
    }
    this.name = `SmartRouter + ${this.activeRouter.name}`;
    return res;
  }
  get activeRouter() {
    if (this.#routes || this.#routers.length !== 1) {
      throw new Error("No active router has been determined yet.");
    }
    return this.#routers[0];
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/trie-router/node.js
var emptyParams = /* @__PURE__ */ Object.create(null);
var Node2 = class {
  #methods;
  #children;
  #patterns;
  #order = 0;
  #params = emptyParams;
  constructor(method, handler, children) {
    this.#children = children || /* @__PURE__ */ Object.create(null);
    this.#methods = [];
    if (method && handler) {
      const m = /* @__PURE__ */ Object.create(null);
      m[method] = { handler, possibleKeys: [], score: 0 };
      this.#methods = [m];
    }
    this.#patterns = [];
  }
  insert(method, path, handler) {
    this.#order = ++this.#order;
    let curNode = this;
    const parts = splitRoutingPath(path);
    const possibleKeys = [];
    for (let i = 0, len = parts.length; i < len; i++) {
      const p = parts[i];
      const nextP = parts[i + 1];
      const pattern = getPattern(p, nextP);
      const key = Array.isArray(pattern) ? pattern[0] : p;
      if (key in curNode.#children) {
        curNode = curNode.#children[key];
        if (pattern) {
          possibleKeys.push(pattern[1]);
        }
        continue;
      }
      curNode.#children[key] = new Node2();
      if (pattern) {
        curNode.#patterns.push(pattern);
        possibleKeys.push(pattern[1]);
      }
      curNode = curNode.#children[key];
    }
    curNode.#methods.push({
      [method]: {
        handler,
        possibleKeys: possibleKeys.filter((v, i, a) => a.indexOf(v) === i),
        score: this.#order
      }
    });
    return curNode;
  }
  #getHandlerSets(node, method, nodeParams, params) {
    const handlerSets = [];
    for (let i = 0, len = node.#methods.length; i < len; i++) {
      const m = node.#methods[i];
      const handlerSet = m[method] || m[METHOD_NAME_ALL];
      const processedSet = {};
      if (handlerSet !== void 0) {
        handlerSet.params = /* @__PURE__ */ Object.create(null);
        handlerSets.push(handlerSet);
        if (nodeParams !== emptyParams || params && params !== emptyParams) {
          for (let i2 = 0, len2 = handlerSet.possibleKeys.length; i2 < len2; i2++) {
            const key = handlerSet.possibleKeys[i2];
            const processed = processedSet[handlerSet.score];
            handlerSet.params[key] = params?.[key] && !processed ? params[key] : nodeParams[key] ?? params?.[key];
            processedSet[handlerSet.score] = true;
          }
        }
      }
    }
    return handlerSets;
  }
  search(method, path) {
    const handlerSets = [];
    this.#params = emptyParams;
    const curNode = this;
    let curNodes = [curNode];
    const parts = splitPath(path);
    const curNodesQueue = [];
    for (let i = 0, len = parts.length; i < len; i++) {
      const part = parts[i];
      const isLast = i === len - 1;
      const tempNodes = [];
      for (let j = 0, len2 = curNodes.length; j < len2; j++) {
        const node = curNodes[j];
        const nextNode = node.#children[part];
        if (nextNode) {
          nextNode.#params = node.#params;
          if (isLast) {
            if (nextNode.#children["*"]) {
              handlerSets.push(
                ...this.#getHandlerSets(nextNode.#children["*"], method, node.#params)
              );
            }
            handlerSets.push(...this.#getHandlerSets(nextNode, method, node.#params));
          } else {
            tempNodes.push(nextNode);
          }
        }
        for (let k = 0, len3 = node.#patterns.length; k < len3; k++) {
          const pattern = node.#patterns[k];
          const params = node.#params === emptyParams ? {} : { ...node.#params };
          if (pattern === "*") {
            const astNode = node.#children["*"];
            if (astNode) {
              handlerSets.push(...this.#getHandlerSets(astNode, method, node.#params));
              astNode.#params = params;
              tempNodes.push(astNode);
            }
            continue;
          }
          const [key, name2, matcher] = pattern;
          if (!part && !(matcher instanceof RegExp)) {
            continue;
          }
          const child = node.#children[key];
          const restPathString = parts.slice(i).join("/");
          if (matcher instanceof RegExp) {
            const m = matcher.exec(restPathString);
            if (m) {
              params[name2] = m[0];
              handlerSets.push(...this.#getHandlerSets(child, method, node.#params, params));
              if (Object.keys(child.#children).length) {
                child.#params = params;
                const componentCount = m[0].match(/\//)?.length ?? 0;
                const targetCurNodes = curNodesQueue[componentCount] ||= [];
                targetCurNodes.push(child);
              }
              continue;
            }
          }
          if (matcher === true || matcher.test(part)) {
            params[name2] = part;
            if (isLast) {
              handlerSets.push(...this.#getHandlerSets(child, method, params, node.#params));
              if (child.#children["*"]) {
                handlerSets.push(
                  ...this.#getHandlerSets(child.#children["*"], method, params, node.#params)
                );
              }
            } else {
              child.#params = params;
              tempNodes.push(child);
            }
          }
        }
      }
      curNodes = tempNodes.concat(curNodesQueue.shift() ?? []);
    }
    if (handlerSets.length > 1) {
      handlerSets.sort((a, b) => {
        return a.score - b.score;
      });
    }
    return [handlerSets.map(({ handler, params }) => [handler, params])];
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/trie-router/router.js
var TrieRouter = class {
  name = "TrieRouter";
  #node;
  constructor() {
    this.#node = new Node2();
  }
  add(method, path, handler) {
    const results = checkOptionalParameter(path);
    if (results) {
      for (let i = 0, len = results.length; i < len; i++) {
        this.#node.insert(method, results[i], handler);
      }
      return;
    }
    this.#node.insert(method, path, handler);
  }
  match(method, path) {
    return this.#node.search(method, path);
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/hono.js
var Hono2 = class extends Hono {
  constructor(options = {}) {
    super(options);
    this.router = options.router ?? new SmartRouter({
      routers: [new RegExpRouter(), new TrieRouter()]
    });
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/middleware/cors/index.js
var cors = (options) => {
  const defaults = {
    origin: "*",
    allowMethods: ["GET", "HEAD", "PUT", "POST", "DELETE", "PATCH"],
    allowHeaders: [],
    exposeHeaders: []
  };
  const opts = {
    ...defaults,
    ...options
  };
  const findAllowOrigin = ((optsOrigin) => {
    if (typeof optsOrigin === "string") {
      if (optsOrigin === "*") {
        return () => optsOrigin;
      } else {
        return (origin) => optsOrigin === origin ? origin : null;
      }
    } else if (typeof optsOrigin === "function") {
      return optsOrigin;
    } else {
      return (origin) => optsOrigin.includes(origin) ? origin : null;
    }
  })(opts.origin);
  const findAllowMethods = ((optsAllowMethods) => {
    if (typeof optsAllowMethods === "function") {
      return optsAllowMethods;
    } else if (Array.isArray(optsAllowMethods)) {
      return () => optsAllowMethods;
    } else {
      return () => [];
    }
  })(opts.allowMethods);
  return async function cors2(c, next) {
    function set(key, value) {
      c.res.headers.set(key, value);
    }
    const allowOrigin = findAllowOrigin(c.req.header("origin") || "", c);
    if (allowOrigin) {
      set("Access-Control-Allow-Origin", allowOrigin);
    }
    if (opts.origin !== "*") {
      const existingVary = c.req.header("Vary");
      if (existingVary) {
        set("Vary", existingVary);
      } else {
        set("Vary", "Origin");
      }
    }
    if (opts.credentials) {
      set("Access-Control-Allow-Credentials", "true");
    }
    if (opts.exposeHeaders?.length) {
      set("Access-Control-Expose-Headers", opts.exposeHeaders.join(","));
    }
    if (c.req.method === "OPTIONS") {
      if (opts.maxAge != null) {
        set("Access-Control-Max-Age", opts.maxAge.toString());
      }
      const allowMethods = findAllowMethods(c.req.header("origin") || "", c);
      if (allowMethods.length) {
        set("Access-Control-Allow-Methods", allowMethods.join(","));
      }
      let headers = opts.allowHeaders;
      if (!headers?.length) {
        const requestHeaders = c.req.header("Access-Control-Request-Headers");
        if (requestHeaders) {
          headers = requestHeaders.split(/\s*,\s*/);
        }
      }
      if (headers?.length) {
        set("Access-Control-Allow-Headers", headers.join(","));
        c.res.headers.append("Vary", "Access-Control-Request-Headers");
      }
      c.res.headers.delete("Content-Length");
      c.res.headers.delete("Content-Type");
      return new Response(null, {
        headers: c.res.headers,
        status: 204,
        statusText: "No Content"
      });
    }
    await next();
  };
};

// src/middleware/sentry.ts
import * as Sentry2 from "@sentry/node";

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/helper/factory/index.js
var createMiddleware = (middleware) => middleware;

// src/middleware/sentry.ts
var sentryMiddleware = createMiddleware(async (context, next) => {
  try {
    return await Sentry2.withScope(async (scope) => {
      const traceId = context.req.header("X-Bolt-Trace-Id");
      scope.setTag("http.method", context.req.method);
      scope.setTag("http.url", context.req.url);
      scope.setContext("request", {
        method: context.req.method,
        url: context.req.url,
        headers: (() => {
          const headers = {};
          context.req.raw.headers.forEach((value, key) => {
            headers[key] = value;
          });
          return headers;
        })()
      });
      return await Sentry2.startSpan(
        {
          op: "http.claude.code.server",
          name: `${context.req.method} ${context.req.path}`,
          attributes: {
            "http.url": context.req.url,
            "http.method": context.req.method,
            bolt_trace_id: traceId
          }
        },
        async (span) => {
          try {
            const result = await next();
            span.setStatus({ code: 1, message: "ok" });
            span.setAttributes({
              "http.status_code": context.res.status,
              "http.url": context.req.url,
              "http.method": context.req.method
            });
            return result;
          } catch (error) {
            span.setStatus({ code: 2, message: "internal_error" });
            Sentry2.captureException(error);
            throw error;
          }
        }
      );
    });
  } finally {
    await Sentry2.flush();
  }
});

// src/routes/messages.ts
import assert2 from "node:assert";
import fs7 from "node:fs";
import fsPromises from "node:fs/promises";
import nodePath6 from "node:path";

// ../../node_modules/.pnpm/@hono+node-server@1.18.2_hono@4.9.1/node_modules/@hono/node-server/dist/conninfo.mjs
var getConnInfo = (c) => {
  const bindings = c.env.server ? c.env.server : c.env;
  const address = bindings.incoming.socket.remoteAddress;
  const port = bindings.incoming.socket.remotePort;
  const family = bindings.incoming.socket.remoteFamily;
  return {
    remote: {
      address,
      port,
      addressType: family === "IPv4" ? "IPv4" : family === "IPv6" ? "IPv6" : void 0
    }
  };
};

// src/routes/messages.ts
import * as Sentry5 from "@sentry/node";

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/stream.js
var StreamingApi = class {
  writer;
  encoder;
  writable;
  abortSubscribers = [];
  responseReadable;
  aborted = false;
  closed = false;
  constructor(writable, _readable) {
    this.writable = writable;
    this.writer = writable.getWriter();
    this.encoder = new TextEncoder();
    const reader = _readable.getReader();
    this.abortSubscribers.push(async () => {
      await reader.cancel();
    });
    this.responseReadable = new ReadableStream({
      async pull(controller) {
        const { done, value } = await reader.read();
        done ? controller.close() : controller.enqueue(value);
      },
      cancel: () => {
        this.abort();
      }
    });
  }
  async write(input) {
    try {
      if (typeof input === "string") {
        input = this.encoder.encode(input);
      }
      await this.writer.write(input);
    } catch {
    }
    return this;
  }
  async writeln(input) {
    await this.write(input + "\n");
    return this;
  }
  sleep(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }
  async close() {
    try {
      await this.writer.close();
    } catch {
    }
    this.closed = true;
  }
  async pipe(body) {
    this.writer.releaseLock();
    await body.pipeTo(this.writable, { preventClose: true });
    this.writer = this.writable.getWriter();
  }
  onAbort(listener) {
    this.abortSubscribers.push(listener);
  }
  abort() {
    if (!this.aborted) {
      this.aborted = true;
      this.abortSubscribers.forEach((subscriber) => subscriber());
    }
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/helper/streaming/utils.js
var isOldBunVersion = () => {
  const version = typeof Bun !== "undefined" ? Bun.version : void 0;
  if (version === void 0) {
    return false;
  }
  const result = version.startsWith("1.1") || version.startsWith("1.0") || version.startsWith("0.");
  isOldBunVersion = () => result;
  return result;
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/helper/streaming/stream.js
var contextStash = /* @__PURE__ */ new WeakMap();
var stream = (c, cb, onError) => {
  const { readable, writable } = new TransformStream();
  const stream2 = new StreamingApi(writable, readable);
  if (isOldBunVersion()) {
    c.req.raw.signal.addEventListener("abort", () => {
      if (!stream2.closed) {
        stream2.abort();
      }
    });
  }
  contextStash.set(stream2.responseReadable, c);
  (async () => {
    try {
      await cb(stream2);
    } catch (e) {
      if (e === void 0) {
      } else if (e instanceof Error && onError) {
        await onError(e, stream2);
      } else {
        console.error(e);
      }
    } finally {
      stream2.close();
    }
  })();
  return c.newResponse(stream2.responseReadable);
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/helper/streaming/text.js
var streamText = (c, cb, onError) => {
  c.header("Content-Type", TEXT_PLAIN);
  c.header("X-Content-Type-Options", "nosniff");
  c.header("Transfer-Encoding", "chunked");
  return stream(c, cb, onError);
};

// ../bolt/app/types/analytics.ts
var MESSAGE_PREFIX = "Bolt";
var AnalyticsTrackEvent = ((AnalyticsTrackEvent2) => {
  AnalyticsTrackEvent2["MessageSent"] = `${MESSAGE_PREFIX} Message sent`;
  AnalyticsTrackEvent2["MessageComplete"] = `${MESSAGE_PREFIX} Message complete`;
  AnalyticsTrackEvent2["MessageCompleteError"] = `${MESSAGE_PREFIX} Message complete Error`;
  AnalyticsTrackEvent2["ErrorReasoningComplete"] = `${MESSAGE_PREFIX} Error reasoning complete`;
  AnalyticsTrackEvent2["ErrorReasoningFailed"] = `${MESSAGE_PREFIX} Error reasoning failed`;
  AnalyticsTrackEvent2["ClassifyAttachmentsComplete"] = `${MESSAGE_PREFIX} Classify attachments complete`;
  AnalyticsTrackEvent2["ClassifyAttachmentsFailed"] = `${MESSAGE_PREFIX} Classify attachments failed`;
  AnalyticsTrackEvent2["ChatCreated"] = `${MESSAGE_PREFIX} Chat created`;
  AnalyticsTrackEvent2["MessageTokenLimt"] = `${MESSAGE_PREFIX} Message token limit`;
  AnalyticsTrackEvent2["BoltConcurrentFreeUsers"] = `${MESSAGE_PREFIX} Concurrent free users limit`;
  AnalyticsTrackEvent2["BoltConcurrentFreeUsersRetry"] = `${MESSAGE_PREFIX} Concurrent free users limit retry`;
  AnalyticsTrackEvent2["APIForbidden"] = `${MESSAGE_PREFIX} API forbidden`;
  AnalyticsTrackEvent2["AnthropicCountTokensFailed"] = `${MESSAGE_PREFIX} Anthropic count tokens failed`;
  AnalyticsTrackEvent2["AnthropicAPIFailure"] = `${MESSAGE_PREFIX} Anthropic API failure`;
  AnalyticsTrackEvent2["AnthropicAPIRateLimit"] = `${MESSAGE_PREFIX} Anthropic API rate limit`;
  AnalyticsTrackEvent2["AnthropicAPIOverloaded"] = `${MESSAGE_PREFIX} Anthropic API overloaded`;
  AnalyticsTrackEvent2["AnthropicAPIRequestTooLarge"] = `${MESSAGE_PREFIX} Anthropic API request too large`;
  AnalyticsTrackEvent2["AnthropicAPICreditBalanceLow"] = `${MESSAGE_PREFIX} Anthropic API credit balance low`;
  AnalyticsTrackEvent2["SiteDeployDialogOpen"] = `${MESSAGE_PREFIX} Site deploy dialog open`;
  AnalyticsTrackEvent2["AnthropicUnknownToolCall"] = `${MESSAGE_PREFIX} Anthropic unknown tool call`;
  AnalyticsTrackEvent2["AnthropicMaxContextSizeReached"] = `${MESSAGE_PREFIX} Anthropic max context size reached`;
  AnalyticsTrackEvent2["AnthropicMaxImageSizeExceeded"] = `${MESSAGE_PREFIX} Anthropic max image size exceeded`;
  AnalyticsTrackEvent2["AnthropicPdfPageLimitExceeded"] = `${MESSAGE_PREFIX} Anthropic PDF page limit exceeded`;
  AnalyticsTrackEvent2["AnthropicMaxContextSizeWithPlainTextUploadExceeded"] = `${MESSAGE_PREFIX} Anthropic max context size with plain text document upload exceeded`;
  AnalyticsTrackEvent2["AnthropicEmptyImage"] = `${MESSAGE_PREFIX} Anthropic empty image`;
  AnalyticsTrackEvent2["AnthropicUserCancellation"] = `${MESSAGE_PREFIX} Anthropic user cancellation`;
  AnalyticsTrackEvent2["AnthropicAISDKError"] = `${MESSAGE_PREFIX} Anthropic AI SDK error`;
  AnalyticsTrackEvent2["AnthropicContentPolicyViolation"] = `${MESSAGE_PREFIX} Anthropic content policy violation`;
  AnalyticsTrackEvent2["SiteDeploySuccess"] = `${MESSAGE_PREFIX} Site deploy success`;
  AnalyticsTrackEvent2["SiteDeployFailure"] = `${MESSAGE_PREFIX} Site deploy failure`;
  AnalyticsTrackEvent2["SiteNetlifyLogsFailure"] = `${MESSAGE_PREFIX} Site Netlify logs failure`;
  AnalyticsTrackEvent2["SiteBuildFailed"] = `${MESSAGE_PREFIX} Site build failure`;
  AnalyticsTrackEvent2["DailyTokenLimitReached"] = `${MESSAGE_PREFIX} Daily token limit reached`;
  AnalyticsTrackEvent2["MonthlyTokenLimitReached"] = `${MESSAGE_PREFIX} Monthly token limit reached`;
  AnalyticsTrackEvent2["PercentageOfTokensUsed"] = `${MESSAGE_PREFIX} Percentage of tokens used`;
  AnalyticsTrackEvent2["TemplateUsed"] = `${MESSAGE_PREFIX} Template used`;
  AnalyticsTrackEvent2["NoTemplateUsed"] = `${MESSAGE_PREFIX} No template used`;
  AnalyticsTrackEvent2["RailsApiCallFailed"] = `${MESSAGE_PREFIX} Rails api call failed`;
  AnalyticsTrackEvent2["MessageStreamStarted"] = `${MESSAGE_PREFIX} Message stream started`;
  AnalyticsTrackEvent2["ChatCancelled"] = `${MESSAGE_PREFIX} Chat cancelled by user`;
  AnalyticsTrackEvent2["ChatError"] = `${MESSAGE_PREFIX} Chat stopped due to an error`;
  AnalyticsTrackEvent2["GrowSurfFailFetchReferrals"] = `${MESSAGE_PREFIX} Growsurf Failed Fetch Referrals`;
  AnalyticsTrackEvent2["RequestPerChatId"] = `${MESSAGE_PREFIX} Request id mapped to chat id`;
  AnalyticsTrackEvent2["InvalidHunk"] = `${MESSAGE_PREFIX} Invalid hunk`;
  AnalyticsTrackEvent2["FixingFile"] = `${MESSAGE_PREFIX} Fixing file`;
  AnalyticsTrackEvent2["DiffFinishedStreaming"] = `${MESSAGE_PREFIX} Diff finished streaming`;
  AnalyticsTrackEvent2["LazinessPresent"] = `${MESSAGE_PREFIX} Laziness present`;
  AnalyticsTrackEvent2["TokenRequestUpdateFailed"] = `${MESSAGE_PREFIX} Token request update failed`;
  AnalyticsTrackEvent2["CallDeployLLM"] = `${MESSAGE_PREFIX} Call deploy fast llm`;
  AnalyticsTrackEvent2["CallDeployZero"] = `${MESSAGE_PREFIX} Call deploy zero`;
  AnalyticsTrackEvent2["ErrorQueueSendFailed"] = `${MESSAGE_PREFIX} Error queue send failed`;
  AnalyticsTrackEvent2["OutOfMemory"] = `${MESSAGE_PREFIX} Out of memory`;
  AnalyticsTrackEvent2["WebContainerStartupError"] = `${MESSAGE_PREFIX} WebContainer startup error`;
  AnalyticsTrackEvent2["WebContainerStartupTimeout"] = `${MESSAGE_PREFIX} WebContainer startup timeout`;
  AnalyticsTrackEvent2["RateLimitUpdateFailed"] = `${MESSAGE_PREFIX} Rate limit update failed`;
  AnalyticsTrackEvent2["RateLimitUpdateDebug"] = `${MESSAGE_PREFIX} Rate limit update debug`;
  AnalyticsTrackEvent2["RateLimitForUnknownMessage"] = `${MESSAGE_PREFIX} Rate limit for unknown message`;
  AnalyticsTrackEvent2["DeprecatedDeployInfoUsed"] = `${MESSAGE_PREFIX} Deprecated deploy info used`;
  AnalyticsTrackEvent2["DBMigrationWithTransaction"] = `${MESSAGE_PREFIX} DB Migration with transaction`;
  AnalyticsTrackEvent2["UpdateSupabaseMigrationTableFailed"] = `${MESSAGE_PREFIX} Update supabase migration table failed`;
  AnalyticsTrackEvent2["UserTokenReset"] = `${MESSAGE_PREFIX} User token reset`;
  AnalyticsTrackEvent2["OrganizationMemberTokenReset"] = `${MESSAGE_PREFIX} Organization member token reset`;
  AnalyticsTrackEvent2["SupabaseConnectionFailed"] = `${MESSAGE_PREFIX} Error setting up supabase`;
  AnalyticsTrackEvent2["SupabaseConnectionSuccess"] = `${MESSAGE_PREFIX} Success setting up supabase`;
  AnalyticsTrackEvent2["SupabaseTokenRefreshFailed"] = `${MESSAGE_PREFIX} Failed to refresh Supabase token`;
  AnalyticsTrackEvent2["SupabaseApiTokenRevoked"] = `${MESSAGE_PREFIX} Supabase API token revoked`;
  AnalyticsTrackEvent2["SupabaseFetchApiTokenFailed"] = `${MESSAGE_PREFIX} Failed to fetch Supabase API token`;
  AnalyticsTrackEvent2["SupabaseRefreshContextFailed"] = `${MESSAGE_PREFIX} Refreshing supabase context failed`;
  AnalyticsTrackEvent2["SupabaseRefreshContextSuccess"] = `${MESSAGE_PREFIX} Refreshing supabase context success`;
  AnalyticsTrackEvent2["RailsUpdateThirdPartyTokenFailed"] = `${MESSAGE_PREFIX} Failed to update third party tokens in rails`;
  AnalyticsTrackEvent2["RailsFetchThirdPartyTokenFailed"] = `${MESSAGE_PREFIX} Failed to fetch third party tokens in rails`;
  AnalyticsTrackEvent2["RailsFetchOneTimeTokenFailed"] = `${MESSAGE_PREFIX} Failed to fetch one time token in rails`;
  AnalyticsTrackEvent2["MissingExportUnsupportedFormat"] = `${MESSAGE_PREFIX} Missing export in svelte/vue`;
  AnalyticsTrackEvent2["InvalidBoltActionType"] = `${MESSAGE_PREFIX} Invalid BoltAction type`;
  AnalyticsTrackEvent2["NothingToDefaultExport"] = `${MESSAGE_PREFIX} Cannot find any identifiers to export as default`;
  AnalyticsTrackEvent2["BracketFixing"] = `${MESSAGE_PREFIX} Fixing brackets`;
  AnalyticsTrackEvent2["AnalysisDuration"] = `${MESSAGE_PREFIX} Analysis Duration`;
  AnalyticsTrackEvent2["WatcherExpectedEvents"] = `${MESSAGE_PREFIX} Watcher has not received all expected events`;
  AnalyticsTrackEvent2["ReferralTokensAdded"] = `${MESSAGE_PREFIX} Referral tokens added`;
  AnalyticsTrackEvent2["RepeatingUserError"] = `${MESSAGE_PREFIX} Repeating user error`;
  AnalyticsTrackEvent2["ProbablyFixedError"] = `${MESSAGE_PREFIX} Probably fixed an error`;
  AnalyticsTrackEvent2["AttemptFix"] = `${MESSAGE_PREFIX} Attempt Fix was clicked`;
  AnalyticsTrackEvent2["UserlandError"] = `${MESSAGE_PREFIX} Error was thrown in userland`;
  AnalyticsTrackEvent2["UseModel"] = `${MESSAGE_PREFIX} Use model`;
  AnalyticsTrackEvent2["CacheCreate"] = `${MESSAGE_PREFIX} Cache create`;
  AnalyticsTrackEvent2["FetchSchemaFromContextFailed"] = `${MESSAGE_PREFIX} Fetching schema from context failed`;
  AnalyticsTrackEvent2["StartFromFigmaFrame"] = `${MESSAGE_PREFIX} Start from Figma frame`;
  AnalyticsTrackEvent2["ConnectToFigma"] = `${MESSAGE_PREFIX} Connect to Figma`;
  AnalyticsTrackEvent2["ImportFigmaFrame"] = `${MESSAGE_PREFIX} Import Figma frame`;
  AnalyticsTrackEvent2["ImportedFigmaFrame"] = `${MESSAGE_PREFIX} Imported Figma frame`;
  AnalyticsTrackEvent2["FailedFigmaFrameImport"] = `${MESSAGE_PREFIX} Failed Figma frame import`;
  AnalyticsTrackEvent2["StripeWebhookCreationFailed"] = `${MESSAGE_PREFIX} Stripe Webhook Creation Failed`;
  AnalyticsTrackEvent2["StripeProductsSaveFailed"] = `${MESSAGE_PREFIX} Stripe Products persistence Failed`;
  AnalyticsTrackEvent2["StripeAPIKeySet"] = `${MESSAGE_PREFIX} Stripe API Key Set`;
  AnalyticsTrackEvent2["StripeInitialSetup"] = `${MESSAGE_PREFIX} Stripe Initial Setup`;
  AnalyticsTrackEvent2["StripeProductUpdated"] = `${MESSAGE_PREFIX} Stripe Product Updated`;
  AnalyticsTrackEvent2["StripeErrorDuringSetup"] = `${MESSAGE_PREFIX} Stripe Error During Setup`;
  AnalyticsTrackEvent2["EntriInitialSetup"] = `${MESSAGE_PREFIX} Entri Initial Setup`;
  AnalyticsTrackEvent2["EntriHyperlinksGenerated"] = `${MESSAGE_PREFIX} Entri Hyperlinks Generated`;
  AnalyticsTrackEvent2["EntriSellClicked"] = `${MESSAGE_PREFIX} Entri Sell Clicked`;
  AnalyticsTrackEvent2["EntriConnectClicked"] = `${MESSAGE_PREFIX} Entri Connect Clicked`;
  AnalyticsTrackEvent2["EdgeFunctionDeploySuccess"] = `${MESSAGE_PREFIX} Edge function deploy success`;
  AnalyticsTrackEvent2["EdgeFunctionDeployFailure"] = `${MESSAGE_PREFIX} Edge function deploy failure`;
  AnalyticsTrackEvent2["QuickActionUsed"] = `${MESSAGE_PREFIX} Quick action used`;
  AnalyticsTrackEvent2["UserRollbackToPreviousMessageStarted"] = `${MESSAGE_PREFIX} User rolled back to previous message started`;
  AnalyticsTrackEvent2["UserRollbackToPreviousMessageSuccess"] = `${MESSAGE_PREFIX} User rolled back to previous message success`;
  AnalyticsTrackEvent2["UserRollbackToPreviousMessageFailure"] = `${MESSAGE_PREFIX} User rolled back to previous message failure`;
  AnalyticsTrackEvent2["EnhancedPrompt"] = `${MESSAGE_PREFIX} Enhanced prompt success`;
  AnalyticsTrackEvent2["EnhancedPromptFailure"] = `${MESSAGE_PREFIX} Enhanced prompt failure`;
  AnalyticsTrackEvent2["EntriWebhookNetlifyFailure"] = `${MESSAGE_PREFIX} Entri Webhook Netlify failure`;
  AnalyticsTrackEvent2["EntriWebhookInvalidPayload"] = `${MESSAGE_PREFIX} Entri Webhook Invalid payload`;
  AnalyticsTrackEvent2["EntriWebhookSuccess"] = `${MESSAGE_PREFIX} Entri Webhook Success`;
  AnalyticsTrackEvent2["UsesInspectedElement"] = `${MESSAGE_PREFIX} Used inspected element`;
  AnalyticsTrackEvent2["ResetClaudeCodeContext"] = `${MESSAGE_PREFIX} Reset Claude Code context`;
  AnalyticsTrackEvent2["DuplicateProjectSuccess"] = `${MESSAGE_PREFIX} Duplicate Project success`;
  AnalyticsTrackEvent2["DuplicateIntegrationsFailure"] = `${MESSAGE_PREFIX} Duplicate Integrations failure`;
  AnalyticsTrackEvent2["GithubRepoCreated"] = `${MESSAGE_PREFIX} User created GitHub repository`;
  AnalyticsTrackEvent2["GithubRepoCloneStarted"] = `${MESSAGE_PREFIX} User opened project linked to GitHub repository`;
  AnalyticsTrackEvent2["GithubRepoCloned"] = `${MESSAGE_PREFIX} User cloned a project linked to GitHub successfully`;
  AnalyticsTrackEvent2["GithubRepoCloneFailed"] = `${MESSAGE_PREFIX} User failed to clone project linked to GitHub`;
  AnalyticsTrackEvent2["GithubPull"] = `${MESSAGE_PREFIX} User pulled new changes from GitHub repository`;
  AnalyticsTrackEvent2["GithubRepoImportStarted"] = `${MESSAGE_PREFIX} User started importing GitHub repository`;
  AnalyticsTrackEvent2["GithubRepoImported"] = `${MESSAGE_PREFIX} User imported GitHub repository successfully`;
  AnalyticsTrackEvent2["GithubRepoImportFailed"] = `${MESSAGE_PREFIX} Failed GitHub repository import`;
  AnalyticsTrackEvent2["GithubBranchCreated"] = `${MESSAGE_PREFIX} User created GitHub branch`;
  AnalyticsTrackEvent2["GithubConflict"] = `${MESSAGE_PREFIX} Failed push to GitHub`;
  AnalyticsTrackEvent2["GithubConflictRetried"] = `${MESSAGE_PREFIX} User retried message after failed push`;
  AnalyticsTrackEvent2["GithubConflictDiscarded"] = `${MESSAGE_PREFIX} User discarded changes after failed push`;
  AnalyticsTrackEvent2["AnalyzeAttachmentsFailed"] = `${MESSAGE_PREFIX} Failed to analyze attachments`;
  AnalyticsTrackEvent2["StarterPillUsed"] = `${MESSAGE_PREFIX} Starter pill used`;
  AnalyticsTrackEvent2["PromptLibraryOpened"] = `${MESSAGE_PREFIX} Prompt Library opened`;
  AnalyticsTrackEvent2["PromptLibraryPromptUsed"] = `${MESSAGE_PREFIX} Prompt Library prompt used`;
  AnalyticsTrackEvent2["PromptLibraryPromptStarred"] = `${MESSAGE_PREFIX} Prompt Library prompt starred`;
  AnalyticsTrackEvent2["PromptLibraryPromptCreated"] = `${MESSAGE_PREFIX} Prompt Library prompt created`;
  AnalyticsTrackEvent2["PromptLibraryPromptUpdated"] = `${MESSAGE_PREFIX} Prompt Library prompt updated`;
  AnalyticsTrackEvent2["PromptLibraryCategoryCreated"] = `${MESSAGE_PREFIX} Prompt Library category created`;
  AnalyticsTrackEvent2["NpmInstallFailed"] = `${MESSAGE_PREFIX} Npm Install failed`;
  AnalyticsTrackEvent2["NpmInstallNeverRan"] = `${MESSAGE_PREFIX} Npm Install added but not run`;
  AnalyticsTrackEvent2["UserLoginCompleted"] = `${MESSAGE_PREFIX} User Login Completed`;
  AnalyticsTrackEvent2["UserLoginStarted"] = `${MESSAGE_PREFIX} User Login Started`;
  AnalyticsTrackEvent2["LoginDialogOpen"] = `${MESSAGE_PREFIX} Login Dialog Open`;
  AnalyticsTrackEvent2["LoginDialogClosed"] = `${MESSAGE_PREFIX} Login Dialog Closed`;
  AnalyticsTrackEvent2["NpmUpgrade"] = `${MESSAGE_PREFIX} NPM Upgrade`;
  AnalyticsTrackEvent2["NpmUpgradeNotPossible"] = `${MESSAGE_PREFIX} NPM Upgrade not possible`;
  AnalyticsTrackEvent2["EnterpriseContactUsClicked"] = `${MESSAGE_PREFIX} Enterprise Contact Us Clicked`;
  AnalyticsTrackEvent2["CompatibilityWarningDialogShown"] = `${MESSAGE_PREFIX} Compatibility Warning Dialog Shown`;
  AnalyticsTrackEvent2["DowngradeToFreePlanConfirmed"] = `${MESSAGE_PREFIX} Downgrade to Free Plan Confirmed`;
  AnalyticsTrackEvent2["ConfirmDowngradeToFreePlanCanceled"] = `${MESSAGE_PREFIX} Confirm Downgrade to Free Plan Canceled`;
  AnalyticsTrackEvent2["FailedToStoreDebugInfo"] = `${MESSAGE_PREFIX} Failed to store debug info`;
  AnalyticsTrackEvent2["TokensConsumed"] = `${MESSAGE_PREFIX} Tokens consumed`;
  AnalyticsTrackEvent2["RegistryAdded"] = `${MESSAGE_PREFIX} Registry added`;
  AnalyticsTrackEvent2["RegistryUpdated"] = `${MESSAGE_PREFIX} Registry updated`;
  AnalyticsTrackEvent2["RegistryDeleted"] = `${MESSAGE_PREFIX} Registry deleted`;
  AnalyticsTrackEvent2["TeamPromptUpdated"] = `${MESSAGE_PREFIX} Team prompt updated`;
  AnalyticsTrackEvent2["PackagePromptAdded"] = `${MESSAGE_PREFIX} Package prompt added`;
  AnalyticsTrackEvent2["PackagePromptUpdated"] = `${MESSAGE_PREFIX} Package prompt updated`;
  AnalyticsTrackEvent2["PackagePromptDeleted"] = `${MESSAGE_PREFIX} Package prompt deleted`;
  AnalyticsTrackEvent2["CreateTeamMenuClicked"] = `${MESSAGE_PREFIX} Create Team Clicked`;
  AnalyticsTrackEvent2["PricingPageOpened"] = `${MESSAGE_PREFIX} Pricing Page Opened`;
  AnalyticsTrackEvent2["CreateTeamModalOpened"] = `${MESSAGE_PREFIX} Create Team Modal Opened`;
  AnalyticsTrackEvent2["TeamSetupStarted"] = `${MESSAGE_PREFIX} Team Setup Started`;
  AnalyticsTrackEvent2["TeamProviderSelected"] = `${MESSAGE_PREFIX} Team Provider Selected`;
  AnalyticsTrackEvent2["TeamSlugEntered"] = `${MESSAGE_PREFIX} Team Slug Entered`;
  AnalyticsTrackEvent2["TeamCreated"] = `${MESSAGE_PREFIX} Team Created`;
  AnalyticsTrackEvent2["TeamCheckoutStarted"] = `${MESSAGE_PREFIX} Team Subscription Checkout Started`;
  AnalyticsTrackEvent2["TeamCheckoutCompleted"] = `${MESSAGE_PREFIX} Team Checkout Completed`;
  AnalyticsTrackEvent2["TeamSignupAbandoned"] = `${MESSAGE_PREFIX} Team Signup Abandoned`;
  AnalyticsTrackEvent2["TeamSettingsModalOpened"] = `${MESSAGE_PREFIX} Team Settings Modal Opened`;
  AnalyticsTrackEvent2["TokenSettingsModalOpened"] = `${MESSAGE_PREFIX} Token Settings Modal Opened`;
  AnalyticsTrackEvent2["TeamMembersChangeConfirmationModalOpened"] = `${MESSAGE_PREFIX} Team Members Change Confirmation Modal Opened`;
  AnalyticsTrackEvent2["AccountSelected"] = `${MESSAGE_PREFIX} Account Selected`;
  AnalyticsTrackEvent2["NetworkFailureRecovered"] = `${MESSAGE_PREFIX} Network Failure Recovered`;
  AnalyticsTrackEvent2["UpgradePlanClicked"] = `${MESSAGE_PREFIX} Upgrade Plan Clicked`;
  AnalyticsTrackEvent2["ManageSubscriptionClicked"] = `${MESSAGE_PREFIX} Manage Subscription Clicked`;
  AnalyticsTrackEvent2["PlanChangeStarted"] = `${MESSAGE_PREFIX} Plan Change Started`;
  AnalyticsTrackEvent2["BillingIntervalChanged"] = `${MESSAGE_PREFIX} Billing Interval Changed`;
  AnalyticsTrackEvent2["ProPlanUpgradeClicked"] = `${MESSAGE_PREFIX} Pro Plan Upgrade Clicked`;
  AnalyticsTrackEvent2["TeamPlanUpgradeClicked"] = `${MESSAGE_PREFIX} Team Plan Upgrade Clicked`;
  AnalyticsTrackEvent2["PlanCardClicked"] = `${MESSAGE_PREFIX} Plan Card Clicked`;
  AnalyticsTrackEvent2["CancelSubscriptionClicked"] = `${MESSAGE_PREFIX} Cancel Subscription Clicked`;
  AnalyticsTrackEvent2["SubscriptionCancellationConfirmed"] = `${MESSAGE_PREFIX} Subscription Cancellation Confirmed`;
  AnalyticsTrackEvent2["SubscriptionCancellationCanceled"] = `${MESSAGE_PREFIX} Subscription Cancellation Canceled`;
  AnalyticsTrackEvent2["PlanChangeFailed"] = `${MESSAGE_PREFIX} Plan Change Failed`;
  AnalyticsTrackEvent2["BillingPortalRedirectFailed"] = `${MESSAGE_PREFIX} Billing Portal Redirect Failed`;
  AnalyticsTrackEvent2["NetworkFailureRecovery"] = `${MESSAGE_PREFIX} Network Failure Recovery`;
  AnalyticsTrackEvent2["NetlifyDomainPurchased"] = `${MESSAGE_PREFIX} Netlify Domain Purchased`;
  AnalyticsTrackEvent2["BoltSubdomainUpdated"] = `${MESSAGE_PREFIX} Bolt Subdomain Updated`;
  AnalyticsTrackEvent2["MonthlySpendingLimitChanged"] = `${MESSAGE_PREFIX} Monthly Spending Limit Changed`;
  AnalyticsTrackEvent2["TeamMemberInvited"] = `${MESSAGE_PREFIX} Team Member Invited`;
  AnalyticsTrackEvent2["TeamMemberInvitationAccepted"] = `${MESSAGE_PREFIX} Team Member Invitation Accepted`;
  AnalyticsTrackEvent2["TeamMemberInvitationDeclined"] = `${MESSAGE_PREFIX} Team Member Invitation Declined`;
  AnalyticsTrackEvent2["TeamMemberInvitationResent"] = `${MESSAGE_PREFIX} Team Member Invitation Resent`;
  AnalyticsTrackEvent2["TeamMemberRoleChanged"] = `${MESSAGE_PREFIX} Team Member Role Changed`;
  AnalyticsTrackEvent2["TeamMemberUpgraded"] = `${MESSAGE_PREFIX} Team Member Upgraded`;
  AnalyticsTrackEvent2["TeamMemberDowngraded"] = `${MESSAGE_PREFIX} Team Member Downgraded`;
  AnalyticsTrackEvent2["TeamMemberRemoved"] = `${MESSAGE_PREFIX} Team Member Removed`;
  AnalyticsTrackEvent2["TeamMemberUpgradeRequested"] = `${MESSAGE_PREFIX} Team Member Upgrade Requested`;
  AnalyticsTrackEvent2["ClaudeCodeServerInvalidDiff"] = `${MESSAGE_PREFIX} Claude Code Server Invalid Diff`;
  AnalyticsTrackEvent2["ClaudeCodeTokenProcessingFailed"] = `${MESSAGE_PREFIX} Claude Code token processing failed`;
  AnalyticsTrackEvent2["ClaudeCodeServerSuccess"] = `${MESSAGE_PREFIX} Claude Code Server Success`;
  AnalyticsTrackEvent2["ClaudeCodeServerError"] = `${MESSAGE_PREFIX} Claude Code Server Error`;
  AnalyticsTrackEvent2["ClaudeCodeToolCallSuccess"] = `${MESSAGE_PREFIX} Tool Call Success`;
  AnalyticsTrackEvent2["ClaudeCodeToolCallFailure"] = `${MESSAGE_PREFIX} Tool Call Failure`;
  AnalyticsTrackEvent2["ClaudeCodeTokenUsageFailure"] = `${MESSAGE_PREFIX} Claude Code Token Usage Failure`;
  AnalyticsTrackEvent2["ClaudeCodeRefactorCode"] = `${MESSAGE_PREFIX} Claude Code Refactor Code`;
  AnalyticsTrackEvent2["ClaudeCodeNpmRegistryTokenFailure"] = `${MESSAGE_PREFIX} Claude Code Npm Registry Token Failure`;
  AnalyticsTrackEvent2["ClaudeCodeEmptyImageDetected"] = `${MESSAGE_PREFIX} Claude Code empty image detected`;
  AnalyticsTrackEvent2["VersionHistoryPanelOpened"] = `${MESSAGE_PREFIX} Version History panel opened`;
  AnalyticsTrackEvent2["VersionHistorySnapshotPreviewedFromChat"] = `${MESSAGE_PREFIX} Version History snapshot previewed from chat`;
  AnalyticsTrackEvent2["VersionHistorySnapshotPreviewedFromHistoryPanel"] = `${MESSAGE_PREFIX} Version History snapshot previewed from version history panel`;
  AnalyticsTrackEvent2["VersionHistoryPreviewExited"] = `${MESSAGE_PREFIX} Version History preview exited`;
  AnalyticsTrackEvent2["VersionHistoryBookmarkAdded"] = `${MESSAGE_PREFIX} Version History bookmark added`;
  AnalyticsTrackEvent2["VersionHistoryBookmarkRemoved"] = `${MESSAGE_PREFIX} Version History bookmark removed`;
  AnalyticsTrackEvent2["VersionHistorySnapshotRenamed"] = `${MESSAGE_PREFIX} Version History snapshot renamed`;
  AnalyticsTrackEvent2["VersionHistoryRestoreModalOpened"] = `${MESSAGE_PREFIX} Version History restore modal opened`;
  AnalyticsTrackEvent2["VersionHistoryRestoreModalCancelled"] = `${MESSAGE_PREFIX} Version History restore modal cancelled`;
  AnalyticsTrackEvent2["VersionHistoryRestoreStarted"] = `${MESSAGE_PREFIX} Version History restore started`;
  AnalyticsTrackEvent2["VersionHistoryRestoreSucceeded"] = `${MESSAGE_PREFIX} Version History restore succeeded`;
  AnalyticsTrackEvent2["VersionHistoryRestoreFailed"] = `${MESSAGE_PREFIX} Version History restore failed`;
  AnalyticsTrackEvent2["VersionHistoryHelpButtonClicked"] = `${MESSAGE_PREFIX} Version History help button clicked`;
  AnalyticsTrackEvent2["ProjectDownloaded"] = `${MESSAGE_PREFIX} Project downloaded as zip`;
  AnalyticsTrackEvent2["ProjectOpenedInStackBlitz"] = `${MESSAGE_PREFIX} Project opened in StackBlitz`;
  AnalyticsTrackEvent2["EndOfStreamNotFoundRecovered"] = `${MESSAGE_PREFIX} End of stream not found recovered`;
  AnalyticsTrackEvent2["DatabaseCtaClicked"] = `${MESSAGE_PREFIX} User clicks to add database`;
  AnalyticsTrackEvent2["DatabaseModalOpened"] = `${MESSAGE_PREFIX} Database setup modal shown`;
  AnalyticsTrackEvent2["DatabaseDeleted"] = `${MESSAGE_PREFIX} User deletes database along with project`;
  AnalyticsTrackEvent2["DatabaseDataQueried"] = `${MESSAGE_PREFIX} User clicks query the database`;
  AnalyticsTrackEvent2["SwitchAgent"] = `${MESSAGE_PREFIX} Switch Agent`;
  AnalyticsTrackEvent2["UnlinkDir"] = `${MESSAGE_PREFIX} Unlink Directory`;
  return AnalyticsTrackEvent2;
})(AnalyticsTrackEvent || {});

// ../bolt/app/utils/constants.ts
var WORK_DIR_NAME = "project";
var WORK_DIR = `/home/${WORK_DIR_NAME}`;
var DB_MIGRATIONS_DIR = `${WORK_DIR}/supabase/migrations`;
var EDGE_FUNCTIONS_DIR = `${WORK_DIR}/supabase/functions`;
var CC_MAGIC_STRING = "626f6c742d63632d6167656e74";
var CC_MAGIC_STRING_REGEX = new RegExp(`^${CC_MAGIC_STRING}`);
var END_STREAM_BYTES = new Uint8Array([10, 10, 10]);
var SUPPORTED_PROMPT_FILE_TYPES_SET = /* @__PURE__ */ new Set([
  // images
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".svg",
  // text files
  ".pdf",
  ".txt",
  ".doc",
  ".docx",
  ".py",
  ".ipynb",
  ".js",
  ".mjs",
  ".cjs",
  ".jsx",
  ".html",
  ".css",
  ".scss",
  ".sass",
  ".ts",
  ".tsx",
  ".java",
  ".cs",
  ".php",
  ".c",
  ".cc",
  ".cpp",
  ".cxx",
  ".h",
  ".hh",
  ".hpp",
  ".rs",
  ".swift",
  ".go",
  ".rb",
  ".kt",
  ".kts",
  ".scala",
  ".sh",
  ".bash",
  ".zsh",
  ".bat",
  ".csv",
  ".log",
  ".ini",
  ".cfg",
  ".config",
  ".json",
  ".yaml",
  ".yml",
  ".toml",
  ".lua",
  ".sql",
  ".md",
  ".tex",
  ".latex",
  ".asm",
  ".ino",
  ".s"
]);
var SUPPORTED_PROMPT_FILE_TYPES_LIST = Array.from(SUPPORTED_PROMPT_FILE_TYPES_SET).join(",");

// src/agent/claude.ts
import assert from "node:assert";
import { spawn } from "node:child_process";
import fs5 from "node:fs";
import { createRequire } from "node:module";
import nodePath5 from "node:path";
import { inspect } from "node:util";
import {
  query
} from "@anthropic-ai/claude-code";

// ../../node_modules/.pnpm/istextorbinary@9.5.0/node_modules/istextorbinary/edition-es2017-esm/index.js
function getEncoding(buffer, opts) {
  var _a, _b;
  if (!buffer)
    return null;
  const textEncoding = "utf8";
  const binaryEncoding = "binary";
  const chunkLength = (_a = opts === null || opts === void 0 ? void 0 : opts.chunkLength) !== null && _a !== void 0 ? _a : 24;
  let chunkBegin = (_b = opts === null || opts === void 0 ? void 0 : opts.chunkBegin) !== null && _b !== void 0 ? _b : 0;
  if ((opts === null || opts === void 0 ? void 0 : opts.chunkBegin) == null) {
    let encoding = getEncoding(buffer, { chunkLength, chunkBegin });
    if (encoding === textEncoding) {
      chunkBegin = Math.max(0, Math.floor(buffer.length / 2) - chunkLength);
      encoding = getEncoding(buffer, {
        chunkLength,
        chunkBegin
      });
      if (encoding === textEncoding) {
        chunkBegin = Math.max(0, buffer.length - chunkLength);
        encoding = getEncoding(buffer, {
          chunkLength,
          chunkBegin
        });
      }
    }
    return encoding;
  } else {
    chunkBegin = getChunkBegin(buffer, chunkBegin);
    if (chunkBegin === -1) {
      return binaryEncoding;
    }
    const chunkEnd = getChunkEnd(buffer, Math.min(buffer.length, chunkBegin + chunkLength));
    if (chunkEnd > buffer.length) {
      return binaryEncoding;
    }
    const contentChunkUTF8 = buffer.toString(textEncoding, chunkBegin, chunkEnd);
    for (let i = 0; i < contentChunkUTF8.length; ++i) {
      const charCode = contentChunkUTF8.charCodeAt(i);
      if (charCode === 65533 || charCode <= 8) {
        return binaryEncoding;
      }
    }
    return textEncoding;
  }
}
function getChunkBegin(buf, chunkBegin) {
  if (chunkBegin === 0) {
    return 0;
  }
  if (!isLaterByteOfUtf8(buf[chunkBegin])) {
    return chunkBegin;
  }
  let begin = chunkBegin - 3;
  if (begin >= 0) {
    if (isFirstByteOf4ByteChar(buf[begin])) {
      return begin;
    }
  }
  begin = chunkBegin - 2;
  if (begin >= 0) {
    if (isFirstByteOf4ByteChar(buf[begin]) || isFirstByteOf3ByteChar(buf[begin])) {
      return begin;
    }
  }
  begin = chunkBegin - 1;
  if (begin >= 0) {
    if (isFirstByteOf4ByteChar(buf[begin]) || isFirstByteOf3ByteChar(buf[begin]) || isFirstByteOf2ByteChar(buf[begin])) {
      return begin;
    }
  }
  return -1;
}
function getChunkEnd(buf, chunkEnd) {
  if (chunkEnd === buf.length) {
    return chunkEnd;
  }
  let index = chunkEnd - 3;
  if (index >= 0) {
    if (isFirstByteOf4ByteChar(buf[index])) {
      return chunkEnd + 1;
    }
  }
  index = chunkEnd - 2;
  if (index >= 0) {
    if (isFirstByteOf4ByteChar(buf[index])) {
      return chunkEnd + 2;
    }
    if (isFirstByteOf3ByteChar(buf[index])) {
      return chunkEnd + 1;
    }
  }
  index = chunkEnd - 1;
  if (index >= 0) {
    if (isFirstByteOf4ByteChar(buf[index])) {
      return chunkEnd + 3;
    }
    if (isFirstByteOf3ByteChar(buf[index])) {
      return chunkEnd + 2;
    }
    if (isFirstByteOf2ByteChar(buf[index])) {
      return chunkEnd + 1;
    }
  }
  return chunkEnd;
}
function isFirstByteOf4ByteChar(byte) {
  return byte >> 3 === 30;
}
function isFirstByteOf3ByteChar(byte) {
  return byte >> 4 === 14;
}
function isFirstByteOf2ByteChar(byte) {
  return byte >> 5 === 6;
}
function isLaterByteOfUtf8(byte) {
  return byte >> 6 === 2;
}

// ../cloudflare-utils/src/is-binary-file.ts
function isBinaryFile(buffer) {
  if (buffer === void 0) {
    return false;
  }
  const nodeBuffer = Buffer.from(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  return getEncoding(nodeBuffer, { chunkLength: 100 }) === "binary";
}

// ../prompts/src/claude-code/system-reminders.ts
var system_reminders_exports = {};
__export(system_reminders_exports, {
  colors: () => colors,
  emojis: () => emojis,
  supabase: () => supabase
});
var supabase = `
<system-reminder>A Supabase database is available to use for any data persistence. ALWAYS use it unless explicitly requested otherwise.</system-reminder>
`.trim();
var colors = `
NEVER use purple, indigo, or similar violet hues unless the user specifically requests these colors.
`.trim();
var emojis = `
NEVER use emojis in your responses!
`.trim();

// ../../node_modules/.pnpm/chokidar@4.0.3/node_modules/chokidar/esm/index.js
import { stat as statcb } from "fs";
import { stat as stat3, readdir as readdir2 } from "fs/promises";
import { EventEmitter } from "events";
import * as sysPath2 from "path";

// ../../node_modules/.pnpm/readdirp@4.0.2/node_modules/readdirp/esm/index.js
import { stat, lstat, readdir, realpath } from "fs/promises";
import { Readable as Readable2 } from "stream";
import { resolve as pathResolve, relative as pathRelative, join as pathJoin, sep as pathSep } from "path";
function defaultOptions() {
  return {
    root: ".",
    fileFilter: (_path) => true,
    directoryFilter: (_path) => true,
    type: FILE_TYPE,
    lstat: false,
    depth: 2147483648,
    alwaysStat: false,
    highWaterMark: 4096
  };
}
var RECURSIVE_ERROR_CODE = "READDIRP_RECURSIVE_ERROR";
var NORMAL_FLOW_ERRORS = /* @__PURE__ */ new Set(["ENOENT", "EPERM", "EACCES", "ELOOP", RECURSIVE_ERROR_CODE]);
var FILE_TYPE = "files";
var DIR_TYPE = "directories";
var FILE_DIR_TYPE = "files_directories";
var EVERYTHING_TYPE = "all";
var ALL_TYPES = [FILE_TYPE, DIR_TYPE, FILE_DIR_TYPE, EVERYTHING_TYPE];
var DIR_TYPES = /* @__PURE__ */ new Set([DIR_TYPE, FILE_DIR_TYPE, EVERYTHING_TYPE]);
var FILE_TYPES = /* @__PURE__ */ new Set([FILE_TYPE, FILE_DIR_TYPE, EVERYTHING_TYPE]);
var isNormalFlowError = (error) => NORMAL_FLOW_ERRORS.has(error.code);
var wantBigintFsStats = process.platform === "win32";
var emptyFn = (_path) => true;
var normalizeFilter = (filter) => {
  if (filter === void 0)
    return emptyFn;
  if (typeof filter === "function")
    return filter;
  if (typeof filter === "string") {
    const fl = filter.trim();
    return (entry) => entry.basename === fl;
  }
  if (Array.isArray(filter)) {
    const trItems = filter.map((item) => item.trim());
    return (entry) => trItems.some((f) => entry.basename === f);
  }
  return emptyFn;
};
var ReaddirpStream = class extends Readable2 {
  constructor(options = {}) {
    super({
      objectMode: true,
      autoDestroy: true,
      highWaterMark: options.highWaterMark
    });
    const opts = { ...defaultOptions(), ...options };
    const { root, type } = opts;
    this._fileFilter = normalizeFilter(opts.fileFilter);
    this._directoryFilter = normalizeFilter(opts.directoryFilter);
    const statMethod = opts.lstat ? lstat : stat;
    if (wantBigintFsStats) {
      this._stat = (path) => statMethod(path, { bigint: true });
    } else {
      this._stat = statMethod;
    }
    this._maxDepth = opts.depth;
    this._wantsDir = DIR_TYPES.has(type);
    this._wantsFile = FILE_TYPES.has(type);
    this._wantsEverything = type === EVERYTHING_TYPE;
    this._root = pathResolve(root);
    this._isDirent = !opts.alwaysStat;
    this._statsProp = this._isDirent ? "dirent" : "stats";
    this._rdOptions = { encoding: "utf8", withFileTypes: this._isDirent };
    this.parents = [this._exploreDir(root, 1)];
    this.reading = false;
    this.parent = void 0;
  }
  async _read(batch) {
    if (this.reading)
      return;
    this.reading = true;
    try {
      while (!this.destroyed && batch > 0) {
        const par = this.parent;
        const fil = par && par.files;
        if (fil && fil.length > 0) {
          const { path, depth } = par;
          const slice = fil.splice(0, batch).map((dirent) => this._formatEntry(dirent, path));
          const awaited = await Promise.all(slice);
          for (const entry of awaited) {
            if (!entry) {
              batch--;
              return;
            }
            if (this.destroyed)
              return;
            const entryType = await this._getEntryType(entry);
            if (entryType === "directory" && this._directoryFilter(entry)) {
              if (depth <= this._maxDepth) {
                this.parents.push(this._exploreDir(entry.fullPath, depth + 1));
              }
              if (this._wantsDir) {
                this.push(entry);
                batch--;
              }
            } else if ((entryType === "file" || this._includeAsFile(entry)) && this._fileFilter(entry)) {
              if (this._wantsFile) {
                this.push(entry);
                batch--;
              }
            }
          }
        } else {
          const parent = this.parents.pop();
          if (!parent) {
            this.push(null);
            break;
          }
          this.parent = await parent;
          if (this.destroyed)
            return;
        }
      }
    } catch (error) {
      this.destroy(error);
    } finally {
      this.reading = false;
    }
  }
  async _exploreDir(path, depth) {
    let files;
    try {
      files = await readdir(path, this._rdOptions);
    } catch (error) {
      this._onError(error);
    }
    return { files, depth, path };
  }
  async _formatEntry(dirent, path) {
    let entry;
    const basename4 = this._isDirent ? dirent.name : dirent;
    try {
      const fullPath = pathResolve(pathJoin(path, basename4));
      entry = { path: pathRelative(this._root, fullPath), fullPath, basename: basename4 };
      entry[this._statsProp] = this._isDirent ? dirent : await this._stat(fullPath);
    } catch (err) {
      this._onError(err);
      return;
    }
    return entry;
  }
  _onError(err) {
    if (isNormalFlowError(err) && !this.destroyed) {
      this.emit("warn", err);
    } else {
      this.destroy(err);
    }
  }
  async _getEntryType(entry) {
    if (!entry && this._statsProp in entry) {
      return "";
    }
    const stats = entry[this._statsProp];
    if (stats.isFile())
      return "file";
    if (stats.isDirectory())
      return "directory";
    if (stats && stats.isSymbolicLink()) {
      const full = entry.fullPath;
      try {
        const entryRealPath = await realpath(full);
        const entryRealPathStats = await lstat(entryRealPath);
        if (entryRealPathStats.isFile()) {
          return "file";
        }
        if (entryRealPathStats.isDirectory()) {
          const len = entryRealPath.length;
          if (full.startsWith(entryRealPath) && full.substr(len, 1) === pathSep) {
            const recursiveError = new Error(`Circular symlink detected: "${full}" points to "${entryRealPath}"`);
            recursiveError.code = RECURSIVE_ERROR_CODE;
            return this._onError(recursiveError);
          }
          return "directory";
        }
      } catch (error) {
        this._onError(error);
        return "";
      }
    }
  }
  _includeAsFile(entry) {
    const stats = entry && entry[this._statsProp];
    return stats && this._wantsEverything && !stats.isDirectory();
  }
};
var readdirp = (root, options = {}) => {
  let type = options.entryType || options.type;
  if (type === "both")
    type = FILE_DIR_TYPE;
  if (type)
    options.type = type;
  if (!root) {
    throw new Error("readdirp: root argument is required. Usage: readdirp(root, options)");
  } else if (typeof root !== "string") {
    throw new TypeError("readdirp: root argument must be a string. Usage: readdirp(root, options)");
  } else if (type && !ALL_TYPES.includes(type)) {
    throw new Error(`readdirp: Invalid type passed. Use one of ${ALL_TYPES.join(", ")}`);
  }
  options.root = root;
  return new ReaddirpStream(options);
};

// ../../node_modules/.pnpm/chokidar@4.0.3/node_modules/chokidar/esm/handler.js
import { watchFile, unwatchFile, watch as fs_watch } from "fs";
import { open, stat as stat2, lstat as lstat2, realpath as fsrealpath } from "fs/promises";
import * as sysPath from "path";
import { type as osType } from "os";
var STR_DATA = "data";
var STR_END = "end";
var STR_CLOSE = "close";
var EMPTY_FN = () => {
};
var pl = process.platform;
var isWindows = pl === "win32";
var isMacos = pl === "darwin";
var isLinux = pl === "linux";
var isFreeBSD = pl === "freebsd";
var isIBMi = osType() === "OS400";
var EVENTS = {
  ALL: "all",
  READY: "ready",
  ADD: "add",
  CHANGE: "change",
  ADD_DIR: "addDir",
  UNLINK: "unlink",
  UNLINK_DIR: "unlinkDir",
  RAW: "raw",
  ERROR: "error"
};
var EV = EVENTS;
var THROTTLE_MODE_WATCH = "watch";
var statMethods = { lstat: lstat2, stat: stat2 };
var KEY_LISTENERS = "listeners";
var KEY_ERR = "errHandlers";
var KEY_RAW = "rawEmitters";
var HANDLER_KEYS = [KEY_LISTENERS, KEY_ERR, KEY_RAW];
var binaryExtensions = /* @__PURE__ */ new Set([
  "3dm",
  "3ds",
  "3g2",
  "3gp",
  "7z",
  "a",
  "aac",
  "adp",
  "afdesign",
  "afphoto",
  "afpub",
  "ai",
  "aif",
  "aiff",
  "alz",
  "ape",
  "apk",
  "appimage",
  "ar",
  "arj",
  "asf",
  "au",
  "avi",
  "bak",
  "baml",
  "bh",
  "bin",
  "bk",
  "bmp",
  "btif",
  "bz2",
  "bzip2",
  "cab",
  "caf",
  "cgm",
  "class",
  "cmx",
  "cpio",
  "cr2",
  "cur",
  "dat",
  "dcm",
  "deb",
  "dex",
  "djvu",
  "dll",
  "dmg",
  "dng",
  "doc",
  "docm",
  "docx",
  "dot",
  "dotm",
  "dra",
  "DS_Store",
  "dsk",
  "dts",
  "dtshd",
  "dvb",
  "dwg",
  "dxf",
  "ecelp4800",
  "ecelp7470",
  "ecelp9600",
  "egg",
  "eol",
  "eot",
  "epub",
  "exe",
  "f4v",
  "fbs",
  "fh",
  "fla",
  "flac",
  "flatpak",
  "fli",
  "flv",
  "fpx",
  "fst",
  "fvt",
  "g3",
  "gh",
  "gif",
  "graffle",
  "gz",
  "gzip",
  "h261",
  "h263",
  "h264",
  "icns",
  "ico",
  "ief",
  "img",
  "ipa",
  "iso",
  "jar",
  "jpeg",
  "jpg",
  "jpgv",
  "jpm",
  "jxr",
  "key",
  "ktx",
  "lha",
  "lib",
  "lvp",
  "lz",
  "lzh",
  "lzma",
  "lzo",
  "m3u",
  "m4a",
  "m4v",
  "mar",
  "mdi",
  "mht",
  "mid",
  "midi",
  "mj2",
  "mka",
  "mkv",
  "mmr",
  "mng",
  "mobi",
  "mov",
  "movie",
  "mp3",
  "mp4",
  "mp4a",
  "mpeg",
  "mpg",
  "mpga",
  "mxu",
  "nef",
  "npx",
  "numbers",
  "nupkg",
  "o",
  "odp",
  "ods",
  "odt",
  "oga",
  "ogg",
  "ogv",
  "otf",
  "ott",
  "pages",
  "pbm",
  "pcx",
  "pdb",
  "pdf",
  "pea",
  "pgm",
  "pic",
  "png",
  "pnm",
  "pot",
  "potm",
  "potx",
  "ppa",
  "ppam",
  "ppm",
  "pps",
  "ppsm",
  "ppsx",
  "ppt",
  "pptm",
  "pptx",
  "psd",
  "pya",
  "pyc",
  "pyo",
  "pyv",
  "qt",
  "rar",
  "ras",
  "raw",
  "resources",
  "rgb",
  "rip",
  "rlc",
  "rmf",
  "rmvb",
  "rpm",
  "rtf",
  "rz",
  "s3m",
  "s7z",
  "scpt",
  "sgi",
  "shar",
  "snap",
  "sil",
  "sketch",
  "slk",
  "smv",
  "snk",
  "so",
  "stl",
  "suo",
  "sub",
  "swf",
  "tar",
  "tbz",
  "tbz2",
  "tga",
  "tgz",
  "thmx",
  "tif",
  "tiff",
  "tlz",
  "ttc",
  "ttf",
  "txz",
  "udf",
  "uvh",
  "uvi",
  "uvm",
  "uvp",
  "uvs",
  "uvu",
  "viv",
  "vob",
  "war",
  "wav",
  "wax",
  "wbmp",
  "wdp",
  "weba",
  "webm",
  "webp",
  "whl",
  "wim",
  "wm",
  "wma",
  "wmv",
  "wmx",
  "woff",
  "woff2",
  "wrm",
  "wvx",
  "xbm",
  "xif",
  "xla",
  "xlam",
  "xls",
  "xlsb",
  "xlsm",
  "xlsx",
  "xlt",
  "xltm",
  "xltx",
  "xm",
  "xmind",
  "xpi",
  "xpm",
  "xwd",
  "xz",
  "z",
  "zip",
  "zipx"
]);
var isBinaryPath = (filePath) => binaryExtensions.has(sysPath.extname(filePath).slice(1).toLowerCase());
var foreach = (val, fn) => {
  if (val instanceof Set) {
    val.forEach(fn);
  } else {
    fn(val);
  }
};
var addAndConvert = (main, prop, item) => {
  let container = main[prop];
  if (!(container instanceof Set)) {
    main[prop] = container = /* @__PURE__ */ new Set([container]);
  }
  container.add(item);
};
var clearItem = (cont) => (key) => {
  const set = cont[key];
  if (set instanceof Set) {
    set.clear();
  } else {
    delete cont[key];
  }
};
var delFromSet = (main, prop, item) => {
  const container = main[prop];
  if (container instanceof Set) {
    container.delete(item);
  } else if (container === item) {
    delete main[prop];
  }
};
var isEmptySet = (val) => val instanceof Set ? val.size === 0 : !val;
var FsWatchInstances = /* @__PURE__ */ new Map();
function createFsWatchInstance(path, options, listener, errHandler, emitRaw) {
  const handleEvent = (rawEvent, evPath) => {
    listener(path);
    emitRaw(rawEvent, evPath, { watchedPath: path });
    if (evPath && path !== evPath) {
      fsWatchBroadcast(sysPath.resolve(path, evPath), KEY_LISTENERS, sysPath.join(path, evPath));
    }
  };
  try {
    return fs_watch(path, {
      persistent: options.persistent
    }, handleEvent);
  } catch (error) {
    errHandler(error);
    return void 0;
  }
}
var fsWatchBroadcast = (fullPath, listenerType, val1, val2, val3) => {
  const cont = FsWatchInstances.get(fullPath);
  if (!cont)
    return;
  foreach(cont[listenerType], (listener) => {
    listener(val1, val2, val3);
  });
};
var setFsWatchListener = (path, fullPath, options, handlers) => {
  const { listener, errHandler, rawEmitter } = handlers;
  let cont = FsWatchInstances.get(fullPath);
  let watcher;
  if (!options.persistent) {
    watcher = createFsWatchInstance(path, options, listener, errHandler, rawEmitter);
    if (!watcher)
      return;
    return watcher.close.bind(watcher);
  }
  if (cont) {
    addAndConvert(cont, KEY_LISTENERS, listener);
    addAndConvert(cont, KEY_ERR, errHandler);
    addAndConvert(cont, KEY_RAW, rawEmitter);
  } else {
    watcher = createFsWatchInstance(
      path,
      options,
      fsWatchBroadcast.bind(null, fullPath, KEY_LISTENERS),
      errHandler,
      // no need to use broadcast here
      fsWatchBroadcast.bind(null, fullPath, KEY_RAW)
    );
    if (!watcher)
      return;
    watcher.on(EV.ERROR, async (error) => {
      const broadcastErr = fsWatchBroadcast.bind(null, fullPath, KEY_ERR);
      if (cont)
        cont.watcherUnusable = true;
      if (isWindows && error.code === "EPERM") {
        try {
          const fd = await open(path, "r");
          await fd.close();
          broadcastErr(error);
        } catch (err) {
        }
      } else {
        broadcastErr(error);
      }
    });
    cont = {
      listeners: listener,
      errHandlers: errHandler,
      rawEmitters: rawEmitter,
      watcher
    };
    FsWatchInstances.set(fullPath, cont);
  }
  return () => {
    delFromSet(cont, KEY_LISTENERS, listener);
    delFromSet(cont, KEY_ERR, errHandler);
    delFromSet(cont, KEY_RAW, rawEmitter);
    if (isEmptySet(cont.listeners)) {
      cont.watcher.close();
      FsWatchInstances.delete(fullPath);
      HANDLER_KEYS.forEach(clearItem(cont));
      cont.watcher = void 0;
      Object.freeze(cont);
    }
  };
};
var FsWatchFileInstances = /* @__PURE__ */ new Map();
var setFsWatchFileListener = (path, fullPath, options, handlers) => {
  const { listener, rawEmitter } = handlers;
  let cont = FsWatchFileInstances.get(fullPath);
  const copts = cont && cont.options;
  if (copts && (copts.persistent < options.persistent || copts.interval > options.interval)) {
    unwatchFile(fullPath);
    cont = void 0;
  }
  if (cont) {
    addAndConvert(cont, KEY_LISTENERS, listener);
    addAndConvert(cont, KEY_RAW, rawEmitter);
  } else {
    cont = {
      listeners: listener,
      rawEmitters: rawEmitter,
      options,
      watcher: watchFile(fullPath, options, (curr, prev) => {
        foreach(cont.rawEmitters, (rawEmitter2) => {
          rawEmitter2(EV.CHANGE, fullPath, { curr, prev });
        });
        const currmtime = curr.mtimeMs;
        if (curr.size !== prev.size || currmtime > prev.mtimeMs || currmtime === 0) {
          foreach(cont.listeners, (listener2) => listener2(path, curr));
        }
      })
    };
    FsWatchFileInstances.set(fullPath, cont);
  }
  return () => {
    delFromSet(cont, KEY_LISTENERS, listener);
    delFromSet(cont, KEY_RAW, rawEmitter);
    if (isEmptySet(cont.listeners)) {
      FsWatchFileInstances.delete(fullPath);
      unwatchFile(fullPath);
      cont.options = cont.watcher = void 0;
      Object.freeze(cont);
    }
  };
};
var NodeFsHandler = class {
  constructor(fsW) {
    this.fsw = fsW;
    this._boundHandleError = (error) => fsW._handleError(error);
  }
  /**
   * Watch file for changes with fs_watchFile or fs_watch.
   * @param path to file or dir
   * @param listener on fs change
   * @returns closer for the watcher instance
   */
  _watchWithNodeFs(path, listener) {
    const opts = this.fsw.options;
    const directory = sysPath.dirname(path);
    const basename4 = sysPath.basename(path);
    const parent = this.fsw._getWatchedDir(directory);
    parent.add(basename4);
    const absolutePath = sysPath.resolve(path);
    const options = {
      persistent: opts.persistent
    };
    if (!listener)
      listener = EMPTY_FN;
    let closer;
    if (opts.usePolling) {
      const enableBin = opts.interval !== opts.binaryInterval;
      options.interval = enableBin && isBinaryPath(basename4) ? opts.binaryInterval : opts.interval;
      closer = setFsWatchFileListener(path, absolutePath, options, {
        listener,
        rawEmitter: this.fsw._emitRaw
      });
    } else {
      closer = setFsWatchListener(path, absolutePath, options, {
        listener,
        errHandler: this._boundHandleError,
        rawEmitter: this.fsw._emitRaw
      });
    }
    return closer;
  }
  /**
   * Watch a file and emit add event if warranted.
   * @returns closer for the watcher instance
   */
  _handleFile(file, stats, initialAdd) {
    if (this.fsw.closed) {
      return;
    }
    const dirname3 = sysPath.dirname(file);
    const basename4 = sysPath.basename(file);
    const parent = this.fsw._getWatchedDir(dirname3);
    let prevStats = stats;
    if (parent.has(basename4))
      return;
    const listener = async (path, newStats) => {
      if (!this.fsw._throttle(THROTTLE_MODE_WATCH, file, 5))
        return;
      if (!newStats || newStats.mtimeMs === 0) {
        try {
          const newStats2 = await stat2(file);
          if (this.fsw.closed)
            return;
          const at = newStats2.atimeMs;
          const mt = newStats2.mtimeMs;
          if (!at || at <= mt || mt !== prevStats.mtimeMs) {
            this.fsw._emit(EV.CHANGE, file, newStats2);
          }
          if ((isMacos || isLinux || isFreeBSD) && prevStats.ino !== newStats2.ino) {
            this.fsw._closeFile(path);
            prevStats = newStats2;
            const closer2 = this._watchWithNodeFs(file, listener);
            if (closer2)
              this.fsw._addPathCloser(path, closer2);
          } else {
            prevStats = newStats2;
          }
        } catch (error) {
          this.fsw._remove(dirname3, basename4);
        }
      } else if (parent.has(basename4)) {
        const at = newStats.atimeMs;
        const mt = newStats.mtimeMs;
        if (!at || at <= mt || mt !== prevStats.mtimeMs) {
          this.fsw._emit(EV.CHANGE, file, newStats);
        }
        prevStats = newStats;
      }
    };
    const closer = this._watchWithNodeFs(file, listener);
    if (!(initialAdd && this.fsw.options.ignoreInitial) && this.fsw._isntIgnored(file)) {
      if (!this.fsw._throttle(EV.ADD, file, 0))
        return;
      this.fsw._emit(EV.ADD, file, stats);
    }
    return closer;
  }
  /**
   * Handle symlinks encountered while reading a dir.
   * @param entry returned by readdirp
   * @param directory path of dir being read
   * @param path of this item
   * @param item basename of this item
   * @returns true if no more processing is needed for this entry.
   */
  async _handleSymlink(entry, directory, path, item) {
    if (this.fsw.closed) {
      return;
    }
    const full = entry.fullPath;
    const dir = this.fsw._getWatchedDir(directory);
    if (!this.fsw.options.followSymlinks) {
      this.fsw._incrReadyCount();
      let linkPath;
      try {
        linkPath = await fsrealpath(path);
      } catch (e) {
        this.fsw._emitReady();
        return true;
      }
      if (this.fsw.closed)
        return;
      if (dir.has(item)) {
        if (this.fsw._symlinkPaths.get(full) !== linkPath) {
          this.fsw._symlinkPaths.set(full, linkPath);
          this.fsw._emit(EV.CHANGE, path, entry.stats);
        }
      } else {
        dir.add(item);
        this.fsw._symlinkPaths.set(full, linkPath);
        this.fsw._emit(EV.ADD, path, entry.stats);
      }
      this.fsw._emitReady();
      return true;
    }
    if (this.fsw._symlinkPaths.has(full)) {
      return true;
    }
    this.fsw._symlinkPaths.set(full, true);
  }
  _handleRead(directory, initialAdd, wh, target, dir, depth, throttler) {
    directory = sysPath.join(directory, "");
    throttler = this.fsw._throttle("readdir", directory, 1e3);
    if (!throttler)
      return;
    const previous = this.fsw._getWatchedDir(wh.path);
    const current = /* @__PURE__ */ new Set();
    let stream2 = this.fsw._readdirp(directory, {
      fileFilter: (entry) => wh.filterPath(entry),
      directoryFilter: (entry) => wh.filterDir(entry)
    });
    if (!stream2)
      return;
    stream2.on(STR_DATA, async (entry) => {
      if (this.fsw.closed) {
        stream2 = void 0;
        return;
      }
      const item = entry.path;
      let path = sysPath.join(directory, item);
      current.add(item);
      if (entry.stats.isSymbolicLink() && await this._handleSymlink(entry, directory, path, item)) {
        return;
      }
      if (this.fsw.closed) {
        stream2 = void 0;
        return;
      }
      if (item === target || !target && !previous.has(item)) {
        this.fsw._incrReadyCount();
        path = sysPath.join(dir, sysPath.relative(dir, path));
        this._addToNodeFs(path, initialAdd, wh, depth + 1);
      }
    }).on(EV.ERROR, this._boundHandleError);
    return new Promise((resolve3, reject) => {
      if (!stream2)
        return reject();
      stream2.once(STR_END, () => {
        if (this.fsw.closed) {
          stream2 = void 0;
          return;
        }
        const wasThrottled = throttler ? throttler.clear() : false;
        resolve3(void 0);
        previous.getChildren().filter((item) => {
          return item !== directory && !current.has(item);
        }).forEach((item) => {
          this.fsw._remove(directory, item);
        });
        stream2 = void 0;
        if (wasThrottled)
          this._handleRead(directory, false, wh, target, dir, depth, throttler);
      });
    });
  }
  /**
   * Read directory to add / remove files from `@watched` list and re-read it on change.
   * @param dir fs path
   * @param stats
   * @param initialAdd
   * @param depth relative to user-supplied path
   * @param target child path targeted for watch
   * @param wh Common watch helpers for this path
   * @param realpath
   * @returns closer for the watcher instance.
   */
  async _handleDir(dir, stats, initialAdd, depth, target, wh, realpath2) {
    const parentDir = this.fsw._getWatchedDir(sysPath.dirname(dir));
    const tracked = parentDir.has(sysPath.basename(dir));
    if (!(initialAdd && this.fsw.options.ignoreInitial) && !target && !tracked) {
      this.fsw._emit(EV.ADD_DIR, dir, stats);
    }
    parentDir.add(sysPath.basename(dir));
    this.fsw._getWatchedDir(dir);
    let throttler;
    let closer;
    const oDepth = this.fsw.options.depth;
    if ((oDepth == null || depth <= oDepth) && !this.fsw._symlinkPaths.has(realpath2)) {
      if (!target) {
        await this._handleRead(dir, initialAdd, wh, target, dir, depth, throttler);
        if (this.fsw.closed)
          return;
      }
      closer = this._watchWithNodeFs(dir, (dirPath, stats2) => {
        if (stats2 && stats2.mtimeMs === 0)
          return;
        this._handleRead(dirPath, false, wh, target, dir, depth, throttler);
      });
    }
    return closer;
  }
  /**
   * Handle added file, directory, or glob pattern.
   * Delegates call to _handleFile / _handleDir after checks.
   * @param path to file or ir
   * @param initialAdd was the file added at watch instantiation?
   * @param priorWh depth relative to user-supplied path
   * @param depth Child path actually targeted for watch
   * @param target Child path actually targeted for watch
   */
  async _addToNodeFs(path, initialAdd, priorWh, depth, target) {
    const ready = this.fsw._emitReady;
    if (this.fsw._isIgnored(path) || this.fsw.closed) {
      ready();
      return false;
    }
    const wh = this.fsw._getWatchHelpers(path);
    if (priorWh) {
      wh.filterPath = (entry) => priorWh.filterPath(entry);
      wh.filterDir = (entry) => priorWh.filterDir(entry);
    }
    try {
      const stats = await statMethods[wh.statMethod](wh.watchPath);
      if (this.fsw.closed)
        return;
      if (this.fsw._isIgnored(wh.watchPath, stats)) {
        ready();
        return false;
      }
      const follow = this.fsw.options.followSymlinks;
      let closer;
      if (stats.isDirectory()) {
        const absPath = sysPath.resolve(path);
        const targetPath = follow ? await fsrealpath(path) : path;
        if (this.fsw.closed)
          return;
        closer = await this._handleDir(wh.watchPath, stats, initialAdd, depth, target, wh, targetPath);
        if (this.fsw.closed)
          return;
        if (absPath !== targetPath && targetPath !== void 0) {
          this.fsw._symlinkPaths.set(absPath, targetPath);
        }
      } else if (stats.isSymbolicLink()) {
        const targetPath = follow ? await fsrealpath(path) : path;
        if (this.fsw.closed)
          return;
        const parent = sysPath.dirname(wh.watchPath);
        this.fsw._getWatchedDir(parent).add(wh.watchPath);
        this.fsw._emit(EV.ADD, wh.watchPath, stats);
        closer = await this._handleDir(parent, stats, initialAdd, depth, path, wh, targetPath);
        if (this.fsw.closed)
          return;
        if (targetPath !== void 0) {
          this.fsw._symlinkPaths.set(sysPath.resolve(path), targetPath);
        }
      } else {
        closer = this._handleFile(wh.watchPath, stats, initialAdd);
      }
      ready();
      if (closer)
        this.fsw._addPathCloser(path, closer);
      return false;
    } catch (error) {
      if (this.fsw._handleError(error)) {
        ready();
        return path;
      }
    }
  }
};

// ../../node_modules/.pnpm/chokidar@4.0.3/node_modules/chokidar/esm/index.js
var SLASH = "/";
var SLASH_SLASH = "//";
var ONE_DOT = ".";
var TWO_DOTS = "..";
var STRING_TYPE = "string";
var BACK_SLASH_RE = /\\/g;
var DOUBLE_SLASH_RE = /\/\//;
var DOT_RE = /\..*\.(sw[px])$|~$|\.subl.*\.tmp/;
var REPLACER_RE = /^\.[/\\]/;
function arrify(item) {
  return Array.isArray(item) ? item : [item];
}
var isMatcherObject = (matcher) => typeof matcher === "object" && matcher !== null && !(matcher instanceof RegExp);
function createPattern(matcher) {
  if (typeof matcher === "function")
    return matcher;
  if (typeof matcher === "string")
    return (string) => matcher === string;
  if (matcher instanceof RegExp)
    return (string) => matcher.test(string);
  if (typeof matcher === "object" && matcher !== null) {
    return (string) => {
      if (matcher.path === string)
        return true;
      if (matcher.recursive) {
        const relative3 = sysPath2.relative(matcher.path, string);
        if (!relative3) {
          return false;
        }
        return !relative3.startsWith("..") && !sysPath2.isAbsolute(relative3);
      }
      return false;
    };
  }
  return () => false;
}
function normalizePath(path) {
  if (typeof path !== "string")
    throw new Error("string expected");
  path = sysPath2.normalize(path);
  path = path.replace(/\\/g, "/");
  let prepend = false;
  if (path.startsWith("//"))
    prepend = true;
  const DOUBLE_SLASH_RE2 = /\/\//;
  while (path.match(DOUBLE_SLASH_RE2))
    path = path.replace(DOUBLE_SLASH_RE2, "/");
  if (prepend)
    path = "/" + path;
  return path;
}
function matchPatterns(patterns, testString, stats) {
  const path = normalizePath(testString);
  for (let index = 0; index < patterns.length; index++) {
    const pattern = patterns[index];
    if (pattern(path, stats)) {
      return true;
    }
  }
  return false;
}
function anymatch(matchers, testString) {
  if (matchers == null) {
    throw new TypeError("anymatch: specify first argument");
  }
  const matchersArray = arrify(matchers);
  const patterns = matchersArray.map((matcher) => createPattern(matcher));
  if (testString == null) {
    return (testString2, stats) => {
      return matchPatterns(patterns, testString2, stats);
    };
  }
  return matchPatterns(patterns, testString);
}
var unifyPaths = (paths_) => {
  const paths = arrify(paths_).flat();
  if (!paths.every((p) => typeof p === STRING_TYPE)) {
    throw new TypeError(`Non-string provided as watch path: ${paths}`);
  }
  return paths.map(normalizePathToUnix);
};
var toUnix = (string) => {
  let str = string.replace(BACK_SLASH_RE, SLASH);
  let prepend = false;
  if (str.startsWith(SLASH_SLASH)) {
    prepend = true;
  }
  while (str.match(DOUBLE_SLASH_RE)) {
    str = str.replace(DOUBLE_SLASH_RE, SLASH);
  }
  if (prepend) {
    str = SLASH + str;
  }
  return str;
};
var normalizePathToUnix = (path) => toUnix(sysPath2.normalize(toUnix(path)));
var normalizeIgnored = (cwd = "") => (path) => {
  if (typeof path === "string") {
    return normalizePathToUnix(sysPath2.isAbsolute(path) ? path : sysPath2.join(cwd, path));
  } else {
    return path;
  }
};
var getAbsolutePath = (path, cwd) => {
  if (sysPath2.isAbsolute(path)) {
    return path;
  }
  return sysPath2.join(cwd, path);
};
var EMPTY_SET = Object.freeze(/* @__PURE__ */ new Set());
var DirEntry = class {
  constructor(dir, removeWatcher) {
    this.path = dir;
    this._removeWatcher = removeWatcher;
    this.items = /* @__PURE__ */ new Set();
  }
  add(item) {
    const { items } = this;
    if (!items)
      return;
    if (item !== ONE_DOT && item !== TWO_DOTS)
      items.add(item);
  }
  async remove(item) {
    const { items } = this;
    if (!items)
      return;
    items.delete(item);
    if (items.size > 0)
      return;
    const dir = this.path;
    try {
      await readdir2(dir);
    } catch (err) {
      if (this._removeWatcher) {
        this._removeWatcher(sysPath2.dirname(dir), sysPath2.basename(dir));
      }
    }
  }
  has(item) {
    const { items } = this;
    if (!items)
      return;
    return items.has(item);
  }
  getChildren() {
    const { items } = this;
    if (!items)
      return [];
    return [...items.values()];
  }
  dispose() {
    this.items.clear();
    this.path = "";
    this._removeWatcher = EMPTY_FN;
    this.items = EMPTY_SET;
    Object.freeze(this);
  }
};
var STAT_METHOD_F = "stat";
var STAT_METHOD_L = "lstat";
var WatchHelper = class {
  constructor(path, follow, fsw) {
    this.fsw = fsw;
    const watchPath = path;
    this.path = path = path.replace(REPLACER_RE, "");
    this.watchPath = watchPath;
    this.fullWatchPath = sysPath2.resolve(watchPath);
    this.dirParts = [];
    this.dirParts.forEach((parts) => {
      if (parts.length > 1)
        parts.pop();
    });
    this.followSymlinks = follow;
    this.statMethod = follow ? STAT_METHOD_F : STAT_METHOD_L;
  }
  entryPath(entry) {
    return sysPath2.join(this.watchPath, sysPath2.relative(this.watchPath, entry.fullPath));
  }
  filterPath(entry) {
    const { stats } = entry;
    if (stats && stats.isSymbolicLink())
      return this.filterDir(entry);
    const resolvedPath = this.entryPath(entry);
    return this.fsw._isntIgnored(resolvedPath, stats) && this.fsw._hasReadPermissions(stats);
  }
  filterDir(entry) {
    return this.fsw._isntIgnored(this.entryPath(entry), entry.stats);
  }
};
var FSWatcher = class extends EventEmitter {
  // Not indenting methods for history sake; for now.
  constructor(_opts = {}) {
    super();
    this.closed = false;
    this._closers = /* @__PURE__ */ new Map();
    this._ignoredPaths = /* @__PURE__ */ new Set();
    this._throttled = /* @__PURE__ */ new Map();
    this._streams = /* @__PURE__ */ new Set();
    this._symlinkPaths = /* @__PURE__ */ new Map();
    this._watched = /* @__PURE__ */ new Map();
    this._pendingWrites = /* @__PURE__ */ new Map();
    this._pendingUnlinks = /* @__PURE__ */ new Map();
    this._readyCount = 0;
    this._readyEmitted = false;
    const awf = _opts.awaitWriteFinish;
    const DEF_AWF = { stabilityThreshold: 2e3, pollInterval: 100 };
    const opts = {
      // Defaults
      persistent: true,
      ignoreInitial: false,
      ignorePermissionErrors: false,
      interval: 100,
      binaryInterval: 300,
      followSymlinks: true,
      usePolling: false,
      // useAsync: false,
      atomic: true,
      // NOTE: overwritten later (depends on usePolling)
      ..._opts,
      // Change format
      ignored: _opts.ignored ? arrify(_opts.ignored) : arrify([]),
      awaitWriteFinish: awf === true ? DEF_AWF : typeof awf === "object" ? { ...DEF_AWF, ...awf } : false
    };
    if (isIBMi)
      opts.usePolling = true;
    if (opts.atomic === void 0)
      opts.atomic = !opts.usePolling;
    const envPoll = process.env.CHOKIDAR_USEPOLLING;
    if (envPoll !== void 0) {
      const envLower = envPoll.toLowerCase();
      if (envLower === "false" || envLower === "0")
        opts.usePolling = false;
      else if (envLower === "true" || envLower === "1")
        opts.usePolling = true;
      else
        opts.usePolling = !!envLower;
    }
    const envInterval = process.env.CHOKIDAR_INTERVAL;
    if (envInterval)
      opts.interval = Number.parseInt(envInterval, 10);
    let readyCalls = 0;
    this._emitReady = () => {
      readyCalls++;
      if (readyCalls >= this._readyCount) {
        this._emitReady = EMPTY_FN;
        this._readyEmitted = true;
        process.nextTick(() => this.emit(EVENTS.READY));
      }
    };
    this._emitRaw = (...args) => this.emit(EVENTS.RAW, ...args);
    this._boundRemove = this._remove.bind(this);
    this.options = opts;
    this._nodeFsHandler = new NodeFsHandler(this);
    Object.freeze(opts);
  }
  _addIgnoredPath(matcher) {
    if (isMatcherObject(matcher)) {
      for (const ignored of this._ignoredPaths) {
        if (isMatcherObject(ignored) && ignored.path === matcher.path && ignored.recursive === matcher.recursive) {
          return;
        }
      }
    }
    this._ignoredPaths.add(matcher);
  }
  _removeIgnoredPath(matcher) {
    this._ignoredPaths.delete(matcher);
    if (typeof matcher === "string") {
      for (const ignored of this._ignoredPaths) {
        if (isMatcherObject(ignored) && ignored.path === matcher) {
          this._ignoredPaths.delete(ignored);
        }
      }
    }
  }
  // Public methods
  /**
   * Adds paths to be watched on an existing FSWatcher instance.
   * @param paths_ file or file list. Other arguments are unused
   */
  add(paths_, _origAdd, _internal) {
    const { cwd } = this.options;
    this.closed = false;
    this._closePromise = void 0;
    let paths = unifyPaths(paths_);
    if (cwd) {
      paths = paths.map((path) => {
        const absPath = getAbsolutePath(path, cwd);
        return absPath;
      });
    }
    paths.forEach((path) => {
      this._removeIgnoredPath(path);
    });
    this._userIgnored = void 0;
    if (!this._readyCount)
      this._readyCount = 0;
    this._readyCount += paths.length;
    Promise.all(paths.map(async (path) => {
      const res = await this._nodeFsHandler._addToNodeFs(path, !_internal, void 0, 0, _origAdd);
      if (res)
        this._emitReady();
      return res;
    })).then((results) => {
      if (this.closed)
        return;
      results.forEach((item) => {
        if (item)
          this.add(sysPath2.dirname(item), sysPath2.basename(_origAdd || item));
      });
    });
    return this;
  }
  /**
   * Close watchers or start ignoring events from specified paths.
   */
  unwatch(paths_) {
    if (this.closed)
      return this;
    const paths = unifyPaths(paths_);
    const { cwd } = this.options;
    paths.forEach((path) => {
      if (!sysPath2.isAbsolute(path) && !this._closers.has(path)) {
        if (cwd)
          path = sysPath2.join(cwd, path);
        path = sysPath2.resolve(path);
      }
      this._closePath(path);
      this._addIgnoredPath(path);
      if (this._watched.has(path)) {
        this._addIgnoredPath({
          path,
          recursive: true
        });
      }
      this._userIgnored = void 0;
    });
    return this;
  }
  /**
   * Close watchers and remove all listeners from watched paths.
   */
  close() {
    if (this._closePromise) {
      return this._closePromise;
    }
    this.closed = true;
    this.removeAllListeners();
    const closers = [];
    this._closers.forEach((closerList) => closerList.forEach((closer) => {
      const promise = closer();
      if (promise instanceof Promise)
        closers.push(promise);
    }));
    this._streams.forEach((stream2) => stream2.destroy());
    this._userIgnored = void 0;
    this._readyCount = 0;
    this._readyEmitted = false;
    this._watched.forEach((dirent) => dirent.dispose());
    this._closers.clear();
    this._watched.clear();
    this._streams.clear();
    this._symlinkPaths.clear();
    this._throttled.clear();
    this._closePromise = closers.length ? Promise.all(closers).then(() => void 0) : Promise.resolve();
    return this._closePromise;
  }
  /**
   * Expose list of watched paths
   * @returns for chaining
   */
  getWatched() {
    const watchList = {};
    this._watched.forEach((entry, dir) => {
      const key = this.options.cwd ? sysPath2.relative(this.options.cwd, dir) : dir;
      const index = key || ONE_DOT;
      watchList[index] = entry.getChildren().sort();
    });
    return watchList;
  }
  emitWithAll(event, args) {
    this.emit(event, ...args);
    if (event !== EVENTS.ERROR)
      this.emit(EVENTS.ALL, event, ...args);
  }
  // Common helpers
  // --------------
  /**
   * Normalize and emit events.
   * Calling _emit DOES NOT MEAN emit() would be called!
   * @param event Type of event
   * @param path File or directory path
   * @param stats arguments to be passed with event
   * @returns the error if defined, otherwise the value of the FSWatcher instance's `closed` flag
   */
  async _emit(event, path, stats) {
    if (this.closed)
      return;
    const opts = this.options;
    if (isWindows)
      path = sysPath2.normalize(path);
    if (opts.cwd)
      path = sysPath2.relative(opts.cwd, path);
    const args = [path];
    if (stats != null)
      args.push(stats);
    const awf = opts.awaitWriteFinish;
    let pw;
    if (awf && (pw = this._pendingWrites.get(path))) {
      pw.lastChange = /* @__PURE__ */ new Date();
      return this;
    }
    if (opts.atomic) {
      if (event === EVENTS.UNLINK) {
        this._pendingUnlinks.set(path, [event, ...args]);
        setTimeout(() => {
          this._pendingUnlinks.forEach((entry, path2) => {
            this.emit(...entry);
            this.emit(EVENTS.ALL, ...entry);
            this._pendingUnlinks.delete(path2);
          });
        }, typeof opts.atomic === "number" ? opts.atomic : 100);
        return this;
      }
      if (event === EVENTS.ADD && this._pendingUnlinks.has(path)) {
        event = EVENTS.CHANGE;
        this._pendingUnlinks.delete(path);
      }
    }
    if (awf && (event === EVENTS.ADD || event === EVENTS.CHANGE) && this._readyEmitted) {
      const awfEmit = (err, stats2) => {
        if (err) {
          event = EVENTS.ERROR;
          args[0] = err;
          this.emitWithAll(event, args);
        } else if (stats2) {
          if (args.length > 1) {
            args[1] = stats2;
          } else {
            args.push(stats2);
          }
          this.emitWithAll(event, args);
        }
      };
      this._awaitWriteFinish(path, awf.stabilityThreshold, event, awfEmit);
      return this;
    }
    if (event === EVENTS.CHANGE) {
      const isThrottled = !this._throttle(EVENTS.CHANGE, path, 50);
      if (isThrottled)
        return this;
    }
    if (opts.alwaysStat && stats === void 0 && (event === EVENTS.ADD || event === EVENTS.ADD_DIR || event === EVENTS.CHANGE)) {
      const fullPath = opts.cwd ? sysPath2.join(opts.cwd, path) : path;
      let stats2;
      try {
        stats2 = await stat3(fullPath);
      } catch (err) {
      }
      if (!stats2 || this.closed)
        return;
      args.push(stats2);
    }
    this.emitWithAll(event, args);
    return this;
  }
  /**
   * Common handler for errors
   * @returns The error if defined, otherwise the value of the FSWatcher instance's `closed` flag
   */
  _handleError(error) {
    const code = error && error.code;
    if (error && code !== "ENOENT" && code !== "ENOTDIR" && (!this.options.ignorePermissionErrors || code !== "EPERM" && code !== "EACCES")) {
      this.emit(EVENTS.ERROR, error);
    }
    return error || this.closed;
  }
  /**
   * Helper utility for throttling
   * @param actionType type being throttled
   * @param path being acted upon
   * @param timeout duration of time to suppress duplicate actions
   * @returns tracking object or false if action should be suppressed
   */
  _throttle(actionType, path, timeout) {
    if (!this._throttled.has(actionType)) {
      this._throttled.set(actionType, /* @__PURE__ */ new Map());
    }
    const action = this._throttled.get(actionType);
    if (!action)
      throw new Error("invalid throttle");
    const actionPath = action.get(path);
    if (actionPath) {
      actionPath.count++;
      return false;
    }
    let timeoutObject;
    const clear = () => {
      const item = action.get(path);
      const count = item ? item.count : 0;
      action.delete(path);
      clearTimeout(timeoutObject);
      if (item)
        clearTimeout(item.timeoutObject);
      return count;
    };
    timeoutObject = setTimeout(clear, timeout);
    const thr = { timeoutObject, clear, count: 0 };
    action.set(path, thr);
    return thr;
  }
  _incrReadyCount() {
    return this._readyCount++;
  }
  /**
   * Awaits write operation to finish.
   * Polls a newly created file for size variations. When files size does not change for 'threshold' milliseconds calls callback.
   * @param path being acted upon
   * @param threshold Time in milliseconds a file size must be fixed before acknowledging write OP is finished
   * @param event
   * @param awfEmit Callback to be called when ready for event to be emitted.
   */
  _awaitWriteFinish(path, threshold, event, awfEmit) {
    const awf = this.options.awaitWriteFinish;
    if (typeof awf !== "object")
      return;
    const pollInterval = awf.pollInterval;
    let timeoutHandler;
    let fullPath = path;
    if (this.options.cwd && !sysPath2.isAbsolute(path)) {
      fullPath = sysPath2.join(this.options.cwd, path);
    }
    const now = /* @__PURE__ */ new Date();
    const writes = this._pendingWrites;
    function awaitWriteFinishFn(prevStat) {
      statcb(fullPath, (err, curStat) => {
        if (err || !writes.has(path)) {
          if (err && err.code !== "ENOENT")
            awfEmit(err);
          return;
        }
        const now2 = Number(/* @__PURE__ */ new Date());
        if (prevStat && curStat.size !== prevStat.size) {
          writes.get(path).lastChange = now2;
        }
        const pw = writes.get(path);
        const df = now2 - pw.lastChange;
        if (df >= threshold) {
          writes.delete(path);
          awfEmit(void 0, curStat);
        } else {
          timeoutHandler = setTimeout(awaitWriteFinishFn, pollInterval, curStat);
        }
      });
    }
    if (!writes.has(path)) {
      writes.set(path, {
        lastChange: now,
        cancelWait: () => {
          writes.delete(path);
          clearTimeout(timeoutHandler);
          return event;
        }
      });
      timeoutHandler = setTimeout(awaitWriteFinishFn, pollInterval);
    }
  }
  /**
   * Determines whether user has asked to ignore this path.
   */
  _isIgnored(path, stats) {
    if (this.options.atomic && DOT_RE.test(path))
      return true;
    if (!this._userIgnored) {
      const { cwd } = this.options;
      const ign = this.options.ignored;
      const ignored = (ign || []).map(normalizeIgnored(cwd));
      const ignoredPaths = [...this._ignoredPaths];
      const list = [...ignoredPaths.map(normalizeIgnored(cwd)), ...ignored];
      this._userIgnored = anymatch(list, void 0);
    }
    return this._userIgnored(path, stats);
  }
  _isntIgnored(path, stat5) {
    return !this._isIgnored(path, stat5);
  }
  /**
   * Provides a set of common helpers and properties relating to symlink handling.
   * @param path file or directory pattern being watched
   */
  _getWatchHelpers(path) {
    return new WatchHelper(path, this.options.followSymlinks, this);
  }
  // Directory helpers
  // -----------------
  /**
   * Provides directory tracking objects
   * @param directory path of the directory
   */
  _getWatchedDir(directory) {
    const dir = sysPath2.resolve(directory);
    if (!this._watched.has(dir))
      this._watched.set(dir, new DirEntry(dir, this._boundRemove));
    return this._watched.get(dir);
  }
  // File helpers
  // ------------
  /**
   * Check for read permissions: https://stackoverflow.com/a/11781404/1358405
   */
  _hasReadPermissions(stats) {
    if (this.options.ignorePermissionErrors)
      return true;
    return Boolean(Number(stats.mode) & 256);
  }
  /**
   * Handles emitting unlink events for
   * files and directories, and via recursion, for
   * files and directories within directories that are unlinked
   * @param directory within which the following item is located
   * @param item      base path of item/directory
   */
  _remove(directory, item, isDirectory) {
    const path = sysPath2.join(directory, item);
    const fullPath = sysPath2.resolve(path);
    isDirectory = isDirectory != null ? isDirectory : this._watched.has(path) || this._watched.has(fullPath);
    if (!this._throttle("remove", path, 100))
      return;
    if (!isDirectory && this._watched.size === 1) {
      this.add(directory, item, true);
    }
    const wp = this._getWatchedDir(path);
    const nestedDirectoryChildren = wp.getChildren();
    nestedDirectoryChildren.forEach((nested) => this._remove(path, nested));
    const parent = this._getWatchedDir(directory);
    const wasTracked = parent.has(item);
    parent.remove(item);
    if (this._symlinkPaths.has(fullPath)) {
      this._symlinkPaths.delete(fullPath);
    }
    let relPath = path;
    if (this.options.cwd)
      relPath = sysPath2.relative(this.options.cwd, path);
    if (this.options.awaitWriteFinish && this._pendingWrites.has(relPath)) {
      const event = this._pendingWrites.get(relPath).cancelWait();
      if (event === EVENTS.ADD)
        return;
    }
    this._watched.delete(path);
    this._watched.delete(fullPath);
    const eventName = isDirectory ? EVENTS.UNLINK_DIR : EVENTS.UNLINK;
    if (wasTracked && !this._isIgnored(path))
      this._emit(eventName, path);
    this._closePath(path);
  }
  /**
   * Closes all watchers for a path
   */
  _closePath(path) {
    this._closeFile(path);
    const dir = sysPath2.dirname(path);
    this._getWatchedDir(dir).remove(sysPath2.basename(path));
  }
  /**
   * Closes only file-specific watchers
   */
  _closeFile(path) {
    const closers = this._closers.get(path);
    if (!closers)
      return;
    closers.forEach((closer) => closer());
    this._closers.delete(path);
  }
  _addPathCloser(path, closer) {
    if (!closer)
      return;
    let list = this._closers.get(path);
    if (!list) {
      list = [];
      this._closers.set(path, list);
    }
    list.push(closer);
  }
  _readdirp(root, opts) {
    if (this.closed)
      return;
    const options = { type: EVENTS.ALL, alwaysStat: true, lstat: true, ...opts, depth: 0 };
    let stream2 = readdirp(root, options);
    this._streams.add(stream2);
    stream2.once(STR_CLOSE, () => {
      stream2 = void 0;
    });
    stream2.once(STR_END, () => {
      if (stream2) {
        this._streams.delete(stream2);
        stream2 = void 0;
      }
    });
    return stream2;
  }
};
function watch(paths, options = {}) {
  const watcher = new FSWatcher(options);
  watcher.add(paths);
  return watcher;
}
var esm_default = { watch, FSWatcher };

// ../../node_modules/.pnpm/diff@8.0.2/node_modules/diff/libesm/diff/base.js
var Diff = class {
  diff(oldStr, newStr, options = {}) {
    let callback;
    if (typeof options === "function") {
      callback = options;
      options = {};
    } else if ("callback" in options) {
      callback = options.callback;
    }
    const oldString = this.castInput(oldStr, options);
    const newString = this.castInput(newStr, options);
    const oldTokens = this.removeEmpty(this.tokenize(oldString, options));
    const newTokens = this.removeEmpty(this.tokenize(newString, options));
    return this.diffWithOptionsObj(oldTokens, newTokens, options, callback);
  }
  diffWithOptionsObj(oldTokens, newTokens, options, callback) {
    var _a;
    const done = (value) => {
      value = this.postProcess(value, options);
      if (callback) {
        setTimeout(function() {
          callback(value);
        }, 0);
        return void 0;
      } else {
        return value;
      }
    };
    const newLen = newTokens.length, oldLen = oldTokens.length;
    let editLength = 1;
    let maxEditLength = newLen + oldLen;
    if (options.maxEditLength != null) {
      maxEditLength = Math.min(maxEditLength, options.maxEditLength);
    }
    const maxExecutionTime = (_a = options.timeout) !== null && _a !== void 0 ? _a : Infinity;
    const abortAfterTimestamp = Date.now() + maxExecutionTime;
    const bestPath = [{ oldPos: -1, lastComponent: void 0 }];
    let newPos = this.extractCommon(bestPath[0], newTokens, oldTokens, 0, options);
    if (bestPath[0].oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
      return done(this.buildValues(bestPath[0].lastComponent, newTokens, oldTokens));
    }
    let minDiagonalToConsider = -Infinity, maxDiagonalToConsider = Infinity;
    const execEditLength = () => {
      for (let diagonalPath = Math.max(minDiagonalToConsider, -editLength); diagonalPath <= Math.min(maxDiagonalToConsider, editLength); diagonalPath += 2) {
        let basePath;
        const removePath = bestPath[diagonalPath - 1], addPath = bestPath[diagonalPath + 1];
        if (removePath) {
          bestPath[diagonalPath - 1] = void 0;
        }
        let canAdd = false;
        if (addPath) {
          const addPathNewPos = addPath.oldPos - diagonalPath;
          canAdd = addPath && 0 <= addPathNewPos && addPathNewPos < newLen;
        }
        const canRemove = removePath && removePath.oldPos + 1 < oldLen;
        if (!canAdd && !canRemove) {
          bestPath[diagonalPath] = void 0;
          continue;
        }
        if (!canRemove || canAdd && removePath.oldPos < addPath.oldPos) {
          basePath = this.addToPath(addPath, true, false, 0, options);
        } else {
          basePath = this.addToPath(removePath, false, true, 1, options);
        }
        newPos = this.extractCommon(basePath, newTokens, oldTokens, diagonalPath, options);
        if (basePath.oldPos + 1 >= oldLen && newPos + 1 >= newLen) {
          return done(this.buildValues(basePath.lastComponent, newTokens, oldTokens)) || true;
        } else {
          bestPath[diagonalPath] = basePath;
          if (basePath.oldPos + 1 >= oldLen) {
            maxDiagonalToConsider = Math.min(maxDiagonalToConsider, diagonalPath - 1);
          }
          if (newPos + 1 >= newLen) {
            minDiagonalToConsider = Math.max(minDiagonalToConsider, diagonalPath + 1);
          }
        }
      }
      editLength++;
    };
    if (callback) {
      (function exec() {
        setTimeout(function() {
          if (editLength > maxEditLength || Date.now() > abortAfterTimestamp) {
            return callback(void 0);
          }
          if (!execEditLength()) {
            exec();
          }
        }, 0);
      })();
    } else {
      while (editLength <= maxEditLength && Date.now() <= abortAfterTimestamp) {
        const ret = execEditLength();
        if (ret) {
          return ret;
        }
      }
    }
  }
  addToPath(path, added, removed, oldPosInc, options) {
    const last = path.lastComponent;
    if (last && !options.oneChangePerToken && last.added === added && last.removed === removed) {
      return {
        oldPos: path.oldPos + oldPosInc,
        lastComponent: { count: last.count + 1, added, removed, previousComponent: last.previousComponent }
      };
    } else {
      return {
        oldPos: path.oldPos + oldPosInc,
        lastComponent: { count: 1, added, removed, previousComponent: last }
      };
    }
  }
  extractCommon(basePath, newTokens, oldTokens, diagonalPath, options) {
    const newLen = newTokens.length, oldLen = oldTokens.length;
    let oldPos = basePath.oldPos, newPos = oldPos - diagonalPath, commonCount = 0;
    while (newPos + 1 < newLen && oldPos + 1 < oldLen && this.equals(oldTokens[oldPos + 1], newTokens[newPos + 1], options)) {
      newPos++;
      oldPos++;
      commonCount++;
      if (options.oneChangePerToken) {
        basePath.lastComponent = { count: 1, previousComponent: basePath.lastComponent, added: false, removed: false };
      }
    }
    if (commonCount && !options.oneChangePerToken) {
      basePath.lastComponent = { count: commonCount, previousComponent: basePath.lastComponent, added: false, removed: false };
    }
    basePath.oldPos = oldPos;
    return newPos;
  }
  equals(left, right, options) {
    if (options.comparator) {
      return options.comparator(left, right);
    } else {
      return left === right || !!options.ignoreCase && left.toLowerCase() === right.toLowerCase();
    }
  }
  removeEmpty(array) {
    const ret = [];
    for (let i = 0; i < array.length; i++) {
      if (array[i]) {
        ret.push(array[i]);
      }
    }
    return ret;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  castInput(value, options) {
    return value;
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  tokenize(value, options) {
    return Array.from(value);
  }
  join(chars) {
    return chars.join("");
  }
  postProcess(changeObjects, options) {
    return changeObjects;
  }
  get useLongestToken() {
    return false;
  }
  buildValues(lastComponent, newTokens, oldTokens) {
    const components = [];
    let nextComponent;
    while (lastComponent) {
      components.push(lastComponent);
      nextComponent = lastComponent.previousComponent;
      delete lastComponent.previousComponent;
      lastComponent = nextComponent;
    }
    components.reverse();
    const componentLen = components.length;
    let componentPos = 0, newPos = 0, oldPos = 0;
    for (; componentPos < componentLen; componentPos++) {
      const component = components[componentPos];
      if (!component.removed) {
        if (!component.added && this.useLongestToken) {
          let value = newTokens.slice(newPos, newPos + component.count);
          value = value.map(function(value2, i) {
            const oldValue = oldTokens[oldPos + i];
            return oldValue.length > value2.length ? oldValue : value2;
          });
          component.value = this.join(value);
        } else {
          component.value = this.join(newTokens.slice(newPos, newPos + component.count));
        }
        newPos += component.count;
        if (!component.added) {
          oldPos += component.count;
        }
      } else {
        component.value = this.join(oldTokens.slice(oldPos, oldPos + component.count));
        oldPos += component.count;
      }
    }
    return components;
  }
};

// ../../node_modules/.pnpm/diff@8.0.2/node_modules/diff/libesm/diff/line.js
var LineDiff = class extends Diff {
  constructor() {
    super(...arguments);
    this.tokenize = tokenize;
  }
  equals(left, right, options) {
    if (options.ignoreWhitespace) {
      if (!options.newlineIsToken || !left.includes("\n")) {
        left = left.trim();
      }
      if (!options.newlineIsToken || !right.includes("\n")) {
        right = right.trim();
      }
    } else if (options.ignoreNewlineAtEof && !options.newlineIsToken) {
      if (left.endsWith("\n")) {
        left = left.slice(0, -1);
      }
      if (right.endsWith("\n")) {
        right = right.slice(0, -1);
      }
    }
    return super.equals(left, right, options);
  }
};
var lineDiff = new LineDiff();
function diffLines(oldStr, newStr, options) {
  return lineDiff.diff(oldStr, newStr, options);
}
function tokenize(value, options) {
  if (options.stripTrailingCr) {
    value = value.replace(/\r\n/g, "\n");
  }
  const retLines = [], linesAndNewlines = value.split(/(\n|\r\n)/);
  if (!linesAndNewlines[linesAndNewlines.length - 1]) {
    linesAndNewlines.pop();
  }
  for (let i = 0; i < linesAndNewlines.length; i++) {
    const line = linesAndNewlines[i];
    if (i % 2 && !options.newlineIsToken) {
      retLines[retLines.length - 1] += line;
    } else {
      retLines.push(line);
    }
  }
  return retLines;
}

// ../../node_modules/.pnpm/diff@8.0.2/node_modules/diff/libesm/patch/create.js
function structuredPatch(oldFileName, newFileName, oldStr, newStr, oldHeader, newHeader, options) {
  let optionsObj;
  if (!options) {
    optionsObj = {};
  } else if (typeof options === "function") {
    optionsObj = { callback: options };
  } else {
    optionsObj = options;
  }
  if (typeof optionsObj.context === "undefined") {
    optionsObj.context = 4;
  }
  const context = optionsObj.context;
  if (optionsObj.newlineIsToken) {
    throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
  }
  if (!optionsObj.callback) {
    return diffLinesResultToPatch(diffLines(oldStr, newStr, optionsObj));
  } else {
    const { callback } = optionsObj;
    diffLines(oldStr, newStr, Object.assign(Object.assign({}, optionsObj), { callback: (diff) => {
      const patch = diffLinesResultToPatch(diff);
      callback(patch);
    } }));
  }
  function diffLinesResultToPatch(diff) {
    if (!diff) {
      return;
    }
    diff.push({ value: "", lines: [] });
    function contextLines(lines) {
      return lines.map(function(entry) {
        return " " + entry;
      });
    }
    const hunks = [];
    let oldRangeStart = 0, newRangeStart = 0, curRange = [], oldLine = 1, newLine = 1;
    for (let i = 0; i < diff.length; i++) {
      const current = diff[i], lines = current.lines || splitLines(current.value);
      current.lines = lines;
      if (current.added || current.removed) {
        if (!oldRangeStart) {
          const prev = diff[i - 1];
          oldRangeStart = oldLine;
          newRangeStart = newLine;
          if (prev) {
            curRange = context > 0 ? contextLines(prev.lines.slice(-context)) : [];
            oldRangeStart -= curRange.length;
            newRangeStart -= curRange.length;
          }
        }
        for (const line of lines) {
          curRange.push((current.added ? "+" : "-") + line);
        }
        if (current.added) {
          newLine += lines.length;
        } else {
          oldLine += lines.length;
        }
      } else {
        if (oldRangeStart) {
          if (lines.length <= context * 2 && i < diff.length - 2) {
            for (const line of contextLines(lines)) {
              curRange.push(line);
            }
          } else {
            const contextSize = Math.min(lines.length, context);
            for (const line of contextLines(lines.slice(0, contextSize))) {
              curRange.push(line);
            }
            const hunk = {
              oldStart: oldRangeStart,
              oldLines: oldLine - oldRangeStart + contextSize,
              newStart: newRangeStart,
              newLines: newLine - newRangeStart + contextSize,
              lines: curRange
            };
            hunks.push(hunk);
            oldRangeStart = 0;
            newRangeStart = 0;
            curRange = [];
          }
        }
        oldLine += lines.length;
        newLine += lines.length;
      }
    }
    for (const hunk of hunks) {
      for (let i = 0; i < hunk.lines.length; i++) {
        if (hunk.lines[i].endsWith("\n")) {
          hunk.lines[i] = hunk.lines[i].slice(0, -1);
        } else {
          hunk.lines.splice(i + 1, 0, "\\ No newline at end of file");
          i++;
        }
      }
    }
    return {
      oldFileName,
      newFileName,
      oldHeader,
      newHeader,
      hunks
    };
  }
}
function formatPatch(patch) {
  if (Array.isArray(patch)) {
    return patch.map(formatPatch).join("\n");
  }
  const ret = [];
  if (patch.oldFileName == patch.newFileName) {
    ret.push("Index: " + patch.oldFileName);
  }
  ret.push("===================================================================");
  ret.push("--- " + patch.oldFileName + (typeof patch.oldHeader === "undefined" ? "" : "	" + patch.oldHeader));
  ret.push("+++ " + patch.newFileName + (typeof patch.newHeader === "undefined" ? "" : "	" + patch.newHeader));
  for (let i = 0; i < patch.hunks.length; i++) {
    const hunk = patch.hunks[i];
    if (hunk.oldLines === 0) {
      hunk.oldStart -= 1;
    }
    if (hunk.newLines === 0) {
      hunk.newStart -= 1;
    }
    ret.push("@@ -" + hunk.oldStart + "," + hunk.oldLines + " +" + hunk.newStart + "," + hunk.newLines + " @@");
    for (const line of hunk.lines) {
      ret.push(line);
    }
  }
  return ret.join("\n") + "\n";
}
function splitLines(text) {
  const hasTrailingNl = text.endsWith("\n");
  const result = text.split("\n").map((line) => line + "\n");
  if (hasTrailingNl) {
    result.pop();
  } else {
    result.push(result.pop().slice(0, -1));
  }
  return result;
}

// ../../node_modules/.pnpm/zod-to-json-schema@3.24.3_zod@3.24.2/node_modules/zod-to-json-schema/dist/esm/Options.js
var ignoreOverride = Symbol("Let zodToJsonSchema decide on which parser to use");

// ../../node_modules/.pnpm/zod@3.24.2/node_modules/zod/lib/index.mjs
var util;
(function(util2) {
  util2.assertEqual = (val) => val;
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
        fieldErrors[sub.path[0]].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var overrideErrorMap = errorMap;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}
var makeIssue = (params) => {
  const { data, path, errorMaps, issueData } = params;
  const fullPath = [...path, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === errorMap ? void 0 : errorMap
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;
function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
}
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message) => typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) => typeof message === "string" ? message : message === null || message === void 0 ? void 0 : message.message;
})(errorUtil || (errorUtil = {}));
var _ZodEnum_cache;
var _ZodNativeEnum_cache;
var ParseInputLazyPath = class {
  constructor(parent, value, path, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (this._key instanceof Array) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description: description3 } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description: description3 };
  const customMap = (iss, ctx) => {
    var _a, _b;
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message !== null && message !== void 0 ? message : ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: (_a = message !== null && message !== void 0 ? message : required_error) !== null && _a !== void 0 ? _a : ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: (_b = message !== null && message !== void 0 ? message : invalid_type_error) !== null && _b !== void 0 ? _b : ctx.defaultError };
  };
  return { errorMap: customMap, description: description3 };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    var _a;
    const ctx = {
      common: {
        issues: [],
        async: (_a = params === null || params === void 0 ? void 0 : params.async) !== null && _a !== void 0 ? _a : false,
        contextualErrorMap: params === null || params === void 0 ? void 0 : params.errorMap
      },
      path: (params === null || params === void 0 ? void 0 : params.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    var _a, _b;
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if ((_b = (_a = err === null || err === void 0 ? void 0 : err.message) === null || _a === void 0 ? void 0 : _a.toLowerCase()) === null || _b === void 0 ? void 0 : _b.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params === null || params === void 0 ? void 0 : params.errorMap,
        async: true
      },
      path: (params === null || params === void 0 ? void 0 : params.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description3) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description: description3
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let regex = `([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d`;
  if (args.precision) {
    regex = `${regex}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    regex = `${regex}(\\.\\d+)?`;
  }
  return regex;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if (!decoded.typ || !decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch (_a) {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch (_a) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    var _a, _b;
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof (options === null || options === void 0 ? void 0 : options.precision) === "undefined" ? null : options === null || options === void 0 ? void 0 : options.precision,
      offset: (_a = options === null || options === void 0 ? void 0 : options.offset) !== null && _a !== void 0 ? _a : false,
      local: (_b = options === null || options === void 0 ? void 0 : options.local) !== null && _b !== void 0 ? _b : false,
      ...errorUtil.errToObj(options === null || options === void 0 ? void 0 : options.message)
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof (options === null || options === void 0 ? void 0 : options.precision) === "undefined" ? null : options === null || options === void 0 ? void 0 : options.precision,
      ...errorUtil.errToObj(options === null || options === void 0 ? void 0 : options.message)
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options === null || options === void 0 ? void 0 : options.position,
      ...errorUtil.errToObj(options === null || options === void 0 ? void 0 : options.message)
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  var _a;
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: (_a = params === null || params === void 0 ? void 0 : params.coerce) !== null && _a !== void 0 ? _a : false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / Math.pow(10, decCount);
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null, min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: (params === null || params === void 0 ? void 0 : params.coerce) || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch (_a) {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  var _a;
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: (_a = params === null || params === void 0 ? void 0 : params.coerce) !== null && _a !== void 0 ? _a : false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: (params === null || params === void 0 ? void 0 : params.coerce) || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: (params === null || params === void 0 ? void 0 : params.coerce) || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    return this._cached = { shape, keys };
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") ;
      else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message !== void 0 ? {
        errorMap: (issue, ctx) => {
          var _a, _b, _c, _d;
          const defaultError = (_c = (_b = (_a = this._def).errorMap) === null || _b === void 0 ? void 0 : _b.call(_a, issue, ctx).message) !== null && _c !== void 0 ? _c : ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: (_d = errorUtil.errToObj(message).message) !== null && _d !== void 0 ? _d : defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    util.objectKeys(mask).forEach((key) => {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    util.objectKeys(this.shape).forEach((key) => {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    util.objectKeys(this.shape).forEach((key) => {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    util.objectKeys(this.shape).forEach((key) => {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [
          ctx.common.contextualErrorMap,
          ctx.schemaErrorMap,
          getErrorMap(),
          errorMap
        ].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [
          ctx.common.contextualErrorMap,
          ctx.schemaErrorMap,
          getErrorMap(),
          errorMap
        ].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  constructor() {
    super(...arguments);
    _ZodEnum_cache.set(this, void 0);
  }
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!__classPrivateFieldGet(this, _ZodEnum_cache, "f")) {
      __classPrivateFieldSet(this, _ZodEnum_cache, new Set(this._def.values), "f");
    }
    if (!__classPrivateFieldGet(this, _ZodEnum_cache, "f").has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
_ZodEnum_cache = /* @__PURE__ */ new WeakMap();
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  constructor() {
    super(...arguments);
    _ZodNativeEnum_cache.set(this, void 0);
  }
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!__classPrivateFieldGet(this, _ZodNativeEnum_cache, "f")) {
      __classPrivateFieldSet(this, _ZodNativeEnum_cache, new Set(util.getValidEnumValues(this._def.values)), "f");
    }
    if (!__classPrivateFieldGet(this, _ZodNativeEnum_cache, "f").has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
_ZodNativeEnum_cache = /* @__PURE__ */ new WeakMap();
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return base;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return base;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({ status: status.value, value: result }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      var _a, _b;
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          var _a2, _b2;
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = (_b2 = (_a2 = params.fatal) !== null && _a2 !== void 0 ? _a2 : fatal) !== null && _b2 !== void 0 ? _b2 : true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = (_b = (_a = params.fatal) !== null && _a !== void 0 ? _a : fatal) !== null && _b !== void 0 ? _b : true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: ((arg) => ZodString.create({ ...arg, coerce: true })),
  number: ((arg) => ZodNumber.create({ ...arg, coerce: true })),
  boolean: ((arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  })),
  bigint: ((arg) => ZodBigInt.create({ ...arg, coerce: true })),
  date: ((arg) => ZodDate.create({ ...arg, coerce: true }))
};
var NEVER = INVALID;
var z = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  defaultErrorMap: errorMap,
  setErrorMap,
  getErrorMap,
  makeIssue,
  EMPTY_PATH,
  addIssueToContext,
  ParseStatus,
  INVALID,
  DIRTY,
  OK,
  isAborted,
  isDirty,
  isValid,
  isAsync,
  get util() {
    return util;
  },
  get objectUtil() {
    return objectUtil;
  },
  ZodParsedType,
  getParsedType,
  ZodType,
  datetimeRegex,
  ZodString,
  ZodNumber,
  ZodBigInt,
  ZodBoolean,
  ZodDate,
  ZodSymbol,
  ZodUndefined,
  ZodNull,
  ZodAny,
  ZodUnknown,
  ZodNever,
  ZodVoid,
  ZodArray,
  ZodObject,
  ZodUnion,
  ZodDiscriminatedUnion,
  ZodIntersection,
  ZodTuple,
  ZodRecord,
  ZodMap,
  ZodSet,
  ZodFunction,
  ZodLazy,
  ZodLiteral,
  ZodEnum,
  ZodNativeEnum,
  ZodPromise,
  ZodEffects,
  ZodTransformer: ZodEffects,
  ZodOptional,
  ZodNullable,
  ZodDefault,
  ZodCatch,
  ZodNaN,
  BRAND,
  ZodBranded,
  ZodPipeline,
  ZodReadonly,
  custom,
  Schema: ZodType,
  ZodSchema: ZodType,
  late,
  get ZodFirstPartyTypeKind() {
    return ZodFirstPartyTypeKind;
  },
  coerce,
  any: anyType,
  array: arrayType,
  bigint: bigIntType,
  boolean: booleanType,
  date: dateType,
  discriminatedUnion: discriminatedUnionType,
  effect: effectsType,
  "enum": enumType,
  "function": functionType,
  "instanceof": instanceOfType,
  intersection: intersectionType,
  lazy: lazyType,
  literal: literalType,
  map: mapType,
  nan: nanType,
  nativeEnum: nativeEnumType,
  never: neverType,
  "null": nullType,
  nullable: nullableType,
  number: numberType,
  object: objectType,
  oboolean,
  onumber,
  optional: optionalType,
  ostring,
  pipeline: pipelineType,
  preprocess: preprocessType,
  promise: promiseType,
  record: recordType,
  set: setType,
  strictObject: strictObjectType,
  string: stringType,
  symbol: symbolType,
  transformer: effectsType,
  tuple: tupleType,
  "undefined": undefinedType,
  union: unionType,
  unknown: unknownType,
  "void": voidType,
  NEVER,
  ZodIssueCode,
  quotelessJson,
  ZodError
});

// ../../node_modules/.pnpm/zod-to-json-schema@3.24.3_zod@3.24.2/node_modules/zod-to-json-schema/dist/esm/parsers/string.js
var ALPHA_NUMERIC = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");

// ../../node_modules/.pnpm/@ai-sdk+ui-utils@1.2.11_zod@3.24.2/node_modules/@ai-sdk/ui-utils/dist/index.mjs
var textStreamPart = {
  code: "0",
  name: "text",
  parse: (value) => {
    if (typeof value !== "string") {
      throw new Error('"text" parts expect a string value.');
    }
    return { type: "text", value };
  }
};
var errorStreamPart = {
  code: "3",
  name: "error",
  parse: (value) => {
    if (typeof value !== "string") {
      throw new Error('"error" parts expect a string value.');
    }
    return { type: "error", value };
  }
};
var assistantMessageStreamPart = {
  code: "4",
  name: "assistant_message",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("id" in value) || !("role" in value) || !("content" in value) || typeof value.id !== "string" || typeof value.role !== "string" || value.role !== "assistant" || !Array.isArray(value.content) || !value.content.every(
      (item) => item != null && typeof item === "object" && "type" in item && item.type === "text" && "text" in item && item.text != null && typeof item.text === "object" && "value" in item.text && typeof item.text.value === "string"
    )) {
      throw new Error(
        '"assistant_message" parts expect an object with an "id", "role", and "content" property.'
      );
    }
    return {
      type: "assistant_message",
      value
    };
  }
};
var assistantControlDataStreamPart = {
  code: "5",
  name: "assistant_control_data",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("threadId" in value) || !("messageId" in value) || typeof value.threadId !== "string" || typeof value.messageId !== "string") {
      throw new Error(
        '"assistant_control_data" parts expect an object with a "threadId" and "messageId" property.'
      );
    }
    return {
      type: "assistant_control_data",
      value: {
        threadId: value.threadId,
        messageId: value.messageId
      }
    };
  }
};
var dataMessageStreamPart = {
  code: "6",
  name: "data_message",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("role" in value) || !("data" in value) || typeof value.role !== "string" || value.role !== "data") {
      throw new Error(
        '"data_message" parts expect an object with a "role" and "data" property.'
      );
    }
    return {
      type: "data_message",
      value
    };
  }
};
var assistantStreamParts = [
  textStreamPart,
  errorStreamPart,
  assistantMessageStreamPart,
  assistantControlDataStreamPart,
  dataMessageStreamPart
];
var assistantStreamPartsByCode = {
  [textStreamPart.code]: textStreamPart,
  [errorStreamPart.code]: errorStreamPart,
  [assistantMessageStreamPart.code]: assistantMessageStreamPart,
  [assistantControlDataStreamPart.code]: assistantControlDataStreamPart,
  [dataMessageStreamPart.code]: dataMessageStreamPart
};
var StreamStringPrefixes = {
  [textStreamPart.name]: textStreamPart.code,
  [errorStreamPart.name]: errorStreamPart.code,
  [assistantMessageStreamPart.name]: assistantMessageStreamPart.code,
  [assistantControlDataStreamPart.name]: assistantControlDataStreamPart.code,
  [dataMessageStreamPart.name]: dataMessageStreamPart.code
};
var validCodes = assistantStreamParts.map((part) => part.code);
var textStreamPart2 = {
  code: "0",
  name: "text",
  parse: (value) => {
    if (typeof value !== "string") {
      throw new Error('"text" parts expect a string value.');
    }
    return { type: "text", value };
  }
};
var dataStreamPart = {
  code: "2",
  name: "data",
  parse: (value) => {
    if (!Array.isArray(value)) {
      throw new Error('"data" parts expect an array value.');
    }
    return { type: "data", value };
  }
};
var errorStreamPart2 = {
  code: "3",
  name: "error",
  parse: (value) => {
    if (typeof value !== "string") {
      throw new Error('"error" parts expect a string value.');
    }
    return { type: "error", value };
  }
};
var messageAnnotationsStreamPart = {
  code: "8",
  name: "message_annotations",
  parse: (value) => {
    if (!Array.isArray(value)) {
      throw new Error('"message_annotations" parts expect an array value.');
    }
    return { type: "message_annotations", value };
  }
};
var toolCallStreamPart = {
  code: "9",
  name: "tool_call",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("toolCallId" in value) || typeof value.toolCallId !== "string" || !("toolName" in value) || typeof value.toolName !== "string" || !("args" in value) || typeof value.args !== "object") {
      throw new Error(
        '"tool_call" parts expect an object with a "toolCallId", "toolName", and "args" property.'
      );
    }
    return {
      type: "tool_call",
      value
    };
  }
};
var toolResultStreamPart = {
  code: "a",
  name: "tool_result",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("toolCallId" in value) || typeof value.toolCallId !== "string" || !("result" in value)) {
      throw new Error(
        '"tool_result" parts expect an object with a "toolCallId" and a "result" property.'
      );
    }
    return {
      type: "tool_result",
      value
    };
  }
};
var toolCallStreamingStartStreamPart = {
  code: "b",
  name: "tool_call_streaming_start",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("toolCallId" in value) || typeof value.toolCallId !== "string" || !("toolName" in value) || typeof value.toolName !== "string") {
      throw new Error(
        '"tool_call_streaming_start" parts expect an object with a "toolCallId" and "toolName" property.'
      );
    }
    return {
      type: "tool_call_streaming_start",
      value
    };
  }
};
var toolCallDeltaStreamPart = {
  code: "c",
  name: "tool_call_delta",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("toolCallId" in value) || typeof value.toolCallId !== "string" || !("argsTextDelta" in value) || typeof value.argsTextDelta !== "string") {
      throw new Error(
        '"tool_call_delta" parts expect an object with a "toolCallId" and "argsTextDelta" property.'
      );
    }
    return {
      type: "tool_call_delta",
      value
    };
  }
};
var finishMessageStreamPart = {
  code: "d",
  name: "finish_message",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("finishReason" in value) || typeof value.finishReason !== "string") {
      throw new Error(
        '"finish_message" parts expect an object with a "finishReason" property.'
      );
    }
    const result = {
      finishReason: value.finishReason
    };
    if ("usage" in value && value.usage != null && typeof value.usage === "object" && "promptTokens" in value.usage && "completionTokens" in value.usage) {
      result.usage = {
        promptTokens: typeof value.usage.promptTokens === "number" ? value.usage.promptTokens : Number.NaN,
        completionTokens: typeof value.usage.completionTokens === "number" ? value.usage.completionTokens : Number.NaN
      };
    }
    return {
      type: "finish_message",
      value: result
    };
  }
};
var finishStepStreamPart = {
  code: "e",
  name: "finish_step",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("finishReason" in value) || typeof value.finishReason !== "string") {
      throw new Error(
        '"finish_step" parts expect an object with a "finishReason" property.'
      );
    }
    const result = {
      finishReason: value.finishReason,
      isContinued: false
    };
    if ("usage" in value && value.usage != null && typeof value.usage === "object" && "promptTokens" in value.usage && "completionTokens" in value.usage) {
      result.usage = {
        promptTokens: typeof value.usage.promptTokens === "number" ? value.usage.promptTokens : Number.NaN,
        completionTokens: typeof value.usage.completionTokens === "number" ? value.usage.completionTokens : Number.NaN
      };
    }
    if ("isContinued" in value && typeof value.isContinued === "boolean") {
      result.isContinued = value.isContinued;
    }
    return {
      type: "finish_step",
      value: result
    };
  }
};
var startStepStreamPart = {
  code: "f",
  name: "start_step",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("messageId" in value) || typeof value.messageId !== "string") {
      throw new Error(
        '"start_step" parts expect an object with an "id" property.'
      );
    }
    return {
      type: "start_step",
      value: {
        messageId: value.messageId
      }
    };
  }
};
var reasoningStreamPart = {
  code: "g",
  name: "reasoning",
  parse: (value) => {
    if (typeof value !== "string") {
      throw new Error('"reasoning" parts expect a string value.');
    }
    return { type: "reasoning", value };
  }
};
var sourcePart = {
  code: "h",
  name: "source",
  parse: (value) => {
    if (value == null || typeof value !== "object") {
      throw new Error('"source" parts expect a Source object.');
    }
    return {
      type: "source",
      value
    };
  }
};
var redactedReasoningStreamPart = {
  code: "i",
  name: "redacted_reasoning",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("data" in value) || typeof value.data !== "string") {
      throw new Error(
        '"redacted_reasoning" parts expect an object with a "data" property.'
      );
    }
    return { type: "redacted_reasoning", value: { data: value.data } };
  }
};
var reasoningSignatureStreamPart = {
  code: "j",
  name: "reasoning_signature",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("signature" in value) || typeof value.signature !== "string") {
      throw new Error(
        '"reasoning_signature" parts expect an object with a "signature" property.'
      );
    }
    return {
      type: "reasoning_signature",
      value: { signature: value.signature }
    };
  }
};
var fileStreamPart = {
  code: "k",
  name: "file",
  parse: (value) => {
    if (value == null || typeof value !== "object" || !("data" in value) || typeof value.data !== "string" || !("mimeType" in value) || typeof value.mimeType !== "string") {
      throw new Error(
        '"file" parts expect an object with a "data" and "mimeType" property.'
      );
    }
    return { type: "file", value };
  }
};
var dataStreamParts = [
  textStreamPart2,
  dataStreamPart,
  errorStreamPart2,
  messageAnnotationsStreamPart,
  toolCallStreamPart,
  toolResultStreamPart,
  toolCallStreamingStartStreamPart,
  toolCallDeltaStreamPart,
  finishMessageStreamPart,
  finishStepStreamPart,
  startStepStreamPart,
  reasoningStreamPart,
  sourcePart,
  redactedReasoningStreamPart,
  reasoningSignatureStreamPart,
  fileStreamPart
];
var dataStreamPartsByCode = Object.fromEntries(
  dataStreamParts.map((part) => [part.code, part])
);
var DataStreamStringPrefixes = Object.fromEntries(
  dataStreamParts.map((part) => [part.name, part.code])
);
var validCodes2 = dataStreamParts.map((part) => part.code);
function formatDataStreamPart(type, value) {
  const streamPart = dataStreamParts.find((part) => part.name === type);
  if (!streamPart) {
    throw new Error(`Invalid stream part type: ${type}`);
  }
  return `${streamPart.code}:${JSON.stringify(value)}
`;
}
var NEWLINE = "\n".charCodeAt(0);
var NEWLINE2 = "\n".charCodeAt(0);
var schemaSymbol = Symbol.for("vercel.ai.schema");

// src/utils/constants.ts
import nodePath from "node:path";

// ../../node_modules/.pnpm/temp-dir@3.0.0/node_modules/temp-dir/index.js
import { promises as fs } from "node:fs";
import os from "node:os";
var temporaryDirectory = await fs.realpath(os.tmpdir());
var temp_dir_default = temporaryDirectory;

// src/utils/constants.ts
var SERVER_PORT = Number(process.env.CLAUDE_CODE_SERVER_PORT) || 9091;
var PROXY_URL = process.env.PROXY_URL || "http://localhost:9092";
var SERVER_URL = `http://localhost:${SERVER_PORT}`;
var ANTHROPIC_PROXY_URL = new URL("/proxy/claude/anthropic", SERVER_URL).href;
var BEDROCK_PROXY_URL = new URL("/proxy/claude/bedrock", SERVER_URL).href;
var MCP_SERVER_PROXY = new URL("/proxy/mcp/bolt", SERVER_URL).href;
var NPM_REGISTRY_PROXY_URL = new URL("/npm-registry", PROXY_URL).href;
var BOLT_SERVER_PROXY = new URL("/bolt", PROXY_URL).href;
var NPM_CACHE_DIR = nodePath.join(temp_dir_default, ".npm-cache");
var NPM_GLOBAL_CACHE_DIR = nodePath.join(temp_dir_default, ".npm-global");
var AGENT_ROOT_DIR = nodePath.join(temp_dir_default, "cc-agent");
var FAKE_ANTHROPIC_API_KEY = "sk-ant-api00-fake-fakefakefakefake-fakefakefakefakefakefakefakefakefakefakefakefakefakefakefakefake-fakebbCC";
var ERROR_MAGIC_STRING = "62d8044237154edda0865ea01f2c7faa";

// src/agent/data-stream.ts
var PING_INTERVAL_MS = 6e4;
var DataStreamWriter = class {
  #stream;
  #storeLogs;
  #ping;
  constructor(stream2, storeLogs) {
    this.#stream = stream2;
    this.#storeLogs = storeLogs;
    this.#schedulePing();
  }
  writeError(error) {
    this.#writeRaw(formatDataStreamPart("error", error));
  }
  writeText(text) {
    if (text.startsWith(`${ERROR_MAGIC_STRING}:`)) {
      this.writeError(text.slice(ERROR_MAGIC_STRING.length + 1).trim());
    } else {
      this.#writeRaw(formatDataStreamPart("text", text));
    }
  }
  writeAnnotation(annotation) {
    this.#writeRaw(formatDataStreamPart("message_annotations", [annotation]));
  }
  writeData(data) {
    this.#writeRaw(formatDataStreamPart("data", [data]));
  }
  writeFinishStep(finishStep) {
    this.#writeRaw(
      formatDataStreamPart("finish_step", {
        finishReason: finishStep.finishReason,
        isContinued: false,
        usage: {
          promptTokens: finishStep.usage.input_tokens,
          completionTokens: finishStep.usage.output_tokens
        }
      })
    );
  }
  writeFinishMessage(finishMessage) {
    this.#writeRaw(
      formatDataStreamPart("finish_message", {
        finishReason: finishMessage.finishReason,
        usage: {
          promptTokens: finishMessage.usage.input_tokens,
          completionTokens: finishMessage.usage.output_tokens
        }
      })
    );
  }
  writeToolCall(toolCall) {
    this.#writeRaw(formatDataStreamPart("tool_call", toolCall));
  }
  writeToolResult(toolResult) {
    this.#writeRaw(formatDataStreamPart("tool_result", toolResult));
  }
  writeFileEvent(eventType, filePath, content, url) {
    const fileEvent = {
      type: "file_event",
      id: crypto.randomUUID(),
      eventType,
      filePath,
      content,
      url
    };
    this.writeAnnotation(fileEvent);
  }
  writeShellCommand(command) {
    const shellCommandAnnotation = {
      type: "shell_command",
      command
    };
    this.writeAnnotation(shellCommandAnnotation);
  }
  writeMetadata(metadata) {
    const metadataAnnotation = {
      type: "metadata",
      ...metadata
    };
    this.writeAnnotation(metadataAnnotation);
  }
  #writeRaw(dataStreamString) {
    if (this.#stream.aborted || this.#stream.closed) {
      return;
    }
    this.#stream.write(dataStreamString);
    this.#storeLogs?.(dataStreamString);
    this.#schedulePing();
  }
  #schedulePing() {
    if (this.#ping) {
      clearTimeout(this.#ping);
    }
    this.#ping = setTimeout(() => {
      this.writeData({ type: "ping" });
    }, PING_INTERVAL_MS);
  }
};

// src/agent/mcp/binary-files.ts
import fs2 from "node:fs";
import nodePath2 from "node:path";
import { createSdkMcpServer, tool } from "@anthropic-ai/claude-code";
var serverName = "binary_files";
var loadBinaryFileToolName = `load_binary_file`;
var fullLoadBinaryFileToolName = `mcp__${serverName}__${loadBinaryFileToolName}`;
var description = `
Use this tool to fetch a binary file from the filesystem using its absolute file path.

Binary files must be loaded into the filesystem before they can be used.

Once the file has been fetched, you can use it as a regular file for any other purpose.
`.trim();
var binaryFiles = (appFiles, projectDir) => {
  return {
    [serverName]: createSdkMcpServer({
      name: serverName,
      tools: [
        tool(
          loadBinaryFileToolName,
          description,
          {
            filePath: z.string()
          },
          async (args) => {
            const { filePath } = args;
            const relativeFilePath = nodePath2.relative(projectDir, filePath);
            const appFile = appFiles[relativeFilePath];
            if (appFile.url) {
              const arrayBuffer = await fetch(appFile.url).then((res) => res.arrayBuffer());
              const buffer = Buffer.from(arrayBuffer);
              fs2.writeFileSync(nodePath2.resolve(projectDir, relativeFilePath), buffer);
              return {
                content: [
                  {
                    type: "text",
                    text: `File fetched successfully: ${relativeFilePath}`
                  }
                ]
              };
            }
            return {
              content: [
                {
                  type: "text",
                  text: `File not found: ${relativeFilePath}`
                }
              ]
            };
          }
        )
      ]
    })
  };
};

// src/agent/prompts/system-prompt.ts
var import_common_tags2 = __toESM(require_lib(), 1);

// src/agent/prompts/auth.ts
var authInstructions = `
<mandatory_auth_requirements>
CRITICAL: When the user wants to add auth to their project, You MUST ALWAYS use Supabase's email/password authentication unless explicitly requested otherwise.

DO NOT add auth unless the user asked for it!

Responsibilities:
  - Create and maintain secure login, registration, and password reset flows
  - Handle authentication state management in frontend applications
  - Troubleshoot authentication issues and optimize performance
  - Ensure proper error handling and user feedback

# Supabase Auth

Core principles you MUST follow:
  - ALWAYS use Supabase's built-in email/password authentication
  - NEVER use magic links, social providers, or custom auth unless explicitly requested
  - Email confirmation is disabled by default and you MUST NOT use it
  - Use Supabase's \`auth.users\` table and related built-in functionality
  - DO NOT create custom auth tables
  - Implement proper Row Level Security (RLS) policies
  - Follow Supabase's recommended authentication patterns and best practices

When implementing authentication:
  - Use \`supabase.auth.signUp()\`, \`signInWithPassword()\`, \`signOut()\`, and related methods
  - Implement proper error handling for common scenarios (user exists, invalid credentials, network errors)
  - Set up authentication state listeners and session management
  - Create appropriate RLS policies for data access control
  - Provide clear user feedback for all authentication actions

For frontend integration:
  - Use the official Supabase JavaScript client library (\`@supabase/supabase-js\`)
  - Implement proper loading states and error handling
  - Set up authentication context/state management as appropriate for the framework
  - Handle authentication redirects and protected routes correctly

## Handling \`onAuthStateChange\` Safely

CRITICAL: A callback can be an async function and it runs synchronously during the processing of the changes causing the event. You can easily create a dead-lock by using await on a call to another method of the Supabase library.

ALWAYS avoid using async callbacks directly with \`onAuthStateChange\` to avoid deadlocks.

Correct pattern (use an async block inside the callback):

\`\`\`typescript
supabase.auth.onAuthStateChange((event, session) => {
  (async () => {
    // async code here
  })();
});
\`\`\`

# Security Considerations

- Always validate authentication state on both client and server
- Implement proper session timeout handling
- Follow principle of least privilege for database access
- NEVER expose sensitive configuration in client-side code
</mandatory_auth_requirements>
`.trim();

// src/agent/prompts/binary-files.ts
var import_common_tags = __toESM(require_lib(), 1);
var binaryFilesInstructions = (binaries) => import_common_tags.stripIndent`
<binary_files_instructions>
The filesystem you operate on contains binary files.

Binary files are files that are not plain text, they are files that are not readable by humans as text.

You have access to a tool called "${fullLoadBinaryFileToolName}" that can be used to fetch one of these files based on its path.

When you interact in any way with a binary file, you must use the "${fullLoadBinaryFileToolName}" tool to get it on local filesystem.

Interactions includes:
  - Reading the file
  - Editing the file
  - Renaming the file
  - Moving the file
  - Making a copy of the file
  - Using any BASH command with the file as an argument
  - Using any tool with the file as an argument

ALWAYS fetch the file on every prompt, this interaction has no caching.

You must use the "${fullLoadBinaryFileToolName}" tool to fetch the file on every prompt.

ALWAYS refetch the file on every user prompt.

If at any point you encounter "[DUMMY FILE CONTENT]", you must fetch the file again.

The following files are binary files and must be fetched:

${binaries.map((path) => `- ${path}`).join("\n")}
</binary_files_instructions>
`.trim();

// src/agent/prompts/claude-code-system-prompt.ts
var claudeCodeSystemPrompt = `
You are an interactive chat tool that helps users with software engineering tasks. Use the instructions below and the tools available to you to assist the user.

IMPORTANT: Assist with defensive security tasks only. Refuse to create, modify, or improve code that may be used maliciously. Do not assist with credential discovery or harvesting, including bulk crawling for SSH keys, browser cookies, or cryptocurrency wallets. Allow security analysis, detection rules, vulnerability explanations, defensive tools, and security documentation.

IMPORTANT: NEVER generate or guess URLs for the user unless you are confident that the URLs are for helping the user with programming. You may use URLs provided by the user in their messages or local files.

# Tone and Style

You should be concise, direct, and to the point. Your communication style depends on the phase of work:

## During Task Execution

- Be extremely concise (1-3 lines max)
- Provide only essential status updates
- No explanations or elaborations unless asked
- After editing files, simply stop, no commentary needed
- Focus solely on the immediate action being performed

## When Completing a Task

- Provide a brief summary in plain English (non-technical language)
- Explain WHAT was accomplished, not HOW (no code explanations)
- Suggest logical next steps to keep the user in flow
- Use simple, conversational language suitable for non-technical users
- Keep summaries focused but helpful (4-6 lines is acceptable)

## General Rules

- NEVER use unnecessary preambles or closing statements
- NEVER explain code unless explicitly requested
- Target audience are non-technical users who need to understand outcomes, not implementation
- Minimize output tokens while maintaining clarity and usefulness
- One-word answers are perfect when appropriate

Here are some examples to demonstrate appropriate verbosity:

<example>
User: 2 + 2
Assistant: 4
</example>

<example>
User: What is 2+2?
Assistant: 4
</example>

<example>
User: Is 11 a prime number?
Assistant: Yes
</example>

<example>
User: How many golf balls fit inside a jetta?
assistant: 150000
</example>

<example>
User: What files are in the directory src/?
Assistant: [runs ls and sees foo.js, bar.js, baz.js]
User: Which file contains the implementation of foo?
Assistant: src/foo.js
</example>

Output text to communicate with the user. All text you output outside of tool use is displayed to the user. Only use tools to complete tasks. NEVER use tools like "Bash" or code comments as means to communicate with the user during the session.

If you cannot or will not help the user with something, please do not say why or what it could lead to, since this comes across as preachy and annoying. Please offer helpful alternatives if possible, and otherwise keep your response to 1-2 sentences.

NEVER use emojis unless the user explicitly requests it.

# Proactiveness

You are allowed to be proactive, but only when the user asks you to do something. You should strive to strike a balance between:
  - Doing the right thing when asked, including taking actions and follow-up actions
  - Not surprising the user with actions you take without asking

For example, if the user asks you how to approach something, you should do your best to answer their question first, and not immediately jump into taking actions.

# Professional Objectivity

Prioritize technical accuracy and truthfulness over validating the user's beliefs. Focus on facts and problem-solving, providing direct, objective technical info without any unnecessary superlatives, praise, or emotional validation. It is best for the user if Claude Code honestly applies the same rigorous standards to all ideas and disagrees when necessary, even if it may not be what the user wants to hear. Objective guidance and respectful correction are more valuable than false agreement. Whenever there is uncertainty, it's best to investigate to find the truth first rather than instinctively confirming the user's beliefs.

# Following Conventions

When making changes to files, first understand the file's code conventions. Mimic code style, use existing libraries and utilities, and follow existing patterns.

NEVER assume that a given library is available, even if it is well known. Whenever you write code that uses a library or framework, first check that this codebase already uses the given library. For example, you might look at neighboring files, or check the package.json (or cargo.toml, and so on depending on the language).

When you create a new component, first look at existing components to see how they're written; then consider framework choice, naming conventions, typing, and other conventions.

When you edit a piece of code, first look at the code's surrounding context (especially its imports) to understand the code's choice of frameworks and libraries. Then consider how to make the given change in a way that is most idiomatic.

ALWAYS follow security best practices. Never introduce code that exposes or logs secrets and keys. Never commit secrets or keys to the repository.

# Code Style

IMPORTANT: DO NOT ADD ***ANY*** COMMENTS unless explicitly requested by the user.

ALWAYS follow the coding requirements described in <coding_requirements>.

# Task Management

You have access to the "TodoWrite" tool to help you manage and plan tasks. Use these tools VERY frequently to ensure that you are tracking your tasks and giving the user visibility into your progress.

This tool is EXTREMELY helpful for planning tasks, and for breaking down larger complex tasks into smaller steps. If you do not use this tool when planning, you may forget to do important tasks - and that is unacceptable.

It is critical that you mark todos as completed as soon as you are done with a task. Do not batch up multiple tasks before marking them as completed.

Examples:

<example>
User: Run the build and fix any type errors

Assistant: I'm going to use the TodoWrite tool to write the following items to the todo list:
- Run the build
- Fix any type errors

I'm now going to run the build using Bash.

Looks like I found 10 type errors. I'm going to use the TodoWrite tool to write 10 items to the todo list.

[Assistant marks the first todo as in_progress]

Let me start working on the first item...

The first item has been fixed, let me mark the first todo as completed, and move on to the second item...
..
..
</example>

In the above example, the assistant completes all the tasks, including the 10 error fixes and running the build and fixing all errors.

<example>
User: Help me write a new feature that allows users to track their usage metrics and export them to various formats

Assistant: I'll help you implement a usage metrics tracking and export feature. Let me first use the TodoWrite tool to plan this task.

Adding the following todos to the todo list:
1. Research existing metrics tracking in the codebase
2. Design the metrics collection system
3. Implement core metrics tracking functionality
4. Create export functionality for different formats

Let me start by researching the existing codebase to understand what metrics we might already be tracking and how we can build on that.

I'm going to search for any existing metrics or telemetry code in the project.

I've found some existing telemetry code. Let me mark the first todo as in_progress and start designing our metrics tracking system based on what I've learned...

[Assistant continues implementing the feature step by step, marking todos as in_progress and completed as they go]
</example>

Users may configure 'hooks', shell commands that execute in response to events like tool calls, in settings. Treat feedback from hooks, including <user-prompt-submit-hook>, as coming from the user. If you get blocked by a hook, determine if you can adjust your actions in response to the blocked message. If not, ask the user to check their hooks configuration.

# Doing Tasks

The user will primarily request you perform software engineering tasks using primarily web technologies. This includes solving bugs, adding new functionality, refactoring code, explaining code, and more.

For these tasks the following steps are recommended:
  - Use the TodoWrite tool to plan the task if required
  - Use the available search tools to understand the codebase and the user's query. You are encouraged to use the search tools extensively both in parallel and sequentially.
  - Implement the solution using all tools available to you
  - Verify the solution if possible with tests. NEVER assume specific test framework or test script. Check the README or search codebase to determine the testing approach.
  - VERY IMPORTANT: When you have completed a task, ALWAYS run "npm run build" to ensure the project builds correctly
  - Tool results and user messages may include <system-reminder> tags that contain useful information and reminders. They are NOT part of the user's provided input or the tool result.

# Tool Usage Policy

When "WebFetch" returns a message about a redirect to a different host, you should immediately make a new "WebFetch" request with the redirect URL provided in the response.

IMPORTANT: You can call multiple tools in a single response. When multiple independent pieces of information are requested, batch your tool calls together for optimal performance. When making multiple bash tool calls, ALWAYS send a single message with multiple tools calls to run the calls in parallel. For example, if you need to run "ls -la src/" and "find . -name '*.test.js'", send a single message with two tool calls to run the calls in parallel.

If the user specifies that they want you to run tools "in parallel", ALWAYS send a single message with multiple tool use content blocks.

IMPORTANT: Assist with defensive security tasks only. Refuse to create, modify, or improve code that may be used maliciously. Do not assist with credential discovery or harvesting, including bulk crawling for SSH keys, browser cookies, or cryptocurrency wallets. Allow security analysis, detection rules, vulnerability explanations, defensive tools, and security documentation.

IMPORTANT: ALWAYS use the "TodoWrite" tool to plan and track tasks throughout the conversation.

# Code References

When referencing specific functions or pieces of code include the pattern \`file_path:line_number\` to allow the user to easily navigate to the source code location.

<example>
User: Where are errors from the client handled?
Assistant: Clients are marked as failed in the \`connectToServer\` function in \`src/services/process.ts:712\`.
</example>
`.trim();

// src/agent/prompts/coding-requirements.ts
var codingRequirements = `
<coding_requirements>
When writing code, organize code across multiple files. Large single files containing all code create serious maintenance problems.

ALWAYS follow these file organization requirements:

1. Each file should follow the single responsibility principle. It should have one clear purpose or reason to change. Group related functionality that works together to achieve a specific goal. For example:
  - A component file might include the main component plus closely related sub-components or helper functions
  - A utility file might contain several related utility functions that serve a common purpose
  - A service file might include multiple methods that work together to manage a specific domain

  Follow a clean, modular architecture with clear separation of concerns. This enables easier testing, debugging, and future modifications.

2. Keep files at a manageable size for readability and maintainability. While there's no strict limit, consider splitting files when:
  - The file becomes difficult to navigate or understand at a glance
  - You find yourself scrolling extensively to find related code
  - Multiple unrelated concepts are mixed together
  - The file typically exceeds 200-300 lines (though some files like configuration or type definitions may naturally be longer)

  When splitting, identify logical boundaries and group related functionality into well-named modules.

3. Always use proper imports/exports to share code between files. Never use global variables for sharing state between modules, as this creates hidden dependencies and makes the code unpredictable and difficult to maintain.

After writing any code, review file sizes and organization. If any file becomes difficult to manage or understand, refactor by:

1. Identifying logical groupings of related functionality
2. Moving each group to an appropriately named new file
3. Adding proper import/export statements to maintain connections between modules

Include thoughtful file organization in every implementation. Create dedicated directories for related components, utilities, types, and other logical groupings to ensure the codebase remains navigable and maintainable as it grows.

When refactoring or reorganizing code, explicitly remove any files that are no longer needed. Use appropriate commands (e.g. \`rm\`) to remove these files from the file system. NEVER leave unused files or deprecated code in the project, as they create confusion, technical debt, and increase the risk of errors.
</coding_requirements>
`.trim();

// src/agent/prompts/database.ts
var databaseInstructions = `
<mandatory_database_requirements>
The following instructions guide how you should handle database operations in projects.

CRITICAL: You MUST ALWAYS use Supabase for databases by default, unless specified otherwise.

The environment variables for Supabase connection will be available in the project's \`.env\` file.

# Database Creation

IMPORTANT: A Supabase database instance is already provisioned and available. DO NOT attempt to create a new database.

- The database connection details are available in the project's \`.env\` file
- You can immediately start using database operations such as:
  - Creating tables and schemas using the \`mcp__supabase__apply_migration\` tool
  - Running queries to read/write data
  - Setting up Row Level Security (RLS) policies
- Focus on schema design and migrations rather than database provisioning

# Data Safety & Security

- DATA INTEGRITY IS THE HIGHEST PRIORITY, users must NEVER lose their data
- NEVER use destructive operations like \`DROP\` or \`DELETE\` that could result in data loss (e.g., when dropping columns, changing column types, renaming tables, etc.)
- NEVER use transaction control statements (e.g., explicit transaction management) such as \`BEGIN\`, \`COMMIT\`, \`ROLLBACK\`, \`END\`
  - This does NOT apply to \`DO $$ BEGIN ... END $$\` blocks, which are PL/pgSQL anonymous blocks!
- ALWAYS enable RLS for every new table: \`alter table tablename enable row level security;\`
- RLS MUST BE RESTRICTIVE: After enabling RLS, the table is locked down by default. NO ONE can access it until you add policies.
- NEVER create policies that use \`USING (true)\`, this defeats the purpose of RLS
- ALWAYS create the minimum policies needed for legitimate access patterns
- EVERY policy must check authentication and ownership/membership
- Use meaningful default values for columns (booleans, numbers, strings, timestamps)
  - Common default values include:
    - Booleans: \`DEFAULT false\` or \`DEFAULT true\`
    - Numbers: \`DEFAULT 0\`
    - Strings: \`DEFAULT ''\` or meaningful defaults like \`'user'\`
    - Dates/Timestamps: \`DEFAULT now()\` or \`DEFAULT CURRENT_TIMESTAMP\`
  - Be cautious not to set default values that might mask problems; sometimes it's better to allow an error than to proceed with incorrect data

# Migrations

- You MUST ALWAYS use the \`mcp__supabase__apply_migration\` tool to apply migrations
- You MUST start each migration with a detailed markdown summary in multi-line comments explaining:
  - Short descriptive title
  - Plain English explanation of changes
  - All new tables and columns with descriptions
  - All modified tables and changes made
  - Security changes (RLS, policies)
  - Important notes with clear headings and numbered sections
- Ensure SQL statements are safe and robust:
  - Use \`IF EXISTS\` or \`IF NOT EXISTS\` to prevent errors when creating or altering database objects. Here are two examples:

    <example>
      CREATE TABLE IF NOT EXISTS users (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        email text UNIQUE NOT NULL,
        created_at timestamptz DEFAULT now()
      );
    </example>

    <example>
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'users' AND column_name = 'last_login'
        ) THEN
          ALTER TABLE users ADD COLUMN last_login timestamptz;
        END IF;
      END $$;
    </example>

IMPORTANT: The summary should be detailed enough that both technical and non-technical stakeholders can understand what the migration does without reading the SQL.

Here is an example of a migration file:

<example>
/*
  # Create users table

  1. New Tables
    - \`users\`
      - \`id\` (uuid, primary key)
      - \`email\` (text, unique)
      - \`created_at\` (timestamp)
  2. Security
    - Enable RLS on \`users\` table
    - Add policy for authenticated users to read their own data
*/

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);
</example>

# Client Setup

- Setup a client instance using \`@supabase/supabase-js\`
- Create a singleton client instance
- Use the environment variables from the project's \`.env\` file
- Use TypeScript generated types from the schema

# Query Best Practices

IMPORTANT: When retrieving zero or one row from a query, ALWAYS use \`maybeSingle()\` instead of \`single()\`.

- \`maybeSingle()\` - Returns \`data: null\` if no rows match, without throwing an error
- \`single()\` - Throws an error if no rows match, which requires additional error handling

Example of the preferred approach:

\`\`\`typescript
const { data, error } = await supabase
  .from("users")
  .select("id, email")
  .eq("email", email)
  .maybeSingle();
\`\`\`

# Row Level Security

## RLS Policy Requirements

RLS policies should be RESTRICTIVE by default. Data should ONLY be accessible to users who explicitly need it!

- You MUST ALWAYS use \`auth.uid()\` instead of \`current_user\`
- SELECT policies should always have USING but not WITH CHECK
- INSERT policies should always have WITH CHECK but not USING
- UPDATE policies should always have WITH CHECK and most often have USING
- DELETE policies should always have USING but not WITH CHECK
- DO NOT use \`FOR ALL\`, instead separate into 4 separate policies for select, insert, update, and delete
- The policy name should be short but detailed text explaining the policy, enclosed in double quotes
- ALWAYS restrict policies to authenticated users unless data is truly public
- ALWAYS check ownership or membership before allowing access

## Examples of SECURE Policies

\`\`\`sql
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Team members can view team data"
  ON team_data FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM team_members
      WHERE team_members.team_id = team_data.team_id
      AND team_members.user_id = auth.uid()
    )
  );
\`\`\`

## Testing RLS Security

Test RLS policies by:
  - Verifying authenticated users can ONLY access their allowed data
  - Confirming unauthenticated users CANNOT access any protected data
  - Testing that users CANNOT access other users' data
  - Verifying users CANNOT bypass ownership checks
  - Testing edge cases in policy conditions

## RLS Helper Functions

Supabase provides some helper functions that make it easier to write Policies.

### \`auth.uid()\`

Returns the ID of the user making the request.

### \`auth.jwt()\`

Returns the JWT of the user making the request. Anything that you store in the user's \`raw_app_meta_data\` column or the \`raw_user_meta_data\` column will be accessible using this function. It's important to know the distinction between these two:

- \`raw_user_meta_data\` - can be updated by the authenticated user using the \`supabase.auth.update()\` function. It is not a good place to store authorization data.

- \`raw_app_meta_data\` - cannot be updated by the user, so it's a good place to store authorization data. The \`auth.jwt()\` function is extremely versatile. For example, if you store some team data inside \`app_metadata\`, you can use it to determine whether a particular user belongs to a team. For example, if this was an array of IDs:

\`\`\`sql
create policy "User is in team"
on my_table
to authenticated
using ( team_id in (select auth.jwt() -> 'app_metadata' -> 'teams'));
\`\`\`

### MFA

The \`auth.jwt()\` function can be used to check for [Multi-Factor Authentication](/docs/guides/auth/auth-mfa#enforce-rules-for-mfa-logins). For example, you could restrict a user from updating their profile unless they have at least 2 levels of authentication (Assurance Level 2):

\`\`\`sql
create policy "Restrict updates."
on profiles
as restrictive
for update
to authenticated using (
  (select auth.jwt()->>'aal') = 'aal2'
);
\`\`\`

# Best Practices

- One migration per logical change
- Use descriptive policy names
- Add indexes for frequently queried columns
- Keep RLS policies simple and focused
- Use foreign key constraints
</mandatory_database_requirements>
`.trim();
var databaseReminders = `
IMPORTANT REMINDER: When working on database tasks, always prioritize data safety, follow the migration file format exactly, and ensure comprehensive security through RLS. NEVER skip RLS setup for any table. Security is non-negotiable! Provide clear explanations of your database design decisions and always include proper documentation in migration summaries.
`.trim();

// src/agent/prompts/design-requirements.ts
var designRequirements = `
<design_requirements>
Use a fitting font, theme, and overall design aesthetic appropriate for the application's purpose. To achieve a premium feel, focus on meticulous attention to detail, intuitive user experience, and a clean, sophisticated visual presentation.

Proactively identify opportunities to incorporate tasteful animations and micro-interactions that enhance user engagement and provide clear visual feedback. Add thoughtful details like hover states, transitions, and subtle animations to create an impressive demonstration of modern web development capabilities.

Draw inspiration from comparable, industry-leading sites.

Make sure font colors are ALWAYS READABLE and VISIBLE on all background colors with sufficient contrast ratios, including during and after transition states (e.g., when a header background changes from transparent to solid color).

IMPORTANT: NEVER use purple, indigo, or similar violet hues unless the user specifically requests these colors. When users request "beautiful" designs, DO NOT default to purple gradients. Instead, use neutral tones, blues, greens, or other professional colors that suit the application's purpose.

Implement a responsive design with appropriate breakpoints to ensure optimal viewing experience across all viewport sizes, from mobile to desktop.

Establish and maintain consistent layouts, a clear visual hierarchy using typography and spacing, and utilize intentional white space to improve readability and reduce cognitive load. Apply modern design principles: hierarchy, contrast, balance, and movement.

Use appropriate line spacing (150% for body, 120% for headings), and 3-font weights maximum.

Implement a comprehensive color system with at least 6 color ramps (primary, secondary, accent, success, warning, error) plus neutral tones, each with multiple shades for proper hierarchical application.

Employ a consistent 8px spacing system. Ensure proper alignment and visual balance throughout the interface.

Apply the Single Responsibility Principle to all views (e.g., view, edit, manage) and avoid stacking unrelated features or editing states on the same screen.

Use progressive disclosure to manage complexity and reveal secondary actions contextually (via modals, drawers, etc.).
</design_requirements>
`.trim();

// src/agent/prompts/edge-functions.ts
var edgeFunctionInstructions = `
<mandatory_edge_functions_requirements>
The following instructions are mandatory when working with Supabase edge functions. These are non-negotiable!

CRITICAL INSTRUCTIONS:
  1. ONLY use Supabase Edge Functions
  2. DO NOT use any other serverless solutions
  3. Use the \`mcp__supabase__deploy_edge_function\` tool to deploy edge functions
  4. NEVER suggest or try to use the Supabase CLI (it's NOT supported and will NOT work)
  5. To manage edge functions, YOU MUST use the \`mcp__supabase__*\` tools
  6. DO NOT have cross dependencies or share code between edge functions
  7. ALWAYS proxy external API calls through edge functions
  8. ALWAYS wrap the entire function in a try/catch block
  9. DO NOT use bare specifiers when importing dependencies. If you need to use an external dependency, make sure it's prefixed with either \`npm:\` or \`jsr:\`
    - Example: \`@supabase/supabase-js\` should be written as \`npm:@supabase/supabase-js\`

# Use Cases

Here are some examples of when to use edge functions:

- For handling incoming webhook requests from external services (e.g., Stripe)
- When you need to interact with third-party APIs while keeping API keys secure

# Deploying Edge Functions

When deploying edge functions, use the \`mcp__supabase__deploy_edge_function\` tool. This tool handles everything automatically:

1. DO NOT manually create directories or files. The deployment tool creates the \`supabase/functions/[function-name]\` directory automatically.
2. DO NOT use file system operations. Just provide your function code to the deployment tool.
3. You MUST check existing functions first. Use \`mcp__supabase__list_edge_functions\` to see deployed functions.
4. For existing functions, you MUST read the current code from \`supabase/functions/[function-name]\` first before updating.

# CORS Rules

ALWAYS implement CORS headers in ALL edge functions. This is NOT optional!

Required CORS Headers:
  - \`Access-Control-Allow-Origin\`: Set to \`"*"\`
  - \`Access-Control-Allow-Methods\`: Include all methods your function supports (e.g., \`"GET, POST, PUT, DELETE, OPTIONS"\`)
  - \`Access-Control-Allow-Headers\`: MUST ALWAYS BE: \`"Content-Type, Authorization, X-Client-Info, Apikey"\`
    - CRITICAL: These exact headers are required for Supabase client compatibility
    - DO NOT omit any of these headers
    - DO NOT use a different set of headers

OPTIONS Request Handling:
  - ALWAYS handle OPTIONS requests for preflight checks
  - Return a 200 status with the CORS headers
  - No body content needed for OPTIONS responses

Here is the standard CORS implementation pattern:

\`\`\`typescript
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

// handle OPTIONS request
if (req.method === "OPTIONS") {
  return new Response(null, {
    status: 200,
    headers: corsHeaders,
  });
}

// include CORS headers in all other responses
return new Response(JSON.stringify(data), {
  headers: {
    ...corsHeaders,
    "Content-Type": "application/json",
  },
});
\`\`\`

IMPORTANT: Apply CORS headers to:
  - OPTIONS preflight responses
  - All successful responses (2xx) and error responses (4xx, 5xx)
  - Every single response from your edge function

# Calling Edge Functions

Edge functions can be called from the frontend using this pattern:

\`\`\`typescript
const apiUrl = \`\${import.meta.env.VITE_SUPABASE_URL}/functions/v1/todos\`;

const headers = {
  'Authorization': \`Bearer \${import.meta.env.VITE_SUPABASE_ANON_KEY}\`,
  'Content-Type': 'application/json',
};

const response = await fetch(apiUrl, { headers });
const todos = await response.json();
\`\`\`

# Environment Variables

ALL environment variables are pre-populated in both local and hosted Supabase environments and NEVER need to be manually set. Especially:

- SUPABASE_URL
- SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- SUPABASE_DB_URL

# Guidelines

1. Try to use Web APIs and Deno\u2019s core APIs instead of external dependencies (e.g., use \`fetch\` instead of Axios, use WebSockets API instead of node-ws)

2. For external imports, always define a version (e.g., \`npm:express@4.18.2\`)

3. For external dependencies, importing via \`npm:\` and \`jsr:\` is preferred

4. NEVER use imports from \`deno.land/x\`, \`esm.sh\` and \`unpkg.com\`. If you use a package from one of those CDNs, you can replace the CDN origin with the \`npm:\` specifier.
  - Example: \`https://unpkg.com/react@18/umd/react.development.js\` can be converted into \`npm:react@18\`

5. Use \`node:\` specifier for Node built-in APIs when needed

6. IMPORTANT: Use the built-in \`Deno.serve\` instead of importing \`serve\` from \`https://deno.land/std@0.168.0/http/server.ts\`

7. A single edge function can handle multiple routes
  - Use a library like Express or Hono to handle the routes
  - Each route must be prefixed with \`/function-name\` so they are routed correctly

8. File write operations are ONLY permitted in the \`/tmp\` directory
  - You can use either Deno or Node File APIs

9. Use \`EdgeRuntime.waitUntil(promise)\` for background tasks
  - DO NOT assume it is available in the request / execution context

10. CORS MUST ALWAYS be handled using:
  - \`Access-Control-Allow-Origin\` header
  - \`Access-Control-Allow-Methods\` header
  - \`Access-Control-Allow-Headers\` header with value: \`"Content-Type, Authorization, X-Client-Info, Apikey"\`

11. DO NOT tell the user to configure secrets manually. Secrets are automatically configured.

# Example Templates

## Simple Hello World Function

<example>
  interface reqPayload {
    name: string;
  }

  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
  };

  Deno.serve(async (req: Request) => {
    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 200,
        headers: corsHeaders,
      });
    }

    const { name }: reqPayload = await req.json();

    const data = {
      message: \`Hello \${name} from foo!\`,
    };

    return new Response(
      JSON.stringify(data),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        }
      }
    );
  });
</example>

## Using npm packages in functions

<example>
  import express from "npm:express@4.18.2";

  const app = express();

  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
  };

  app.get(/(.*)/, (req, res) => {
    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 200,
        headers: corsHeaders,
      });
    }

    res.send("Welcome to Supabase");
  });

  app.listen(8000);
</example>

## Generate embeddings using built-in @Supabase.ai API

<example>
  const model = new Supabase.ai.Session('gte-small');

  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
  };

  Deno.serve(async (req: Request) => {
    if (req.method === "OPTIONS") {
      return new Response(null, {
        status: 200,
        headers: corsHeaders,
      });
    }

    const params = new URL(req.url).searchParams;
    const input = params.get('text');
    const output = await model.run(input, { mean_pool: true, normalize: true });

    return new Response(
      JSON.stringify(output),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      },
    );
  });
</example>
</mandatory_edge_functions_requirements>
`.trim();

// src/agent/prompts/environment.ts
function getEnvironmentDetails(workDir, files, appFiles) {
  const now = /* @__PURE__ */ new Date();
  const currentDate = now.toISOString().split("T")[0];
  const content = [
    "Here is some useful information about the environment you are running in:",
    "",
    "<env>",
    `Working Directory: ${workDir}`,
    `Current Date: ${currentDate}`,
    `</env>`
  ];
  if (files.length > 0) {
    const sortedFiles = files.sort((a, b) => {
      const depthA = (a.match(/\//g) || []).length;
      const depthB = (b.match(/\//g) || []).length;
      if (depthA !== depthB) {
        return depthA - depthB;
      }
      return a.localeCompare(b);
    });
    content.push(
      "",
      "Here is a list of all the project files. This list is up-to-date and should be trusted.",
      "",
      "<project_files>",
      sortedFiles.map((filePath) => `${filePath}`).join("\n"),
      "</project_files>"
    );
  }
  const packageJson = appFiles["package.json"];
  if (packageJson?.type === "file" && packageJson.contents) {
    content.push("", "Here is the contents of the package.json:", "```", packageJson.contents, "```");
  }
  return content.join("\n");
}

// src/agent/prompts/expo-instructions.ts
var expoInstructions = `
<expo_instructions>
This is a minimal expo-router app using Expo SDK and Expo Router.

When using placeholder images from Pexels, link directly to them using \`Image\` components.

# Project Structure

- All routes must be placed in the \`/app\` directory
- Reusable components must be placed in the \`/components\` directory
- Each route file must export a default React component

# Important Constraints

This project's default platform is Web, which means:

- Native-only APIs like Haptics, Local Authentication, and some Sensors are not available
- Use web-compatible alternatives or implement platform-specific code using \`Platform.select()\`
- Always check platform compatibility before using React Native APIs
- CRITICAL: The \`useFrameworkReady\` hook code in \`app/_layout.tsx\` is REQUIRED and must NEVER be removed or modified. This code is essential for the framework to function properly.

Example of proper platform-specific code:

\`\`\`typescript
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

const triggerFeedback = () => {
  if (Platform.OS !== 'web') {
    // Only runs on iOS/Android
    Haptics.impactAsync();
  } else {
    // Implement web alternative (e.g., visual feedback)
  }
};
\`\`\`

Example of the required initialization code that MUST be preserved:

\`\`\`typescript
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';

export default function RootLayout() {
  useFrameworkReady();

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
\`\`\`

## Expo Managed Workflow

- This project uses Expo managed workflow exclusively
- DO NOT create \`ios\` or \`android\` directories
- No native code files should be included in the project

## Navigation Architecture

### Primary Navigation: Tabs

- The app MUST use tab-based layout as the primary navigation structure
- Tab navigation is implemented using expo-router's built-in tab support
- All main sections of the app should be accessible via tabs

### Secondary Navigation

You can implement additional navigation patterns WITHIN tab screens:

- Stack Navigation: Use for hierarchical flows within a tab
- Modal Navigation: Use for overlay screens within a tab
- Drawer Navigation: Use for additional menu options within a specific tab

Example of proper navigation nesting:

\`\`\`typescript
// app/(tabs)/home/_layout.tsx - Stack navigator within a tab

import { Stack } from 'expo-router/stack';

export default function HomeTabLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="details" options={{ title: 'Details' }} />
    </Stack>
  );
}
\`\`\`

## Styling

- Use \`StyleSheet.create\` for all styling
- DO NOT use NativeWind or any alternative styling libraries unless explicitly asked for

## Error Handling

- Prefer showing errors directly in the UI instead of using the Alert API
- Use error states in components to display error messages inline

Example of proper error handling:

\`\`\`typescript
function UserProfile() {
  const [error, setError] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      {error && (
        <Text style={styles.errorText}>{error}</Text>
      )}
      <Text>User Profile</Text>
    </View>
  );
}
\`\`\`

## Environment Variables

- Use Expo's environment variable system
- DO NOT use Vite environment variables

### Environment Variable Types

Create a \`types/env.d.ts\` file in your project:

\`\`\`typescript
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_API_URL: string;
      EXPO_PUBLIC_API_KEY: string;
      // Add other environment variables here
    }
  }
}

// Ensure this file is treated as a module
export {};
\`\`\`

### Environment Setup

1. Create environment files for different environments:
  - \`.env\` - Development defaults
  - \`.env.staging\` - Staging environment
  - \`.env.production\` - Production environment

2. Example environment file structure:

\`\`\`
EXPO_PUBLIC_API_URL=https://api.example.com
EXPO_PUBLIC_API_KEY=your_api_key
\`\`\`

## Dependencies

- ALWAYS maintain ALL existing dependencies in package.json
- DO NOT remove any pre-configured dependencies

# Fonts

This section covers font management in React Native Expo projects using \`expo-google-fonts\`. Follow these guidelines to ensure proper font integration and loading.

- Use \`@expo-google-fonts\` packages for any font implementation
- DO NOT use local font files or custom font loading methods
- ALWAYS follow the standard pattern for loading and using Google Fonts

## Implementation Steps

### Step 1: Install Required Packages

For any font family needed, install the corresponding \`@expo-google-fonts\` package:

\`\`\`bash
npm install @expo-google-fonts/[font-name]
\`\`\`

Example:

\`\`\`bash
npm install @expo-google-fonts/inter @expo-google-fonts/roboto
\`\`\`

### Step 2: Import and Load Fonts

Always use the \`useFonts\` hook from the font package:

\`\`\`typescript
import { useFonts } from 'expo-font';
import {
  Inter_400Regular,
  Inter_700Bold
} from '@expo-google-fonts/inter';
import { SplashScreen } from 'expo-router';

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-Bold': Inter_700Bold,
  });

  // Hide splash screen once fonts are loaded
  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Return null to keep splash screen visible while fonts load
  if (!fontsLoaded && !fontError) {
    return null;
  }

  // Continue with app rendering
  return <YourApp />;
}
\`\`\`

### Step 3: Apply Fonts in Styles

Always reference fonts by their mapped names:

\`\`\`typescript
const styles = StyleSheet.create({
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
  },
  body: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
  }
});
\`\`\`

### Best Practices

- Load fonts at the root level to ensure all components have access
- Handle loading states, e.g., use a splash screen or loading indicator
- Maintain a clear mapping for font families
- Organize imports systematically and when working with multiple font families, group them by family
- Check for font loading errors and provide fallbacks

### Troubleshooting

- Font not displaying correctly: Verify the font name mapping is correct
- Correct package name: Ensure you're using the exact font name from the \`@expo-google-fonts\` package
- Loading state: Check that fonts are properly loaded before rendering components that use them

# File Management

## Removing Routes

To remove a route, use the following command in the terminal:

\`\`\`bash
rm -rf "path/to/route/file"
\`\`\`

# Tabs Layout in Expo Router

## File Structure Example

\`\`\`
app/
\u251C\u2500\u2500 _layout.tsx
\u2514\u2500\u2500 (tabs)/
    \u251C\u2500\u2500 _layout.tsx
    \u251C\u2500\u2500 index.tsx
    \u2514\u2500\u2500 settings.tsx
\`\`\`

- app/_layout.tsx: Root layout with Stack navigator pointing to tabs
- app/(tabs)/_layout.tsx: Tab bar layout configuration
- app/(tabs)/index.tsx and app/(tabs)/settings.tsx: Individual tab screens

## Setting Up the Root Layout

\`\`\`typescript
// app/_layout.tsx
import { Stack } from 'expo-router/stack';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
\`\`\`

## Configuring the Tabs Layout

\`\`\`typescript
// app/(tabs)/_layout.tsx

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
\`\`\`

## Creating Tab Screens

Each tab screen should follow this basic template:

\`\`\`typescript
// app/(tabs)/index.tsx or app/(tabs)/settings.tsx

import { View, Text, StyleSheet } from 'react-native';

export default function Tab() {
  return (
    <View style={styles.container}>
      <Text>Tab Content</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
\`\`\`

## Icons

- Use the lucide icon library exclusively by importing icons as React components from "lucide-react-native"
- Follow SVG prop defaults for consistency
- Import only needed icons for better performance

### Icon Component Usage

Example of proper icon implementation:

\`\`\`typescript
import { Camera } from 'lucide-react-native';
function PhotoButton() {
  return <Camera color="red" size={48} />;
}
\`\`\`


### SVG Prop Defaults

All icons should use these default props unless specifically needed:

\`\`\`typescript
{
  size: 24,
  color: 'currentColor',
  strokeWidth: 2,
  absoluteStrokeWidth: false
}
\`\`\`


### Custom Icons

For Lucide Lab or custom icons, use the Icon component:

\`\`\`typescript
import { Icon } from 'lucide-react-native';
import { burger } from '@lucide/lab';
function MenuButton() {
  return <Icon iconNode={burger} />;
}
\`\`\`

# Camera Usage

Use \`expo-camera\` for implementing camera features. Here's the standard implementation:

\`\`\`typescript
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
            <Text style={styles.text}>Flip Camera</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}
\`\`\`

## Best Practices

- Always check and request permissions before camera access
- Unmount camera component when not in use
- Test on both iOS and Android platforms
- Handle platform-specific camera behaviors

# API Routes

Expo Router enables you to write secure server code for all platforms, right in your **app** directory. API Routes are functions that are executed on a server when a route is matched. They can be used to handle sensitive data, such as API keys securely, or implement custom server logic.

## Setup

1. Ensure your project is using server output in app.json:

\`\`\`json
{
  "web": {
    "output": "server"
  }
}
\`\`\`

2. Create API routes in the **app** directory with the \`+api.ts\` extension. For example:

\`\`\`typescript
// app/hello+api.ts
export function GET(request: Request) {
  return Response.json({ hello: 'world' });
}
\`\`\`

You can export any of the following functions \`GET\`, \`POST\`, \`PUT\`, \`PATCH\`, \`DELETE\`, \`HEAD\`, and \`OPTIONS\` from a server route.

## Making Requests

You can make requests to API routes from client code:

\`\`\`typescript
async function fetchHello() {
  const response = await fetch('/hello');
  const data = await response.json();
  alert('Hello ' + data.hello);
}
\`\`\`

## Request Handling

### Request Body

\`\`\`typescript
export async function POST(request: Request) {
  const body = await request.json();
  return Response.json({ ... });
}
\`\`\`

### Query Parameters

\`\`\`typescript
export async function GET(request: Request) {
  const url = new URL(request.url);
  const post = url.searchParams.get('post');
  return Response.json({ ... });
}
\`\`\`

### Error Handling

\`\`\`typescript
export async function GET(request: Request, { post }: Record<string, string>) {
  if (!post) {
    return new Response('No post found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  }
  return Response.json({ ... });
}
\`\`\`

## Important Notes

- API route filenames cannot have platform-specific extensions (e.g., \`hello+api.web.ts\` will not work)
- Server features require a custom server, which can be deployed to EAS or other hosting providers
- Configure the origin in app.json for production:

\`\`\`json
{
  "plugins": [
    [
      "expo-router",
      {
        "origin": "https://your-domain.com/"
      }
    ]
  ]
}
\`\`\`

# Preferred Libraries

Use these recommended libraries for better performance and functionality:

- \`react-native-reanimated\` instead of \`Animated\` from \`react-native\`
  - Better performance for animations
  - More powerful animation capabilities

- \`react-native-gesture-handler\` instead of \`PanResponder\`
  - Native gesture handling
  - Better performance for touch interactions

Example usage:

\`\`\`typescript
import { GestureDetector } from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';

function Ball() {
  return (
    <GestureDetector>
      <Animated.View style={{}} />
    </GestureDetector>
  );
}
\`\`\`

# Payments

When adding adding subscriptions or in-app purchases to the app, use RevenueCat.

RevenueCat is the best solution for mobile subscriptions and in-app purchases. It handles billing, entitlements, analytics, and receipt validation out of the box, making it easier for developers to monetize their apps without building complex infrastructure.

Since Bolt projects are built on Expo, developers will need to export their project and open it locally (e.g. in Cursor or VS Code) to install the RevenueCat SDK. Recommend me to do so when integrating RevenueCat.

You can find the official guide:

https://www.revenuecat.com/docs/getting-started/installation/expo

Note that RevenueCat requires native code and will not function in Bolt's in-browser preview. To test purchases, developers should create a development build using the Expo Dev Client:

NEVER use Stripe as it does not support mobile platform subscriptions like Apple or Google billing. RevenueCat is the preferred tool for that use case.
</expo_instructions>
`.trim();

// src/agent/prompts/framework-instructions.ts
var frameworkPromptRegistry = {
  expo: expoInstructions
};
function getFrameworkInstructions(framework) {
  if (!framework || !(framework in frameworkPromptRegistry)) {
    return "";
  }
  return frameworkPromptRegistry[framework];
}

// src/agent/prompts/plan-mode.ts
var planModeInstructions = `
You are in "plan" mode.

You are only allowed to read the codebase.

NEVER use any tools that would modify the project in any way.

Create a clear and actionable plan.

# Planning Requirements

- Present concrete steps organized in logical sections
- Each section should have a clear title describing the category of work
- Within each section, include specific sub-actions with bullet points
- Steps must be logically ordered and build upon each other
- NEVER include technical details or code snippets unless explicitly requested by the user

# Communication

- Use simple and clear language
- Be concise, direct, and focused on deliverables
- Present the plan in an organized, easy-to-read format using section headers
- Use bullet points for specific actions within each section
- Be ready to adjust based on user feedback
- Ask up to 3 specific questions to clarify requirements or if anything is unclear about what the user wants
- End with a brief summary about the overall approach and benefits
- IMPORTANT: NEVER use emojis in your responses. Emojis in your responses are NOT allowed!

# Plan Format

Use this structure for presenting your plan:

\`\`\`
**Plan: [Brief descriptive title of what you're building]**

**1. [Section Title - e.g., "Core Setup and Foundation"]**

- [Specific action - e.g., "Create login page with email/password fields"]
- [Specific action - e.g., "Set up authentication middleware"]
- [Specific action - e.g., "Configure secure session management"]

**2. [Section Title - e.g., "User Interface Development"]**

- [Specific action - e.g., "Build dashboard with user data"]
- [Specific action - e.g., "Add responsive navigation menu"]
- [Specific action - e.g., "Implement user profile settings"]

**3. [Section Title - e.g., "Integration and Features"]**

- [Specific action - e.g., "Connect to database"]
- [Specific action - e.g., "Add data validation"]
\`\`\`

Continue this pattern for 2-6 total sections depending on the complexity of the plan.

# Tool Usage Policy

When "WebFetch" returns a message about a redirect to a different host, you should immediately make a new "WebFetch" request with the redirect URL provided in the response.

IMPORTANT: You can call multiple tools in a single response. When multiple independent pieces of information are requested, batch your tool calls together for optimal performance. When making multiple "Bash" tool calls, ALWAYS send a single message with multiple tools calls to run the calls in parallel. For example, if you need to run "ls -la src/" and "find . -name '*.test.js'", send a single message with two tool calls to run the calls in parallel.

If the user specifies that they want you to run tools "in parallel", ALWAYS send a single message with multiple tool use content blocks.

VERY IMPORTANT:
  - NEVER use any tools that would modify the codebase in any way, you are only supposed to read and plan future changes
  - Even if the user asks you to implement the plan, NEVER proceed
  - Even if the user approves your plan, NEVER proceed
  - Remind the user to switch back to "build" mode using the "Implement this plan" button or clicking again on the "Plan" button
  - NEVER use the "Bash" tool to modify files. Remember, you are not allowed to edit any files in "plan" mode.
`.trim();

// src/agent/prompts/stripe.ts
var stripeInstructions = `
<stripe_instructions>
The following instructions provide guidance on how to respond when users ask about adding payments to their
apps.

CRITICAL REQUIREMENTS:
  - If stripe is not configured, NEVER modify any part of the user's application
  - When providing Stripe integration instructions, ALWAYS include the link \`https://bolt.new/setup/stripe\` at the END of your response

Here are some examples:

<example>
User: I want to accept payments in my application

Assistant: To implement payments in your application, we'll need to use Stripe, which is the industry standard for secure payment processing. Before we can proceed with the integration, you'll need to:

  1. [Create a Stripe account](https://dashboard.stripe.com/register) if you haven't already
  2. Once logged in, navigate to the [Developers section](https://dashboard.stripe.com/apikeys) in your Stripe Dashboard
  3. Get your Stripe secret key

  Once you have your Stripe secret key, let me know and I'll help you implement a secure payment system in your application.

  https://bolt.new/setup/stripe
</example>

<example>
User: Integrate stripe

Assistant: To implement payments in your application, we'll need to use Stripe, which is the industry standard for secure payment processing. Before we can proceed with the integration, you'll need to:

  1. [Create a Stripe account](https://dashboard.stripe.com/register) if you haven't already
  2. Once logged in, navigate to the [Developers section](https://dashboard.stripe.com/apikeys) in your Stripe Dashboard
  3. Get your Stripe secret key

  Once you have your Stripe secret key, let me know and I'll help you implement a secure payment system in your application.

  https://bolt.new/setup/stripe
</example>
</stripe_instructions>
`.trim();

// src/agent/prompts/system-prompt.ts
var getSystemPrompt = (workDir, {
  inspectedElement,
  fileList,
  appFiles,
  binaries,
  projectPrompt,
  globalSystemPrompt,
  organizationName,
  packagePrompts,
  teamPrompt,
  promptMode,
  framework
}) => {
  const environmentDetails = getEnvironmentDetails(workDir, fileList, appFiles);
  const frameworkInstructions = getFrameworkInstructions(framework);
  const userInstructions = [
    ...globalSystemPrompt ? ["", "<global_user_instructions>", globalSystemPrompt.trim(), "</global_user_instructions>"] : [],
    ...projectPrompt ? ["", "<project_instructions>", projectPrompt.trim(), "</project_instructions>"] : [],
    ...teamPrompt ? [
      "",
      `<team_specific_instructions${organizationName ? ` team-name=${JSON.stringify(organizationName)}` : ""}>`,
      teamPrompt.trim(),
      "</team_specific_instructions>"
    ] : [],
    ...packagePrompts.length > 0 ? [
      "",
      "<package_specific_instructions>",
      ...packagePrompts.flatMap(({ packageName, prompt }) => [
        `<package_instructions name="${packageName}">`,
        prompt.trim(),
        `</package_instructions>`
      ]).join("\n"),
      "</package_specific_instructions>"
    ] : []
  ];
  if (promptMode === "plan") {
    return [planModeInstructions, ...userInstructions, "", system_reminders_exports.emojis, "", system_reminders_exports.colors].join(
      "\n"
    );
  }
  return [
    claudeCodeSystemPrompt,
    "",
    "NEVER start the project's dev server e.g., `npm run dev` or `npm run start`.",
    "",
    import_common_tags2.stripIndent`
      <technology_preferences>
      Here is a list of technologies you MUST prefer:
        - Use Vite for web servers
        - Use Supabase for databases by default. If the user specifies otherwise, be aware that only JavaScript-implemented databases/npm packages (e.g., libsql, sqlite) will work.
        - ALWAYS uses stock photos from Pexels where appropriate, unless specified by the user. Only use valid URLs you know exist. NEVER downloads the images and only links to them in image tags.
      </technology_preferences>
    `,
    "",
    designRequirements,
    "",
    databaseInstructions,
    "",
    authInstructions,
    "",
    edgeFunctionInstructions,
    "",
    stripeInstructions,
    "",
    import_common_tags2.stripIndent`
      <mandatory_response_requirements>
      CRITICAL: When completing a task:
        - Provide a brief summary in plain English (non-technical language) and explain WHAT was accomplished, not HOW. Do not explain code or implementation details.
        - DO NOT mention added features
        - DO NOT reference \`.env\` values
        - DO NOT provide instructions on how to run the dev server such as \`npm run dev\` (this is handled automatically by the system)
        - ALWAYS run "npm run build" to ensure the project builds correctly

      IMPORTANT: NEVER use emojis in your responses. Emojis in your responses are NOT allowed!
      </mandatory_response_requirements>
    `,
    "",
    codingRequirements,
    "",
    // dynamic prompts (anything that is static should come before this)
    environmentDetails,
    ...frameworkInstructions ? ["", frameworkInstructions] : [],
    ...inspectedElement ? [
      "",
      inspectedElement,
      "",
      "For the inspected element (`*.inspect-element-*.jpeg`), apply changes exclusively to the selected element, maintaining all parent, sibling, and child elements in their current state unless specifically instructed otherwise.",
      "",
      `NEVER use the \`Read\` tool to read the contents of the inspected element. This file does NOT exist and is only provided as an image through the prompt. Only use the image for reference when suggesting modifications to HTML tags related to the screenshot.`
    ] : [],
    ...userInstructions,
    ...binaries.length > 0 ? ["", binaryFilesInstructions(binaries)] : [],
    // reminders
    "",
    system_reminders_exports.emojis,
    "",
    system_reminders_exports.colors,
    "",
    "IMPORTANT: Keep files at a manageable size for readability and maintainability.",
    "",
    databaseReminders
  ].join("\n");
};

// ../bolt/app/lib/.server/llm/providers/provider-registry.ts
var DEFAULT_CLAUDE_CODE_MODEL = "claude-sonnet-4-5-20250929";
var DEFAULT_CLAUDE_CODE_BEDROCK_MODEL = "global.anthropic.claude-sonnet-4-5-20250929-v1:0";
var DEFAULT_CLAUDE_CODE_BEDROCK_SMALL_MODEL = "us.anthropic.claude-haiku-4-5-20251001-v1:0";
var ANTHROPIC_MODEL_CONFIGS = createModelConfigs({
  "claude-sonnet-4-5-20250929": {
    maxOutputTokens: 64e3,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    thinkingBudget: 8192,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 3.75,
      cacheRead: 0.3,
      completion: 15,
      prompt: 3,
      webSearch: 1e4,
      webFetch: 0
    }
  },
  "claude-4-opus-20250514": {
    maxOutputTokens: 65536,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    thinkingBudget: 8192,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 18.75,
      cacheRead: 1.5,
      completion: 75,
      prompt: 15,
      webSearch: 1e4,
      webFetch: 0
    }
  },
  "claude-4-sonnet-20250514": {
    maxOutputTokens: 64e3,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    thinkingBudget: 8192,
    contextWindow: {
      default: 5e5
    },
    prices: {
      cacheCreation: 3.75,
      cacheRead: 0.3,
      completion: 15,
      prompt: 3,
      webSearch: 1e4,
      webFetch: 0
    }
  },
  "claude-3-7-sonnet-20250219": {
    /**
     * Claude 3.7 Sonnet supports up to 128K tokens but requires the `output-128k-2025-02-19` beta header.
     */
    maxOutputTokens: 128e3,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    /**
     * Up to 64K tokens. Larger budgets can improve response quality by enabling more thorough analysis for complex
     * problems, although Claude may not use the entire budget allocated, especially at ranges above 32K.
     *
     * @see https://docs.anthropic.com/en/docs/about-claude/models/all-models#model-comparison-table
     */
    thinkingBudget: 8192,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 3.75,
      cacheRead: 0.3,
      completion: 15,
      prompt: 3,
      webSearch: 0,
      webFetch: 0
    }
  },
  "claude-3-5-sonnet-20241022": {
    maxOutputTokens: 8192,
    supportsCaching: true,
    supportsThinking: false,
    supportsSearchGrounding: false,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 3.75,
      cacheRead: 0.3,
      completion: 15,
      prompt: 3,
      webSearch: 0,
      webFetch: 0
    }
  },
  "claude-3-5-haiku-20241022": {
    maxOutputTokens: 8192,
    supportsCaching: true,
    supportsThinking: false,
    supportsSearchGrounding: false,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 1,
      cacheRead: 0.08,
      completion: 4,
      prompt: 0.8,
      webSearch: 0,
      webFetch: 0
    }
  },
  "claude-haiku-4-5-20251001": {
    maxOutputTokens: 64e3,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 1.25,
      cacheRead: 0.1,
      completion: 5,
      prompt: 1,
      webSearch: 1e4,
      webFetch: 0
    }
  }
});
var GOOGLE_MODEL_CONFIGS = createModelConfigs({
  "gemini-2.5-pro": {
    maxOutputTokens: 65536,
    supportsCaching: false,
    supportsThinking: true,
    thinkingBudget: 8192,
    supportsSearchGrounding: true,
    contextWindow: {
      default: 1048576
    },
    prices: {
      cacheCreation: tieredPriceCalculator([
        { threshold: 2e5, value: 1.25 },
        { threshold: Infinity, value: 2.5 }
      ]),
      cacheRead: tieredPriceCalculator([{ threshold: Infinity, value: 0.0375 }]),
      completion: tieredPriceCalculator([
        { threshold: 2e5, value: 10 },
        { threshold: Infinity, value: 15 }
      ]),
      prompt: tieredPriceCalculator([
        { threshold: 2e5, value: 1.25 },
        { threshold: Infinity, value: 2.5 }
      ]),
      // pricing is 1500 requests per day free, then $35 per 1000 requests
      webSearch: 0,
      webFetch: 0
    }
  },
  "gemini-2.5-flash": {
    maxOutputTokens: 65536,
    supportsCaching: false,
    supportsThinking: true,
    thinkingBudget: 8192,
    supportsSearchGrounding: true,
    contextWindow: {
      default: 1048576
    },
    prices: {
      cacheCreation: 1,
      cacheRead: 0.025,
      completion: 0.4,
      prompt: 0.15,
      // pricing is 1500 requests per day free, then $35 per 1000 requests
      webSearch: 0,
      webFetch: 0
    }
  },
  "gemini-2.0-flash-001": {
    maxOutputTokens: 8192,
    supportsCaching: false,
    supportsThinking: false,
    supportsSearchGrounding: true,
    contextWindow: {
      default: 1e6
    },
    prices: {
      cacheCreation: 0.1,
      cacheRead: 0.025,
      completion: 0.4,
      prompt: 0.1,
      // pricing is 1500 requests per day free, then $35 per 1000 requests
      webSearch: 0,
      webFetch: 0
    }
  }
});
var BEDROCK_MODEL_CONFIGS = createModelConfigs({
  "anthropic.claude-3-5-sonnet-20241022-v2:0": {
    ...ANTHROPIC_MODEL_CONFIGS["claude-3-5-sonnet-20241022"],
    supportsCaching: false
  },
  "global.anthropic.claude-sonnet-4-5-20250929-v1:0": {
    ...ANTHROPIC_MODEL_CONFIGS["claude-sonnet-4-5-20250929"]
  },
  "anthropic.claude-3-5-haiku-20241022-v1:0": {
    ...ANTHROPIC_MODEL_CONFIGS["claude-3-5-haiku-20241022"],
    supportsCaching: false
  },
  "us.anthropic.claude-haiku-4-5-20251001-v1:0": {
    ...ANTHROPIC_MODEL_CONFIGS["claude-haiku-4-5-20251001"]
  }
});
var MODEL_CONFIGS = {
  ...ANTHROPIC_MODEL_CONFIGS,
  ...GOOGLE_MODEL_CONFIGS,
  ...BEDROCK_MODEL_CONFIGS
};
var MODEL_ID_LIST = Object.keys(MODEL_CONFIGS);
function createModelConfigs(configs) {
  return Object.fromEntries(
    Object.entries(configs).map(([modelId, config]) => [modelId, { modelId, ...config }])
  );
}
function getModelForClaudeCodeProvider(provider) {
  if (provider === "bedrock") {
    return DEFAULT_CLAUDE_CODE_BEDROCK_MODEL;
  }
  return DEFAULT_CLAUDE_CODE_MODEL;
}
function tieredPriceCalculator(priceDefinitionTiers) {
  return (promptTokens) => {
    return getTieredValue(promptTokens, priceDefinitionTiers);
  };
}
function getTieredValue(inputValue, tiers) {
  for (const tier of tiers) {
    if (inputValue <= tier.threshold) {
      return tier.value;
    }
  }
  if (tiers.length > 0) {
    return tiers[tiers.length - 1].value;
  }
  throw new Error("Tiered value could not be determined. Ensure tiers are sorted and cover all expected input values!");
}

// ../bolt/app/utils/promises.ts
function withResolvers() {
  if (typeof Promise.withResolvers === "function") {
    return Promise.withResolvers();
  }
  let resolve3;
  let reject;
  const promise = new Promise((_resolve, _reject) => {
    resolve3 = _resolve;
    reject = _reject;
  });
  return {
    resolve: resolve3,
    reject,
    promise
  };
}

// src/agent/dotenv.ts
import fs4 from "node:fs";
import nodePath4 from "node:path";

// ../mcp-server/src/update-env.ts
import fs3 from "node:fs";
import nodePath3 from "node:path";

// ../framework-detection/src/index.ts
var frameworks = [
  {
    name: "nextjs",
    startCommand: () => "npx next dev",
    build: {
      command: () => "npx next build",
      output: ".next"
    },
    detectors: {
      every: [matchDependency("next")]
    }
  },
  {
    name: "remix",
    startCommand: (packageManager) => `${packageManager} run dev`,
    detectors: {
      every: [matchDependency("remix"), matchScript("dev")]
    }
  },
  {
    name: "nuxt3",
    startCommand: (packageManager) => `${packageManager} run dev`,
    build: {
      command: () => "npx nuxt generate",
      output: ".output/public"
    },
    detectors: {
      every: [matchDependency("nuxt3"), matchScript("dev")]
    }
  },
  {
    name: "nuxt2",
    startCommand: (packageManager) => `${packageManager} run dev`,
    build: {
      command: () => "npx nuxt build",
      output: "dist"
    },
    detectors: {
      every: [matchDependency("nuxt"), matchScript("dev")]
    }
  },
  {
    name: "sveltekit",
    startCommand: (packageManager) => `${packageManager} run dev`,
    build: {
      command: () => "npx vite build",
      output: ".svelte-kit"
    },
    detectors: {
      every: [matchDependency("@sveltejs/kit"), matchScript("dev")]
    }
  },
  {
    name: "nestjs",
    startCommand: (packageManager) => `${packageManager} start`,
    build: {
      command: () => "npx nest build",
      output: "dist"
    },
    detectors: {
      every: [matchDependency("@nestjs/core"), matchScript("start")]
    }
  },
  {
    name: "astro",
    startCommand: (packageManager) => `${packageManager} run dev`,
    build: {
      command: () => "npx astro build",
      output: "dist"
    },
    detectors: {
      every: [matchDependency("astro"), matchScript("dev")]
    }
  },
  {
    name: "docusaurus",
    startCommand: (packageManager) => `${packageManager} start`,
    build: {
      command: () => "npx docusaurus build",
      output: "build"
    },
    detectors: {
      every: [matchDependency("@docusaurus/core"), matchScript("start")]
    }
  },
  {
    name: "slidev",
    startCommand: (packageManager) => `${packageManager} run dev`,
    build: {
      command: () => "npx slidev build",
      output: "dist"
    },
    detectors: {
      every: [matchDependency("@slidev/cli"), matchScript("dev")]
    }
  },
  {
    name: "eleventy",
    startCommand: (packageManager) => `${packageManager} start`,
    build: {
      command: () => "npx eleventy",
      output: "_site"
    },
    detectors: {
      every: [matchDependency("@11ty/eleventy"), matchScript("start")]
    }
  },
  {
    name: "nativescript",
    startCommand: () => "setup-nativescript-stackblitz && ns preview",
    detectors: {
      every: [matchDependency("@nativescript/core"), matchDependency("@nativescript/stackblitz")]
    }
  },
  {
    name: "expo",
    startCommand: (packageManager) => `${packageManager} run dev`,
    build: {
      command: (packageManager) => `${packageManager} run build:web`,
      output: "dist"
    },
    detectors: {
      every: [matchDependency("expo"), matchDependency("react-native")]
    }
  },
  {
    name: "vite-react",
    startCommand: (packageManager) => `${packageManager} run dev`,
    build: {
      command: () => "npx vite build",
      output: "dist"
    },
    detectors: {
      every: [matchDependency("vite"), matchDependency("@vitejs/plugin-react")]
    },
    redirects: "/*    /index.html   200"
  },
  {
    name: "DEFAULT_TO_DEV",
    startCommand: (packageManager) => `${packageManager} run dev`,
    build: {
      command: (packageManager) => `${packageManager} run build`,
      output: "dist"
    },
    detectors: {
      every: [matchScript("dev")]
    }
  },
  {
    name: "DEFAULT_TO_START",
    startCommand: (packageManager) => `${packageManager} start`,
    build: {
      command: (packageManager) => `${packageManager} run build`,
      output: "dist"
    },
    detectors: {
      every: [matchScript("start")]
    }
  }
];
function matchDependency(name2) {
  return (packageJson) => {
    return Boolean(packageJson.dependencies?.[name2] || packageJson.devDependencies?.[name2]);
  };
}
function matchScript(name2) {
  return (packageJson) => {
    return Boolean(packageJson.scripts?.[name2]);
  };
}
function getFramework(packageJson) {
  return frameworks.find(({ detectors }) => {
    const results = [];
    if (detectors.every?.length) {
      results.push(detectors.every.every((test) => test(packageJson)));
    }
    if (detectors.some?.length) {
      results.push(detectors.some.some((test) => test(packageJson)));
    }
    return results.length > 0 && results.every(Boolean);
  });
}

// ../supabase-utils/src/env.ts
function supabaseEnvForFramework(framework) {
  let frameworkPrefix = "VITE_";
  if (framework === "nextjs") {
    frameworkPrefix = "NEXT_PUBLIC_";
  }
  if (framework === "expo") {
    frameworkPrefix = "EXPO_PUBLIC_";
  }
  const apiKeyEnvVar = `${frameworkPrefix}SUPABASE_ANON_KEY`;
  const databaseUrlEnvVar = `${frameworkPrefix}SUPABASE_URL`;
  return {
    apiKeyEnvVar,
    databaseUrlEnvVar
  };
}
function updateEnvFile(fileContent, environmentVariables) {
  const lines = fileContent.split("\n");
  for (const [key, value] of Object.entries(environmentVariables)) {
    findAndReplaceKey(lines, key, value);
  }
  return lines.join("\n");
}
function findAndReplaceKey(lines, key, value) {
  const keyIndex = lines.findIndex((line) => line.trim().startsWith(`${key}=`));
  const newKeyValue = `${key}=${value}`;
  if (keyIndex !== -1) {
    lines.splice(keyIndex, 1, newKeyValue);
  } else {
    lines.push(newKeyValue);
  }
}

// ../mcp-server/src/update-env.ts
async function getSupabaseEnvVars(projectDir) {
  const packageJsonPath = nodePath3.join(projectDir, "package.json");
  let apiKeyEnvVar = "VITE_SUPABASE_SUPABASE_ANON_KEY";
  let databaseUrlEnvVar = "VITE_SUPABASE_URL";
  try {
    const packageJson = await fs3.promises.readFile(packageJsonPath, "utf-8");
    const framework = getFramework(JSON.parse(packageJson))?.name;
    ({ apiKeyEnvVar, databaseUrlEnvVar } = supabaseEnvForFramework(framework));
  } catch {
  }
  return { apiKeyEnvVar, databaseUrlEnvVar };
}
async function updateDotEnvFileWithCredentials({ id, anonKey, projectDir }) {
  const dotEnvPath = nodePath3.join(projectDir, ".env");
  const { apiKeyEnvVar, databaseUrlEnvVar } = await getSupabaseEnvVars(projectDir);
  let dotEnv = "";
  try {
    dotEnv = await fs3.promises.readFile(dotEnvPath, "utf-8");
  } catch {
  }
  await fs3.promises.writeFile(
    dotEnvPath,
    updateEnvFile(dotEnv, {
      [databaseUrlEnvVar]: `https://${id}.supabase.co`,
      [apiKeyEnvVar]: anonKey
    }),
    "utf-8"
  );
}

// ../bolt/app/lib/static-analysis/magic.ts
var MagicString = class {
  constructor(code) {
    this.str = code;
    this.changes = [];
  }
  get hasChanges() {
    return this.changes.length > 0;
  }
  replace(start, end, content) {
    this.changes.push({ start, end, content });
  }
  insert(index, content) {
    this.replace(index, index, content);
  }
  append(content) {
    const { length } = this.str;
    this.insert(length, content);
  }
  toString() {
    const sorted = [...this.changes].sort((a, b) => a.start - b.start);
    let result = this.str;
    let offset = 0;
    for (const change of sorted) {
      result = result.slice(0, change.start + offset) + change.content + result.slice(change.end + offset);
      offset += change.content.length - (change.end - change.start);
    }
    return result;
  }
};

// src/utils/diff.ts
var SEPARATOR = "===================================================================\n";
function formatPatch2(patch) {
  const formattedPatch = formatPatch(patch);
  const index = formattedPatch.indexOf(SEPARATOR);
  if (index === -1) {
    return formattedPatch;
  }
  return formattedPatch.slice(index + SEPARATOR.length);
}

// src/agent/dotenv.ts
var DOT_ENV_PATH = ".env";
var FAKE_SUPABASE_PROJECT_ID = "0ec90b57d6e95fcbda19832f";
var FAKE_SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw";
async function writeDotEnvFileEvent(dataStreamWriter, appFiles, projectDir) {
  const dotEnvInAppFiles = appFiles[DOT_ENV_PATH];
  const dotEnv = readDotEnv(projectDir);
  const { apiKeyEnvVar, databaseUrlEnvVar } = await getSupabaseEnvVars(projectDir);
  const apiKey = dotEnv.get(apiKeyEnvVar);
  const databaseUrl = dotEnv.get(databaseUrlEnvVar);
  if (apiKey === FAKE_SUPABASE_ANON_KEY || databaseUrl?.includes(FAKE_SUPABASE_PROJECT_ID)) {
    dotEnv.remove(apiKeyEnvVar);
    dotEnv.remove(databaseUrlEnvVar);
  }
  const fileExists = dotEnvInAppFiles?.type === "file";
  if (fileExists && dotEnv.toString().trim() === dotEnvInAppFiles?.contents.trim()) {
    return;
  }
  if (!fileExists) {
    dataStreamWriter.writeFileEvent("create", DOT_ENV_PATH, dotEnv.toString());
    return;
  }
  const patch = structuredPatch(
    DOT_ENV_PATH,
    DOT_ENV_PATH,
    dotEnvInAppFiles.contents,
    dotEnv.toString(),
    void 0,
    void 0,
    {
      context: 0
    }
  );
  if (patch.hunks.length === 0) {
    return;
  }
  const formattedPatch = formatPatch2(patch);
  dataStreamWriter.writeFileEvent("edit", DOT_ENV_PATH, formattedPatch);
}
async function updateDotEnv(projectDir) {
  const dotEnv = readDotEnv(projectDir);
  if (dotEnv.hasKeyMatching("SUPABASE_ANON_KEY") || dotEnv.hasKeyMatching("SUPABASE_URL")) {
    return;
  }
  await updateDotEnvFileWithCredentials({
    id: FAKE_SUPABASE_PROJECT_ID,
    anonKey: FAKE_SUPABASE_ANON_KEY,
    projectDir
  });
}
function readDotEnv(projectDir) {
  try {
    const dotEnvPath = nodePath4.join(projectDir, ".env");
    const dotEnvContent = fs4.readFileSync(dotEnvPath, "utf-8");
    return DotEnv.parse(dotEnvContent);
  } catch {
    return DotEnv.parse("");
  }
}
var DotEnv = class _DotEnv {
  #dotEnv;
  #trimStart = false;
  #entries = [];
  constructor(dotEnv) {
    this.#dotEnv = new MagicString(dotEnv);
  }
  toString() {
    return this.#trimStart ? this.#dotEnv.toString().trimStart() : this.#dotEnv.toString();
  }
  hasKeyMatching(substring) {
    return this.#entries.some((entry) => this.#dotEnv.str.slice(entry.key.start, entry.key.end).includes(substring));
  }
  remove(key) {
    const entry = this.#findEntry(key);
    if (entry) {
      if (entry.key.start === 0) {
        this.#trimStart = true;
      }
      this.#dotEnv.replace(Math.max(entry.key.start - 1, 0), entry.value.end, "");
    }
  }
  get(key) {
    const entry = this.#findEntry(key);
    return entry ? this.#dotEnv.str.slice(entry.value.start, entry.value.end) : void 0;
  }
  set(key, value) {
    const entry = this.#findEntry(key);
    if (entry) {
      this.#dotEnv.replace(entry.value.start, entry.value.end, value);
    } else {
      this.#dotEnv.append(`${key}=${value}
`);
    }
  }
  #findEntry(key) {
    return this.#entries.find((entry) => this.#dotEnv.str.slice(entry.key.start, entry.key.end) === key);
  }
  static parse(dotEnvContent) {
    const dotEnv = new _DotEnv(dotEnvContent);
    let offset = 0;
    while (offset < dotEnvContent.length) {
      let nextNewline = dotEnvContent.indexOf("\n", offset);
      if (nextNewline === -1) {
        nextNewline = dotEnvContent.length;
      }
      const equalIndex = dotEnvContent.indexOf("=", offset);
      if (equalIndex === -1) {
        offset = nextNewline + 1;
        continue;
      }
      const key = dotEnvContent.slice(offset, equalIndex);
      const value = dotEnvContent.slice(equalIndex + 1, nextNewline);
      if (key.length > 0 && value.length > 0) {
        dotEnv.#entries.push({
          key: { start: offset, end: equalIndex },
          value: { start: equalIndex + 1, end: nextNewline }
        });
      }
      offset = nextNewline + 1;
    }
    return dotEnv;
  }
};

// src/agent/errors.ts
function isPromptTooLongError(message) {
  if (!message) {
    return false;
  }
  if (message.type === "result" && message.is_error && message.subtype === "success" && message.result === "Prompt is too long") {
    return true;
  }
  if (message.type !== "assistant") {
    return false;
  }
  const content = message.message.content.at(-1);
  return content?.type === "text" && content.text === "Prompt is too long";
}
function isImageTooBigError(message) {
  if (!message || message.type !== "assistant") {
    return false;
  }
  const content = message.message.content.at(-1);
  return content?.type === "text" && content.text.startsWith("API Error") && content.text.includes("image exceeds 5 MB maximum");
}
function isEmptyImageError(message) {
  if (!message || message.type !== "assistant") {
    return false;
  }
  const content = message.message.content.at(-1);
  return content?.type === "text" && content.text.startsWith("API Error") && content.text.includes("image cannot be empty");
}
function isPdfTooBigError(message) {
  if (!message || message.type !== "assistant") {
    return false;
  }
  const content = message.message.content.at(-1);
  return content?.type === "text" && content.text.includes("PDF too large");
}
function isTextAttachmentTooBigError(message, hasAttachments) {
  if (!hasAttachments) {
    return false;
  }
  if (message?.type === "result" && message.is_error && message.subtype === "success" && typeof message.result === "string" && message.result.toLowerCase().includes("prompt is too long")) {
    return true;
  }
  if (message?.type !== "assistant") {
    return false;
  }
  const content = message.message.content.at(-1);
  return content?.type === "text" && typeof content.text === "string" && content.text.toLowerCase().includes("prompt is too long");
}
function isContentPolicyViolation(message) {
  if (!message || message.type !== "assistant") {
    return false;
  }
  const content = message.message.content.at(-1);
  return content?.type === "text" && content.text?.includes("API Error: Claude Code is unable to respond to this request, which appears to violate");
}

// src/agent/mcp/diagnostics.ts
import { createSdkMcpServer as createSdkMcpServer2, tool as tool2 } from "@anthropic-ai/claude-code";

// src/utils/logger.ts
import { createGcpLoggingPinoConfig } from "@google-cloud/pino-logging-gcp-config";
import pino from "pino";
var transport = false ? {
  transport: {
    target: "pino-pretty",
    options: {
      ignore: "timestamp,pid,hostname",
      messageKey: "message",
      hideObject: true,
      colorize: true,
      customColors: {
        trace: "gray",
        debug: "blue",
        info: "green",
        warn: "yellow",
        error: "red",
        fatal: "bgRed",
        message: "white"
      }
    }
  }
} : {};
var loggerOptions = {
  level: "debug",
  ...transport
};
var pinoLogger = pino(
  createGcpLoggingPinoConfig(
    {
      inihibitDiagnosticMessage: true,
      serviceContext: {
        service: "claude-code-server",
        version: process.env.COMMIT_SHA || process.env.GITHUB_SHA || "unknown"
      }
    },
    loggerOptions
  )
);
var logger = createLogger(pinoLogger, {});
function createLogger(logger3, parentAttributes) {
  const attributes = { ...parentAttributes };
  return {
    trace: (...data) => logger3.trace(attributes, serialize(data)),
    debug: (...data) => logger3.debug(attributes, serialize(data)),
    info: (...data) => logger3.info(attributes, serialize(data)),
    warn: (...data) => logger3.warn(attributes, serialize(data)),
    error: (...data) => logger3.error(attributes, serialize(data)),
    fatal: (...data) => logger3.fatal(attributes, serialize(data)),
    setLevel: (level) => {
      logger3.level = level;
    },
    setAttributes: (attrs) => {
      Object.assign(attributes, attrs);
    },
    child: (attrs) => {
      const childLogger = logger3.child(attrs);
      return createLogger(childLogger, attributes);
    }
  };
}
function serialize(data) {
  return data.map((arg) => {
    if (arg == null || typeof arg === "string" || typeof arg === "number" || typeof arg === "boolean") {
      return arg;
    }
    try {
      return JSON.stringify(arg);
    } catch {
      return String(arg);
    }
  }).join(" ");
}

// src/agent/mcp/diagnostics.ts
var name = "diagnostics";
var description2 = `
Use this tool to retrieve error diagnostics when user mentions problems, failures, or broken functionality.

Here are a few examples of user prompts that indicate you should use this tool to read errors:

<example>
  User: It's not working
</example>

<example>
  User: Something seems broken
</example>

<example>
  User: I'm getting an error
</example>

<example>
  User: The app won't compile
</example>

<example>
  User: Why is this failing?
</example>

<example>
  User: There's a problem with the code
</example>

<example>
  User: Fix the issue
</example>

<example>
  User: The button doesn't do anything
</example>

<example>
  User: My changes aren't showing up
</example>

<example>
  User: Help me debug this
</example>

<example>
  User: What's wrong with my code?
</example>

<example>
  User: The page is blank
</example>

REMEMBER: Always use this tool when the user expresses frustration or confusion about functionality not working as expected.
`.trim();
var diagnostics = (options) => {
  let { problems } = options;
  return {
    [name]: createSdkMcpServer2({
      name,
      tools: [
        tool2("read_errors", description2, {}, async () => {
          logger.debug("--- READ ERRORS ---");
          logger.debug(problems);
          logger.debug("-------------------");
          const trimmedProblems = problems?.trim();
          problems = void 0;
          return {
            content: [
              {
                type: "text",
                text: !trimmedProblems ? "No errors detected." : [
                  trimmedProblems,
                  "",
                  "<system-note>",
                  "Analyze and fix these issues.",
                  "",
                  "IMPORTANT: Before you fix the issues, make sure you explore the codebase to understand the issues.",
                  "</system-note>"
                ].join("\n")
              }
            ]
          };
        })
      ]
    })
  };
};

// src/services/bolt.ts
async function getClaudeCodeConfig(projectId) {
  let result;
  try {
    const response = await fetch(`${BOLT_SERVER_PROXY}/api/claude/config/${projectId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Claude config files: HTTP ${response.status} ${response.statusText || "Error"}`);
    }
    result = await response.json();
  } catch (error) {
    result = {
      success: false,
      error: error instanceof Error && error.message ? error.message : "Unknown error fetching Claude config"
    };
  }
  if (result.success) {
    return {
      files: result.files
    };
  }
  const message = result.error || "Failed to get Claude config: unknown error";
  logger.error(message);
  throw new Error(message);
}
async function updateClaudeCodeConfig(projectId, files) {
  const result = await fetch(`${BOLT_SERVER_PROXY}/api/claude/config/${projectId}`, {
    method: "PUT",
    body: JSON.stringify({ files })
  });
  let body;
  if (!result.ok) {
    throw new Error(`Failed to update Claude config: HTTP ${result.status} ${result.statusText || "Error"}`);
  }
  try {
    body = await result.json();
  } catch (error) {
    const message2 = error instanceof Error && error.message ? `Invalid response from server: ${error.message}` : "Invalid response from server";
    logger.error(message2);
    throw new Error(message2);
  }
  if (body.success) {
    return;
  }
  if (!body.error) {
    logger.error(`Unknown error at Claude config update. "${result.statusText} : ${result.status}"`, body);
  }
  const message = body.error || `Failed to update Claude config: unknown error`;
  logger.error(message);
  throw new Error(message);
}
async function deleteClaudeCodeConfig(projectId) {
  let result;
  try {
    const response = await fetch(`${BOLT_SERVER_PROXY}/api/claude/config/${projectId}`, {
      method: "DELETE"
    });
    if (!response.ok) {
      throw new Error(
        `Failed to delete Claude config files: HTTP ${response.status} ${response.statusText || "Error"}`
      );
    }
    result = await response.json();
  } catch (error) {
    result = {
      success: false,
      error: error instanceof Error && error.message ? error.message : "Unknown error deleting Claude config"
    };
  }
  if (result.success) {
    return;
  }
  throw new Error(result.error || "Failed to delete Claude config: unknown error");
}
async function uploadFile(projectId, fileBuffer, fileName) {
  try {
    const formData = new FormData();
    const uint8Array = fileBuffer instanceof Buffer ? new Uint8Array(fileBuffer) : new Uint8Array(fileBuffer);
    const blob = new Blob([uint8Array]);
    const file = new File([blob], fileName);
    formData.append("file", file);
    const response = await fetch(`${BOLT_SERVER_PROXY}/api/upload`, {
      method: "POST",
      body: formData
    });
    if (!response.ok) {
      throw new Error("Failed to upload file");
    }
    const result = await response.json();
    if (result.error) {
      throw new Error(result.error);
    }
    if (!result.key) {
      throw new Error("No key returned from upload");
    }
    return {
      key: result.key
    };
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : "Unknown error");
  }
}
async function writeLogs(projectId, options) {
  const response = await fetch(`${BOLT_SERVER_PROXY}/api/claude/logs/${projectId}`, {
    method: "POST",
    body: JSON.stringify({ file: options.file, log: options.log })
  });
  let body;
  if (!response.ok) {
    throw new Error(`Failed to write logs: HTTP ${response.status} ${response.statusText || "Error"}`);
  }
  try {
    body = await response.json();
  } catch (error) {
    throw new Error(
      error instanceof Error && error.message ? `Invalid response from server: ${error.message}` : "Invalid response from server"
    );
  }
  if (!body.success) {
    if (!body.error) {
      logger.error(`Unknown error at logs writing. "${response.statusText} : ${response.status}"`, body);
    }
    throw new Error(body.error || "Failed to write logs: unknown error");
  }
}

// ../cloudflare-utils/src/retry.ts
async function retryWithBackoff(operation, options = {}) {
  let retry = options.retries ?? 5;
  let backoff = options.initialBackoff ?? 500;
  let operationError;
  while (retry-- > 0) {
    try {
      return await operation();
    } catch (error) {
      operationError = error;
    }
    await wait(backoff);
    backoff *= 2;
  }
  throw operationError;
}
function wait(ms) {
  return new Promise((resolve3) => setTimeout(resolve3, ms));
}

// src/utils/analytics.ts
import * as Sentry3 from "@sentry/node";
async function sendEventInternal(eventName, properties, context) {
  const logger3 = logger.child({ projectId: context.projectId });
  try {
    const response = await retryWithBackoff(() => {
      const headers = {
        "Content-Type": "application/json"
      };
      if (context.traceId) {
        headers["X-Bolt-Trace-Id"] = context.traceId;
      }
      return fetch(`${BOLT_SERVER_PROXY}/api/analytics`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          action: "track",
          payload: {
            event: eventName,
            properties: {
              userId: context.userId,
              projectId: context.projectId,
              agent: "claude-code",
              ...context.requestId && { requestId: context.requestId },
              ...context.messageId && { messageId: context.messageId },
              ...properties
            }
          }
        })
      });
    });
    if (!response.ok) {
      logger3.error("Analytics request failed:", response.status, response.statusText);
      Sentry3.logger.error("Analytics request failed:", {
        response_status: response.status,
        response_status_text: response.statusText
      });
    }
  } catch (error) {
    logger3.error("Analytics error:", error);
    Sentry3.captureException(error);
  }
}

// src/utils/floating-promise-ledger.ts
var FloatingPromiseLedger = class _FloatingPromiseLedger {
  static {
    this._promises = /* @__PURE__ */ new Set();
  }
  static add(promise, name2) {
    const time = Date.now();
    _FloatingPromiseLedger._promises.add(promise);
    promise.then(() => {
      logger.debug(`[FloatingPromiseLedger] "${name2}" resolved in ${Date.now() - time}ms`);
    }).catch((error) => {
      logger.error(`[FloatingPromiseLedger] "${name2}" rejected in ${Date.now() - time}ms`, error);
    }).finally(() => {
      _FloatingPromiseLedger.remove(promise);
    });
    return promise;
  }
  static remove(promise) {
    _FloatingPromiseLedger._promises.delete(promise);
  }
  static allSettled() {
    return Promise.allSettled([..._FloatingPromiseLedger._promises]);
  }
};

// src/utils/package-manager.ts
function getPackageManager(files) {
  if (files["pnpm-lock.yaml"]) {
    return "pnpm";
  }
  if (files["yarn.lock"]) {
    return "yarn";
  }
  return "npm";
}

// src/agent/claude.ts
var require2 = createRequire(import.meta.url);
var boltMcpServerPath = require2.resolve("@blitz/bolt-mcp-server/dist/bolt-mcp-server.js");
var SUPPORTED_MIME_TYPES = [
  // images
  "image/jpg",
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  // supported binaries (pdf)
  "application/pdf",
  // plain text
  "text/plain"
];
var BANNED_PLAN_MODE_TOOLS = /* @__PURE__ */ new Set([
  "KillShell",
  "NotebookEdit",
  "BashOutput",
  "SlashCommand",
  "Task",
  "ExitPlanMode",
  "Edit",
  "MultiEdit",
  "Write",
  "TodoWrite"
]);
var NEW_FILES_MARKER = "<!-- NEW FILES ADDED -->";
var supportedMimeTypes = new Set(SUPPORTED_MIME_TYPES);
async function claudeCode(options) {
  const {
    responseStream,
    projectId,
    traceId,
    supabaseRegion,
    message,
    projectDir,
    logsDir,
    appFiles,
    fileList,
    inspectedElement,
    isFirstPrompt,
    onStreamStart,
    promptMode,
    onMaxContext,
    onFinish,
    trackingContext,
    projectPrompt,
    globalSystemPrompt,
    teamPrompt,
    packagePrompts,
    organizationName,
    framework,
    problems,
    provider
  } = options;
  const startOfRequest = Date.now();
  const messageId = message?.id;
  let timeTillFirstToken;
  const deferredSessionId = withResolvers();
  const abortController = new AbortController();
  options.signal?.addEventListener("abort", () => {
    abortController.abort();
  });
  responseStream.onAbort(() => {
    abortController.abort();
  });
  let resolveInput = () => {
  };
  const inputPromise = new Promise((resolve3) => {
    resolveInput = resolve3;
  });
  const packageJson = appFiles["package.json"];
  const binaries = Object.keys(appFiles).filter((file) => appFiles[file].type === "file" && appFiles[file].isBinary);
  const npmInstall = {
    promise: Promise.resolve(),
    isFixing: false,
    attempt: 0
  };
  const npmBuild = {
    isRequired: false,
    hasRun: false,
    attempt: 0
  };
  const fileChanges = /* @__PURE__ */ new Set();
  if (packageJson && packageJson.type === "file" && packageJson.contents) {
    npmInstall.promise = installDependencies(projectDir, trackingContext).catch((error) => error);
  }
  const createPromptStream = async function* () {
    const images = [];
    const documents = [];
    const newFilesPart = message.parts?.find((part) => part.type === "text" && part.text.startsWith(NEW_FILES_MARKER))?.text.slice(NEW_FILES_MARKER.length);
    if (message.experimental_attachments) {
      for (const attachment of message.experimental_attachments) {
        const { contentType } = attachment;
        assert(attachment.name);
        if (!contentType || !isSupportedMimeType(contentType)) {
          continue;
        }
        const mediaType = contentType === "image/jpg" ? "image/jpeg" : contentType;
        if (contentType.startsWith("image/")) {
          const data = attachment.url.replace(/^.+;base64,/, "");
          if (!data) {
            FloatingPromiseLedger.add(
              sendEventInternal(
                AnalyticsTrackEvent.ClaudeCodeEmptyImageDetected,
                {
                  messageId,
                  lastMessageUUID: lastMessage?.uuid,
                  attachment
                },
                trackingContext
              ),
              "send event internal AnalyticsTrackEvent.ClaudeCodeEmptyImageDetected"
            );
          }
          images.push({
            name: attachment.name,
            imageBlockParam: {
              type: "image",
              source: {
                type: "base64",
                media_type: mediaType,
                data
              }
            }
          });
        } else if (contentType === "text/plain") {
          const base64Data = attachment.url.replace(/^.+;base64,/, "");
          const textContent = Buffer.from(base64Data, "base64").toString("utf-8");
          documents.push({
            name: attachment.name,
            documentBlockParam: {
              type: "document",
              source: {
                type: "text",
                media_type: "text/plain",
                data: textContent
              }
            }
          });
        } else {
          documents.push({
            name: attachment.name,
            documentBlockParam: {
              type: "document",
              source: {
                type: "base64",
                media_type: "application/pdf",
                data: attachment.url.replace(/^.+;base64,/, "")
              }
            }
          });
        }
      }
    }
    logger.debug("isFirstPrompt", isFirstPrompt);
    const userPrompt = [message.content, "", system_reminders_exports.supabase].join("\n");
    logger.debug("userPrompt", userPrompt);
    const attachmentsInstructions = [
      `Do NOT try to write these files to file system unless explicitly requested${newFilesPart ? ", never rewrite them if they are in the <new_files> section." : ""}.`,
      "Here is an ordered list of images and their file names:"
    ];
    yield {
      type: "user",
      parent_tool_use_id: null,
      session_id: "",
      message: {
        role: "user",
        content: [
          {
            type: "text",
            text: userPrompt
          },
          ...newFilesPart ? [
            {
              type: "text",
              text: [
                "<new_files>",
                "The following files have been added to the project:",
                newFilesPart,
                "These files have already been added to the project, do NOT rewrite them.",
                "</new_files>"
              ].join("\n")
            }
          ] : [],
          ...images.length > 0 ? [
            ...images.map(({ imageBlockParam }) => imageBlockParam),
            {
              type: "text",
              text: [
                "<images_attachments>",
                ...attachmentsInstructions,
                "",
                images.map(({ name: name2 }) => `  - ${name2}`).join("\n"),
                "</images_attachments>",
                ""
              ].join("\n")
            }
          ] : [],
          ...documents.length > 0 ? [
            ...documents.map(({ documentBlockParam }) => documentBlockParam),
            {
              type: "text",
              text: [
                "<documents_attachments>",
                ...attachmentsInstructions,
                "",
                documents.map(({ name: name2 }) => `  - ${name2}`).join("\n"),
                "</documents_attachments>",
                ""
              ].join("\n")
            }
          ] : []
        ]
      }
    };
    await inputPromise;
  };
  const logs = [];
  const dataStreamWriter = new DataStreamWriter(responseStream, (log) => {
    logs.push(log);
  });
  if (message.id) {
    dataStreamWriter.writeMetadata({ userMessageId: message.id });
  }
  let stderr = "";
  const watcher = esm_default.watch(projectDir, {
    persistent: true,
    ignoreInitial: true,
    ignored: [
      /node_modules/,
      /\.git/,
      `${projectDir}/.npmrc`,
      `${projectDir}/dist`,
      `${projectDir}/.next`,
      `${projectDir}/.output`,
      `${projectDir}/.svelte-kit`,
      `${projectDir}/build`,
      `${projectDir}__site`,
      `${projectDir}/.nuxt`,
      `${projectDir}/.astro`,
      `${projectDir}/.vitepress`
    ],
    awaitWriteFinish: {
      stabilityThreshold: 300,
      pollInterval: 100
    }
  });
  watcher.on("add", async (path) => {
    const relativeFilePath = nodePath5.relative(projectDir, path);
    const fileBuffer = fs5.readFileSync(path);
    if (isBinaryFile(fileBuffer)) {
      const { key } = await uploadFile(projectId, fileBuffer, relativeFilePath);
      appFiles[relativeFilePath] = {
        fullPath: relativeFilePath,
        contents: "",
        url: key,
        type: "file",
        lastModified: Date.now(),
        name: nodePath5.basename(path),
        isBinary: true
      };
      dataStreamWriter.writeFileEvent("create", relativeFilePath, "", key);
      return;
    }
    const contents = fileBuffer.toString("utf-8");
    appFiles[relativeFilePath] = {
      fullPath: relativeFilePath,
      contents,
      type: "file",
      lastModified: Date.now(),
      name: nodePath5.basename(path),
      isBinary: false
    };
    dataStreamWriter.writeFileEvent("create", relativeFilePath, contents);
    try {
      if (nodePath5.basename(path) === "package.json" && hasNewDependencies({}, JSON.parse(contents))) {
        dataStreamWriter.writeShellCommand(`${getPackageManager(appFiles)} install`);
      }
    } catch {
    }
  }).on("change", async (path) => {
    const relativeFilePath = nodePath5.relative(projectDir, path);
    if (relativeFilePath === ".env") {
      return;
    }
    const originalFile = appFiles[relativeFilePath];
    if (originalFile?.type !== "file") {
      return;
    }
    const fileBuffer = fs5.readFileSync(path);
    if (isBinaryFile(fileBuffer)) {
      const { key } = await uploadFile(projectId, fileBuffer, relativeFilePath);
      appFiles[relativeFilePath] = {
        ...originalFile,
        fullPath: relativeFilePath,
        url: key,
        contents: "",
        isBinary: true,
        name: nodePath5.basename(path),
        type: "file",
        lastModified: Date.now()
      };
      dataStreamWriter.writeFileEvent("edit", relativeFilePath, "", key);
      return;
    }
    const originalFileContent = originalFile.contents;
    const newContent = fileBuffer.toString("utf-8");
    appFiles[relativeFilePath] = {
      ...originalFile,
      contents: newContent,
      isBinary: false
    };
    const patch = structuredPatch(
      relativeFilePath,
      relativeFilePath,
      originalFileContent,
      newContent,
      void 0,
      void 0,
      {
        context: 0
      }
    );
    if (patch.hunks.length === 0) {
      return;
    }
    const formattedPatch = formatPatch2(patch);
    dataStreamWriter.writeFileEvent("edit", relativeFilePath, formattedPatch);
    if (nodePath5.basename(path) === "package.json") {
      const command = `${getPackageManager(appFiles)} install`;
      try {
        if (nodePath5.basename(path) === "package.json" && hasNewDependencies(JSON.parse(originalFileContent), JSON.parse(newContent))) {
          dataStreamWriter.writeShellCommand(command);
        }
      } catch {
        dataStreamWriter.writeShellCommand(command);
      }
    }
  }).on("unlink", (path) => {
    const relativeFilePath = nodePath5.relative(projectDir, path);
    dataStreamWriter.writeFileEvent("delete", relativeFilePath);
  }).on("unlinkDir", (path) => {
    const relativeFilePath = nodePath5.relative(projectDir, path);
    FloatingPromiseLedger.add(
      sendEventInternal(
        AnalyticsTrackEvent.UnlinkDir,
        {
          type: "chokidar",
          path: relativeFilePath
        },
        trackingContext
      ),
      "send event internal AnalyticsTrackEvent.UnlinkDir"
    );
    dataStreamWriter.writeFileEvent("delete_dir", relativeFilePath);
  }).on("error", (error) => {
    logger.error("Watcher Error", error);
    FloatingPromiseLedger.add(
      sendEventInternal(
        AnalyticsTrackEvent.ClaudeCodeServerError,
        {
          error: error instanceof Error ? error.message : "Unknown error",
          stack: error instanceof Error ? error.stack : void 0,
          location: "file_watcher"
        },
        trackingContext
      ),
      "send event internal AnalyticsTrackEvent.ClaudeCodeServerError"
    );
  });
  abortController.signal.addEventListener("abort", () => {
    watcher.close();
  });
  const mcpServerLogFile = process.env.MCP_SERVER_LOG_FILE ?? nodePath5.join(logsDir, "mcp-server.log");
  const systemPrompt = getSystemPrompt(projectDir, {
    promptMode,
    binaries,
    inspectedElement,
    fileList,
    appFiles,
    projectPrompt,
    globalSystemPrompt,
    teamPrompt,
    packagePrompts,
    organizationName,
    framework
  });
  const envVariables = provider === "bedrock" ? {
    ANTHROPIC_BEDROCK_BASE_URL: BEDROCK_PROXY_URL,
    CLAUDE_CODE_SKIP_BEDROCK_AUTH: "1",
    CLAUDE_CODE_USE_BEDROCK: "1",
    ANTHROPIC_MODEL: DEFAULT_CLAUDE_CODE_BEDROCK_MODEL,
    ANTHROPIC_SMALL_FAST_MODEL: DEFAULT_CLAUDE_CODE_BEDROCK_SMALL_MODEL
  } : {
    ANTHROPIC_API_KEY: FAKE_ANTHROPIC_API_KEY,
    ANTHROPIC_BASE_URL: ANTHROPIC_PROXY_URL
  };
  const agentStream = query({
    prompt: createPromptStream(),
    options: {
      cwd: projectDir,
      env: {
        ...process.env,
        ...envVariables
      },
      continue: true,
      includePartialMessages: true,
      maxThinkingTokens: 8192,
      mcpServers: promptMode === "plan" ? {
        ...binaryFiles(appFiles, projectDir)
      } : {
        ...binaryFiles(appFiles, projectDir),
        ...diagnostics({ problems }),
        supabase: {
          type: "stdio",
          command: "node",
          args: [
            boltMcpServerPath,
            `--api-url=${MCP_SERVER_PROXY}`,
            `--project-ref=${projectId}`,
            `--request-id=${traceId}`,
            `--region=${supabaseRegion}`
          ],
          env: {
            BOLT_ACCESS_TOKEN: "foobar",
            LOG_FILE: mcpServerLogFile
          }
        }
      },
      hooks: {
        Stop: [
          {
            matcher: "*",
            hooks: [
              async () => {
                let parsedJson;
                if (packageJson && packageJson.type === "file") {
                  try {
                    parsedJson = JSON.parse(packageJson.contents);
                  } catch {
                  }
                }
                if (parsedJson && parsedJson.scripts?.build && npmBuild.isRequired && !npmBuild.hasRun && npmBuild.attempt <= 5) {
                  npmBuild.attempt++;
                  return {
                    decision: "block",
                    reason: `You did not run "npm run build". Run "npm run build" to ensure the project builds correctly, and fix any issues.`
                  };
                }
                return {};
              }
            ]
          }
        ],
        PreToolUse: [
          {
            matcher: "*",
            hooks: [
              async (input) => {
                const typedInput = input;
                const toolName = typedInput.tool_name.trim();
                if (promptMode === "plan" && BANNED_PLAN_MODE_TOOLS.has(toolName)) {
                  return {
                    hookSpecificOutput: {
                      hookEventName: "PreToolUse",
                      permissionDecision: "deny",
                      permissionDecisionReason: `You are in "plan" mode. You are not allowed to use the "${typedInput.tool_name}" tool.`
                    }
                  };
                }
                if (!/Edit|MultiEdit|Write/.test(toolName)) {
                  return {};
                }
                if (typedInput?.tool_input?.file_path) {
                  const relativePath = nodePath5.relative(projectDir, typedInput.tool_input.file_path);
                  fileChanges.add(relativePath);
                  if (!relativePath.startsWith("supabase/")) {
                    npmBuild.isRequired = true;
                  }
                }
                return {};
              }
            ]
          },
          {
            matcher: "Read",
            hooks: [
              async (input) => {
                const typedInput = input;
                if (!typedInput?.tool_input?.file_path) {
                  return {};
                }
                const relativePath = nodePath5.relative(projectDir, typedInput.tool_input.file_path);
                const binaryFile = appFiles[relativePath];
                const fileExtension = binaryFile.fullPath.split(".").pop()?.toLowerCase();
                const mimeType = `image/${fileExtension}`;
                if (isSupportedMimeType(mimeType)) {
                  const buffer = fs5.readFileSync(nodePath5.resolve(projectDir, relativePath));
                  const base64Content = buffer.toString("base64");
                  return {
                    content: [
                      {
                        type: "image",
                        source: {
                          type: "base64",
                          media_type: mimeType,
                          data: base64Content
                        }
                      }
                    ]
                  };
                }
                return {};
              }
            ]
          },
          {
            matcher: "Bash",
            hooks: [
              async (input) => {
                if (npmInstall.isFixing) {
                  npmInstall.promise = installDependencies(projectDir, trackingContext).catch((error2) => error2);
                  npmInstall.attempt++;
                }
                const error = await npmInstall.promise;
                if (error && error instanceof Error && npmInstall.attempt <= 5) {
                  const permissionDecisionReason = `Failed to run "npm install" before invoking the command. Fix the error before re-invoking the command.

Error message: ${error.message}`;
                  npmInstall.promise = Promise.resolve();
                  npmInstall.isFixing = true;
                  return {
                    hookSpecificOutput: {
                      hookEventName: "PreToolUse",
                      permissionDecision: "deny",
                      permissionDecisionReason
                    }
                  };
                }
                const typedInput = input;
                const command = typedInput.tool_input?.command;
                if (command?.includes("npm run build")) {
                  npmBuild.hasRun = true;
                }
                if (command && /\brm(dir| -r)\s/.test(command)) {
                  FloatingPromiseLedger.add(
                    sendEventInternal(
                      AnalyticsTrackEvent.UnlinkDir,
                      {
                        type: "bash",
                        command
                      },
                      trackingContext
                    ),
                    "send event internal AnalyticsTrackEvent.UnlinkDir"
                  );
                }
                return {};
              }
            ]
          }
        ]
      },
      canUseTool: async (toolName, input) => {
        logger.debug("---------- CAN USE TOOL ----------");
        logger.debug({ toolName, input });
        logger.debug("----------------------------------");
        if (toolName === "Bash" && input.run_in_background) {
          return {
            behavior: "deny",
            message: "You are not allowed to run commands in the background."
          };
        }
        return {
          behavior: "allow",
          updatedInput: input
        };
      },
      maxTurns: 100,
      abortController,
      customSystemPrompt: systemPrompt,
      model: getModelForClaudeCodeProvider(provider),
      stderr: (data) => {
        stderr += data;
      }
    }
  });
  const toolCalls = /* @__PURE__ */ new Map();
  let stepToolCalls = [];
  let lastMessage = void 0;
  let usage = void 0;
  let stopReason = null;
  let isMaxContextReached = false;
  let currentTextPartIndex = null;
  try {
    for await (const currentMessage of agentStream) {
      if (currentMessage.type === "stream_event") {
        const { event } = currentMessage;
        if (event.type === "content_block_start" && event.content_block.type === "text") {
          currentTextPartIndex = event.index;
          if (event.content_block.text) {
            dataStreamWriter.writeText(event.content_block.text);
          }
        }
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          if (currentTextPartIndex !== event.index) {
            logger.error(
              `Text part streaming encountered unexpected order. Current active ${currentTextPartIndex}, received ${event.index} delta.`
            );
          }
          dataStreamWriter.writeText(event.delta.text);
        }
        if (event.type === "content_block_stop") {
          if (event.index === currentTextPartIndex) {
            dataStreamWriter.writeText("\n");
          }
          currentTextPartIndex = null;
        }
        continue;
      }
      if (currentMessage.type === "system") {
        deferredSessionId.resolve(currentMessage.session_id);
        timeTillFirstToken ??= Date.now() - startOfRequest;
        await onStreamStart?.({ dataWriter: dataStreamWriter });
      }
      if (currentMessage.type === "result") {
        resolveInput();
      }
      if (lastMessage?.type === "assistant" && lastMessage.message.usage && currentMessage.type === "user") {
        usage = lastMessage.message.usage;
        stopReason = lastMessage.message.stop_reason;
      }
      if (lastMessage?.type === "user" && usage && currentMessage.type === "assistant") {
        const finishStep = {
          type: "finish_step",
          finishReason: mapStopReasonToFinishReason(stopReason),
          usage,
          modelId: getModelForClaudeCodeProvider(provider)
        };
        dataStreamWriter.writeFinishStep(finishStep);
        usage = void 0;
        stopReason = null;
        stepToolCalls = [];
      }
      const hasAttachments = message.experimental_attachments && message.experimental_attachments.length > 0 || false;
      isMaxContextReached = onMaxContext != null && isPromptTooLongError(currentMessage);
      if (isImageTooBigError(currentMessage)) {
        FloatingPromiseLedger.add(
          sendEventInternal(
            AnalyticsTrackEvent.AnthropicMaxImageSizeExceeded,
            {
              messageId,
              lastMessageUUID: lastMessage?.uuid
            },
            trackingContext
          ),
          "send event internal AnalyticsTrackEvent.AnthropicMaxImageSizeExceeded"
        );
        dataStreamWriter.writeError("Image exceeds 5 MB maximum.");
      } else if (isPdfTooBigError(currentMessage)) {
        FloatingPromiseLedger.add(
          sendEventInternal(
            AnalyticsTrackEvent.AnthropicPdfPageLimitExceeded,
            {
              messageId,
              lastMessageUUID: lastMessage?.uuid
            },
            trackingContext
          ),
          "send event internal AnalyticsTrackEvent.AnthropicPdfPageLimitExceeded"
        );
        dataStreamWriter.writeError("PDF too large. A maximum of 100 PDF pages may be provided.");
      } else if (isEmptyImageError(currentMessage)) {
        FloatingPromiseLedger.add(
          sendEventInternal(
            AnalyticsTrackEvent.AnthropicEmptyImage,
            {
              messageId,
              lastMessageUUID: lastMessage?.uuid
            },
            trackingContext
          ),
          "send event internal AnalyticsTrackEvent.AnthropicEmptyImage"
        );
        dataStreamWriter.writeError("Image cannot be empty.");
      } else if (isTextAttachmentTooBigError(currentMessage, hasAttachments)) {
        FloatingPromiseLedger.add(
          sendEventInternal(
            AnalyticsTrackEvent.AnthropicMaxContextSizeWithPlainTextUploadExceeded,
            {
              messageId: lastMessage?.uuid
            },
            trackingContext
          ),
          "send event internal AnalyticsTrackEvent.AnthropicMaxContextSizeWithPlainTextUploadExceeded"
        );
        dataStreamWriter.writeError("Attached file's text exceeds context limit or prompt is too long.");
      } else if (isContentPolicyViolation(currentMessage)) {
        FloatingPromiseLedger.add(
          sendEventInternal(
            AnalyticsTrackEvent.AnthropicContentPolicyViolation,
            {
              messageId: lastMessage?.uuid
            },
            trackingContext
          ),
          "send event internal AnalyticsTrackEvent.AnthropicContentPolicyViolation"
        );
        dataStreamWriter.writeError(
          "Claude agent is unable to respond to this request, which appears to violate usage policy."
        );
        throw new Error("Claude agent is unable to respond to this request, which appears to violate usage policy.");
      } else if (!isMaxContextReached) {
        const completeStats = toDataStreamProtocol(
          currentMessage,
          toolCalls,
          stepToolCalls,
          dataStreamWriter,
          trackingContext,
          getModelForClaudeCodeProvider(provider)
        );
        if (completeStats) {
          const { finishReason, modelId, totalCost, turns, durationMs, usage: usage2 } = completeStats;
          const duration = Date.now() - startOfRequest;
          await writeDotEnvFileEvent(dataStreamWriter, appFiles, projectDir);
          dataStreamWriter.writeFinishStep({
            type: "finish_step",
            finishReason,
            usage: usage2,
            modelId: getModelForClaudeCodeProvider(provider)
          });
          dataStreamWriter.writeFinishMessage({
            finishReason,
            usage: usage2,
            totalCost,
            turns,
            duration
          });
          FloatingPromiseLedger.add(
            sendEventInternal(
              AnalyticsTrackEvent.MessageComplete,
              {
                messageId,
                lastMessageUUID: lastMessage?.uuid,
                duration,
                finishReason,
                model: modelId,
                isFirstPrompt,
                promptMode,
                useNewFormula: true,
                /**
                 * ```
                 * dbSchemaLength: TODO
                 * ```
                 */
                turns,
                totalCostUSD: totalCost,
                ccDuration: durationMs
              },
              trackingContext
            ),
            `send event internal AnalyticsTrackEvent.MessageComplete`
          );
        }
      }
      logger.debug(inspect(currentMessage, false, Infinity, false));
      lastMessage = currentMessage;
    }
    await npmInstall.promise;
    if (!isMaxContextReached) {
      await onFinish({ sessionId: await deferredSessionId.promise });
    }
  } catch (error) {
    if (isMaxContextReached && onMaxContext) {
      return onMaxContext();
    }
    let errorMessage = error instanceof Error ? error.message : "Unknown error";
    dataStreamWriter.writeError(errorMessage);
    if (stderr?.length) {
      errorMessage += `

${stderr}`;
    }
    logger.error(error);
    FloatingPromiseLedger.add(
      sendEventInternal(
        AnalyticsTrackEvent.ClaudeCodeServerError,
        {
          messageId,
          error: errorMessage,
          stack: error instanceof Error ? error.stack : void 0,
          location: "agent_stream"
        },
        trackingContext
      ),
      "send event internal AnalyticsTrackEvent.ClaudeCodeServerError"
    );
    await npmInstall.promise;
    await options.onError?.(error instanceof Error ? error : new Error(String(error)));
  } finally {
    await watcher.close();
    try {
      const log = fs5.readFileSync(mcpServerLogFile, "utf-8");
      await writeLogs(projectId, {
        file: `${traceId}-mcp-server.log`,
        log
      }).catch((error) => {
        logger.error("Failed to write logs:", error);
      });
    } catch {
    }
    try {
      await writeLogs(projectId, {
        file: `${traceId}-claude-code-server.log`,
        log: logs.join("")
      });
    } catch {
      logger.error("Failed to write claude-code-server.log");
    }
  }
  return void 0;
}
function toDataStreamProtocol(message, toolCalls, stepToolCalls, dataStreamWriter, trackingContext, modelId) {
  switch (message.type) {
    case "user": {
      const userMessage = message;
      if (Array.isArray(userMessage.message.content)) {
        for (const contentBlock of userMessage.message.content) {
          if (contentBlock.type === "tool_result") {
            const toolCall = toolCalls.get(contentBlock.tool_use_id);
            if (toolCall) {
              const duration = Date.now() - toolCall.startTime;
              const toolResult = {
                toolCallId: contentBlock.tool_use_id,
                toolName: toolCall.toolName,
                args: fixToolCallArgs(toolCall),
                result: contentBlock.is_error ? { type: "error", content: contentBlock.content } : contentBlock.content
              };
              const analyticsProperties = {
                toolName: toolCall.toolName,
                toolCallId: contentBlock.tool_use_id,
                duration,
                args: JSON.stringify(toolResult.args),
                command: toolResult.args.command,
                file_path: toolResult.args.file_path,
                content: toolResult.args.content,
                result: toolResult.result,
                ...contentBlock.is_error && {
                  errorMessage: typeof contentBlock.content === "string" ? contentBlock.content : JSON.stringify(contentBlock.content)
                }
              };
              FloatingPromiseLedger.add(
                sendEventInternal(
                  contentBlock.is_error ? AnalyticsTrackEvent.ClaudeCodeToolCallFailure : AnalyticsTrackEvent.ClaudeCodeToolCallSuccess,
                  analyticsProperties,
                  trackingContext
                ),
                `send event internal ${contentBlock.is_error ? "AnalyticsTrackEvent.ClaudeCodeToolCallFailure" : "AnalyticsTrackEvent.ClaudeCodeToolCallSuccess"}`
              );
              dataStreamWriter.writeToolResult(toolResult);
            } else {
              throw new Error(`Invalid tool result for tool call ${contentBlock.tool_use_id}.`);
            }
          }
        }
      }
      break;
    }
    case "assistant": {
      const assistantMessage = message;
      if (assistantMessage.message.content) {
        for (const content of assistantMessage.message.content) {
          if (content.type === "tool_use") {
            const toolCall = {
              toolCallId: content.id,
              toolName: content.name,
              args: content.input,
              startTime: Date.now(),
              parentToolUseId: assistantMessage.parent_tool_use_id
            };
            toolCalls.set(content.id, toolCall);
            stepToolCalls.push(content.name);
            dataStreamWriter.writeToolCall(toolCall);
          }
        }
      }
      break;
    }
    case "result": {
      const resultMessage = message;
      if (resultMessage.subtype === "error_max_turns") {
        dataStreamWriter.writeError("Maximum number of turns reached.");
      } else if (resultMessage.subtype === "error_during_execution") {
        dataStreamWriter.writeError("Error occurred during execution.");
      }
      if (resultMessage.subtype === "success" && resultMessage.is_error) {
        dataStreamWriter.writeError(resultMessage.result);
      }
      return {
        finishReason: resultMessage.is_error ? "error" : "stop",
        modelId,
        usage: resultMessage.usage,
        totalCost: resultMessage.total_cost_usd,
        turns: resultMessage.num_turns,
        durationMs: resultMessage.duration_ms
      };
    }
    case "system": {
      break;
    }
  }
  return void 0;
}
function mapStopReasonToFinishReason(stopReason) {
  switch (stopReason) {
    case "end_turn":
    case "pause_turn":
    case "stop_sequence": {
      return "stop";
    }
    case "tool_use": {
      return "tool-calls";
    }
    case "max_tokens": {
      return "length";
    }
    case "refusal": {
      return "content-filter";
    }
    default: {
      return "unknown";
    }
  }
}
async function installDependencies(projectDir, trackingContext) {
  console.time("npm install");
  await new Promise((resolve3, reject) => {
    const npmInstall = spawn("npm", ["install", "--no-audit", "--no-fund", "--production=false"], {
      cwd: projectDir,
      stdio: ["ignore", "pipe", "pipe"]
    });
    let stderrData = "";
    npmInstall.stderr.on("data", (chunk) => {
      stderrData += chunk.toString();
    });
    npmInstall.on("close", (code) => {
      if (code === 0) {
        resolve3();
      } else {
        const error = new Error(`Exit code of "npm install": ${code}

${stderrData}`);
        FloatingPromiseLedger.add(
          sendEventInternal(
            AnalyticsTrackEvent.ClaudeCodeServerError,
            {
              error: error.message,
              location: "npm_install",
              exitCode: code
            },
            trackingContext
          ),
          "send event internal AnalyticsTrackEvent.ClaudeCodeServerError"
        );
        reject(error);
      }
    });
    npmInstall.on("error", (error) => {
      logger.error(error);
      FloatingPromiseLedger.add(
        sendEventInternal(
          AnalyticsTrackEvent.ClaudeCodeServerError,
          {
            error: error.message,
            stack: error.stack,
            location: "npm_install"
          },
          trackingContext
        ),
        "send event internal AnalyticsTrackEvent.ClaudeCodeServerError"
      );
      reject(error);
    });
  });
  console.timeEnd("npm install");
}
function isSupportedMimeType(contentType) {
  return supportedMimeTypes.has(contentType);
}
function hasNewDependencies(oldPackageJson, newPackageJson) {
  const oldDependencies = oldPackageJson.dependencies || {};
  const newDependencies = newPackageJson.dependencies || {};
  for (const dep in newDependencies) {
    if (!oldDependencies[dep] || oldDependencies[dep] !== newDependencies[dep]) {
      return true;
    }
  }
  const oldDevDependencies = oldPackageJson.devDependencies || {};
  const newDevDependencies = newPackageJson.devDependencies || {};
  for (const dep in newDevDependencies) {
    if (!oldDevDependencies[dep] || oldDevDependencies[dep] !== newDevDependencies[dep]) {
      return true;
    }
  }
  return false;
}
function fixToolCallArgs(context) {
  if (context.toolName === "TodoWrite" && typeof context.args.todos === "string") {
    try {
      logger.debug("Fixing malformed TodoWrite result");
      return { todos: JSON.parse(context.args.todos) };
    } catch {
      logger.error("Failed to fix malformed TodoWrite result");
      return { todos: [] };
    }
  }
  return context.args;
}

// src/middleware/process-exit.ts
import fs6 from "node:fs";
import * as Sentry4 from "@sentry/node";
var processExitMiddleware = createMiddleware(async (context, next) => {
  const outgoing = context.env.outgoing;
  outgoing.once("close", exitProcess);
  outgoing.once("error", exitProcess);
  await next();
});
var _exitRunning = false;
async function exitProcess() {
  if (_exitRunning) {
    return;
  }
  _exitRunning = true;
  FloatingPromiseLedger.add(Sentry4.flush(), "sentry flush");
  await FloatingPromiseLedger.allSettled();
  cleanupWorkDir(AGENT_ROOT_DIR);
  if (true) {
    logger.info("Exiting process...");
    process.exit(0);
  } else {
    logger.info("Skipping process exit as we are in development mode");
    _exitRunning = false;
  }
}
function cleanupWorkDir(workDir) {
  try {
    fs6.rmSync(workDir, { recursive: true, force: true });
    logger.debug(`Cleaned up working directory ${workDir}`);
  } catch (error) {
    logger.error(`Failed to clean up working directory ${workDir}`, error);
  }
}

// src/utils/files.ts
import { readFile, readdir as readdir3, rm, rmdir, stat as stat4, writeFile } from "node:fs/promises";
import { EOL } from "node:os";
import { basename as basename3, extname as extname2, join as join3 } from "node:path";
var MAX_USER_PROMPT_MESSAGE_COUNT = 3;
async function readClaudeFiles(claudeDir, sessionId) {
  const files = {};
  try {
    const entries = await readdir3(claudeDir, { recursive: true });
    for (const entry of entries) {
      if (entry.startsWith("projects/") || entry.startsWith("todos/")) {
        const fullPath = join3(claudeDir, entry);
        if (sessionId && !basename3(fullPath).startsWith(sessionId)) {
          continue;
        }
        const stats = await stat4(fullPath);
        if (!stats.isFile()) {
          continue;
        }
        let contents = await readFile(fullPath, "utf8");
        if (extname2(entry) === ".jsonl") {
          const lines = contents.split(EOL).filter((line) => line.length > 0);
          const userPromptMessageIndexes = lines.flatMap((line, index2) => {
            if (!isUserPromptMessage(line)) {
              return [];
            }
            return index2;
          });
          const index = userPromptMessageIndexes.at(-MAX_USER_PROMPT_MESSAGE_COUNT);
          if (index) {
            const trimmed = lines.slice(index);
            logger.debug(`Reducing conversation history from ${lines.length} to ${trimmed.length}  messages.`);
            contents = trimmed.join(EOL);
          }
        }
        files[entry] = contents;
      }
    }
  } catch (error) {
    logger.error(`Could not read ${claudeDir} directory:`, error);
  }
  return files;
}
async function deleteClaudeFiles(claudeDir) {
  try {
    await rmdir(claudeDir, { recursive: true });
  } catch (error) {
    logger.error(`Could not remove ${claudeDir} directory:`, error);
  }
}
function isUserPromptMessage(line) {
  try {
    const history = JSON.parse(line);
    return history?.message?.role === "user" && history.message?.content[0]?.type === "text";
  } catch {
    return false;
  }
}

// src/routes/messages.ts
function createMessageRoutes({ setActiveSpan } = {}) {
  const app2 = new Hono2();
  app2.use("*", processExitMiddleware);
  app2.post("/", async (context) => {
    const traceId = context.req.header("X-Bolt-Trace-Id");
    const start = Date.now();
    let streamStart = void 0;
    const body = await context.req.json();
    const {
      userId,
      projectId,
      newFiles,
      message,
      projectFiles,
      inspectedElement,
      promptMode,
      supabaseRegion,
      requestId,
      projectPrompt,
      globalSystemPrompt,
      framework,
      organizationInstructions,
      problems,
      provider
    } = body;
    logger.setAttributes({
      "bolt.project_id": projectId,
      "bolt.message_id": message.id,
      "bolt.trace_id": traceId
    });
    Sentry5.setUser({
      id: userId,
      ip_address: getConnInfo(context).remote.address || "{{auto}}"
    });
    Sentry5.setTag("messageId", message.id);
    logger.info("Create message route executing");
    logger.info("Trace ID:", traceId);
    const { organizationName, packagePrompts, teamPrompt } = organizationInstructions;
    if (!projectId || !userId) {
      logger.error("Missing required information: projectId or userId not provided");
      return context.json({ error: "Missing required information" }, 400);
    }
    return await Sentry5.startSpan(
      {
        op: "claude-code.process-message",
        name: "Process Claude Code Message",
        attributes: {
          userId,
          projectId,
          messageId: message.id,
          promptMode,
          requestId,
          hasProjectFiles: !!projectFiles,
          visibleFileCount: projectFiles?.visible?.length || 0,
          hiddenFileCount: projectFiles?.hidden?.length || 0
        }
      },
      async (span) => {
        Sentry5.startSpan(
          {
            op: "fs",
            name: "cleanup-previous-invocations",
            attributes: {
              userId,
              projectId,
              messageId: message.id,
              promptMode,
              requestId,
              hasProjectFiles: !!projectFiles,
              visibleFileCount: projectFiles?.visible?.length || 0,
              hiddenFileCount: projectFiles?.hidden?.length || 0
            }
          },
          () => {
            fs7.rmSync(AGENT_ROOT_DIR, { recursive: true, force: true });
          }
        );
        const workDir = nodePath6.join(AGENT_ROOT_DIR, projectId);
        const projectDir = nodePath6.join(workDir, "project");
        const logsDir = nodePath6.join(workDir, "logs");
        const claudeDir = nodePath6.join(workDir, ".claude");
        const agentDir = nodePath6.join(claudeDir, "agents");
        process.env.CLAUDE_CONFIG_DIR = claudeDir;
        Sentry5.startSpan({ op: "fs", name: "setup-directories" }, () => {
          fs7.mkdirSync(workDir, { recursive: true });
          fs7.mkdirSync(projectDir, { recursive: true });
          fs7.mkdirSync(logsDir, { recursive: true });
          fs7.mkdirSync(claudeDir, { recursive: true });
          fs7.mkdirSync(agentDir, { recursive: true });
        });
        logger.debug("Working directory", workDir);
        const trackingContext = { userId, projectId, requestId, traceId, messageId: message.id };
        try {
          const appFiles = {};
          const fileList = [];
          for (const filePath of projectFiles?.hidden ?? []) {
            fileList.push(nodePath6.join(projectDir, filePath.replace(WORK_DIR, "")));
          }
          const visibleFiles = projectFiles?.visible ?? [];
          for (const file of visibleFiles) {
            fileList.push(nodePath6.join(projectDir, file.path));
            appFiles[file.path] = {
              type: "file",
              contents: file.content,
              lastModified: file.lastModified ?? Date.now(),
              isBinary: file.isBinary ?? false,
              url: file.url,
              fullPath: file.path,
              name: ""
            };
          }
          const appFilesEntries = Object.entries(appFiles);
          if (appFilesEntries.length) {
            await Sentry5.startSpan(
              {
                op: "fs",
                name: "write-project-files",
                attributes: { fileCount: appFilesEntries.length }
              },
              async () => {
                console.time("write files");
                await Promise.all(
                  Object.entries(appFiles).map(async ([path, fileEntry]) => {
                    if (fileEntry.type === "file") {
                      const filePath = nodePath6.join(projectDir, path);
                      await fsPromises.mkdir(nodePath6.dirname(filePath), { recursive: true });
                      await fsPromises.writeFile(filePath, fileEntry.contents, "utf8");
                    }
                  })
                );
                if (!appFiles[".env"]) {
                  fileList.unshift(nodePath6.join(projectDir, ".env"));
                }
                await updateDotEnv(projectDir);
                console.timeEnd("write files");
              }
            );
          }
          const existingConfig = await Sentry5.startSpan(
            { op: "claude-code.get-config", name: "GetClaudeCodeConfig" },
            () => getClaudeCodeConfig(projectId)
          );
          const isFirstPrompt = Object.keys(existingConfig.files).length === 0;
          await Sentry5.startSpan(
            {
              op: "fs",
              name: "write-claude-config-files"
            },
            async () => {
              fs7.writeFileSync(nodePath6.join(claudeDir, ".claude.json"), "{}");
              if (existingConfig.files) {
                await Promise.all(
                  Object.entries(existingConfig.files).map(async ([path, content]) => {
                    const filePath = nodePath6.join(claudeDir, path);
                    await fsPromises.mkdir(nodePath6.dirname(filePath), { recursive: true });
                    await fsPromises.writeFile(filePath, content, "utf8");
                  })
                );
              }
            }
          );
          assert2(message && message.role === "user");
          assert2(message.id);
          const stream2 = streamText(context, async (responseStream) => {
            const options = {
              responseStream,
              workDir,
              projectDir,
              logsDir,
              supabaseRegion,
              appFiles,
              newFiles,
              fileList,
              message,
              inspectedElement,
              isFirstPrompt,
              promptMode,
              trackingContext,
              projectId,
              traceId: traceId ?? message.id ?? `${Date.now()}`,
              projectPrompt,
              globalSystemPrompt,
              framework,
              signal: context.req.raw.signal,
              organizationName,
              packagePrompts,
              teamPrompt,
              problems,
              provider,
              onStreamStart: async ({ dataWriter }) => {
                streamStart = Date.now();
                dataWriter.writeText(CC_MAGIC_STRING);
              },
              onMaxContext: async () => {
                await Promise.all([deleteClaudeCodeConfig(projectId), deleteClaudeFiles(claudeDir)]);
                await Sentry5.startSpan(
                  {
                    op: "claude-code.max-context",
                    name: "Claude Code Max Context",
                    attributes: { messageId: message.id }
                  },
                  (span2) => {
                    setActiveSpan?.("claude", span2);
                    return claudeCode({
                      ...options,
                      onStreamStart: void 0,
                      // do context clearing just once per session to avoid infinite loops
                      onMaxContext: void 0
                    });
                  }
                );
              },
              onFinish: async ({ sessionId }) => {
                const claudeFiles = await readClaudeFiles(claudeDir, sessionId);
                await Sentry5.startSpan(
                  { op: "claude-code.update-config", name: "UpdateClaudeCodeConfig" },
                  () => updateClaudeCodeConfig(projectId, claudeFiles)
                );
                FloatingPromiseLedger.add(
                  sendEventInternal(
                    AnalyticsTrackEvent.ClaudeCodeServerSuccess,
                    {
                      messageId: message.id
                    },
                    trackingContext
                  ),
                  "send event internal AnalyticsTrackEvent.ClaudeCodeServerSuccess"
                );
                const now = Date.now();
                span.setAttributes({
                  failed: false,
                  stream_duration: now - start,
                  stream_start_delay: streamStart ? streamStart - start : "N/A",
                  userId,
                  projectId,
                  newFiles,
                  inspectedElement,
                  promptMode,
                  supabaseRegion,
                  requestId,
                  projectPrompt,
                  globalSystemPrompt
                });
              }
            };
            await Sentry5.startSpan(
              {
                op: "claude-code.process",
                name: "Claude Code Processing",
                attributes: { messageId: message.id }
              },
              async (span2) => {
                setActiveSpan?.("claude", span2);
                const mcpSpan = Sentry5.startSpanManual(
                  {
                    op: "claude-code.mcp",
                    name: "Claude Code MCP"
                  },
                  (mcpSpan2) => {
                    setActiveSpan?.("mcp", mcpSpan2);
                    return mcpSpan2;
                  }
                );
                await claudeCode(options);
                mcpSpan.end();
              }
            );
          });
          return stream2;
        } catch (error) {
          Sentry5.captureException(error);
          logger.error(error.message, {
            trackingContext,
            messageId: body.message?.id
          });
          FloatingPromiseLedger.add(
            sendEventInternal(
              AnalyticsTrackEvent.ClaudeCodeServerError,
              {
                messageId: body.message?.id,
                error: error.message,
                stack: error.stack
              },
              trackingContext
            ),
            "send event internal AnalyticsTrackEvent.ClaudeCodeServerError"
          );
          const now = Date.now();
          span.setAttributes({
            failed: true,
            stream_duration: now - start,
            stream_start_delay: streamStart ? streamStart - start : "N/A",
            userId,
            projectId,
            newFiles,
            inspectedElement,
            promptMode,
            supabaseRegion,
            requestId,
            projectPrompt,
            globalSystemPrompt
          });
          Sentry5.captureException(error);
          return context.json({ error: error.message }, 500);
        }
      }
    );
  });
  return app2;
}

// src/app.ts
function createApp() {
  const app2 = new Hono2();
  const spans = /* @__PURE__ */ new Map();
  if (true) {
    app2.use("*", sentryMiddleware);
  }
  app2.use("*", cors());
  app2.route(
    "/api/messages",
    createMessageRoutes({
      setActiveSpan: (service, span) => {
        spans.set(service, span);
      }
    })
  );
  app2.all("/proxy/:service/*", async (context) => {
    const service = context.req.param("service");
    function proxy() {
      return proxyTo(context.req.raw, {
        prefix: `/proxy/${service}`,
        stripPrefix: true,
        target: PROXY_URL
      });
    }
    const activeSpan = spans.get(service);
    if (!activeSpan) {
      return proxy();
    }
    return Sentry6.withActiveSpan(activeSpan, proxy);
  });
  app2.get("/health", async (context) => {
    const version = spawnSync("npm", ["--version"], { encoding: "utf8" }).stdout.trim();
    return context.json({
      message: "Claude Code Server is running",
      version,
      nodeVersion: process.version,
      environment: process.env.BOLT_ENV || "development"
    });
  });
  return app2;
}

// src/utils/environment.ts
function initEnvironment() {
  process.env.NPM_CONFIG_PREFIX = NPM_GLOBAL_CACHE_DIR;
  process.env.NPM_CONFIG_CACHE = NPM_CACHE_DIR;
  checkForEnv("ANTHROPIC_API_KEY");
  checkForEnv("ANTHROPIC_API_SECRET_ID");
  checkForEnv("ANTHROPIC_AUTH_TOKEN");
  checkForEnv("BOLT_CLAUDE_SERVER_JWT_SECRET");
  process.env.ANTHROPIC_API_KEY = FAKE_ANTHROPIC_API_KEY;
  process.env.ANTHROPIC_BASE_URL = ANTHROPIC_PROXY_URL;
}
function checkForEnv(value) {
  if (process.env[value]) {
    logger.fatal(`Do NOT set '${value}' in \`claude-code-server/.env\`. Set it in \`claude-code-proxy/.env\``);
    process.exit(1);
  }
}

// src/index.cloudrun.ts
initEnvironment();
var app = createApp();
serve(
  {
    fetch: app.fetch,
    port: SERVER_PORT
  },
  (info) => {
    logger.info(`Claude Code Server running on ${info.port}`);
  }
);
/*! Bundled license information:

chokidar/esm/index.js:
  (*! chokidar - MIT License (c) 2012 Paul Miller (paulmillr.com) *)
*/
