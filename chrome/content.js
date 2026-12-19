"use strict";
(() => {
  console.log("%c[QSeal] content.js build PATCH-2026-08-21-e \u2014 charg\xE9", "color:#2563eb;font-weight:bold");
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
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

  // node_modules/webextension-polyfill/dist/browser-polyfill.js
  var require_browser_polyfill = __commonJS({
    "node_modules/webextension-polyfill/dist/browser-polyfill.js"(exports, module) {
      (function(global, factory) {
        if (typeof define === "function" && define.amd) {
          define("webextension-polyfill", ["module"], factory);
        } else if (typeof exports !== "undefined") {
          factory(module);
        } else {
          var mod = {
            exports: {}
          };
          factory(mod);
          global.browser = mod.exports;
        }
      })(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : exports, function(module2) {
        "use strict";
        if (!(globalThis.chrome && globalThis.chrome.runtime && globalThis.chrome.runtime.id)) {
          throw new Error("This script should only be loaded in a browser extension.");
        }
        if (!(globalThis.browser && globalThis.browser.runtime && globalThis.browser.runtime.id)) {
          const CHROME_SEND_MESSAGE_CALLBACK_NO_RESPONSE_MESSAGE = "The message port closed before a response was received.";
          const wrapAPIs = (extensionAPIs) => {
            const apiMetadata = {
              "alarms": {
                "clear": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "clearAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "get": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "bookmarks": {
                "create": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getChildren": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getRecent": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getSubTree": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getTree": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "move": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeTree": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "search": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              },
              "browserAction": {
                "disable": {
                  "minArgs": 0,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "enable": {
                  "minArgs": 0,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "getBadgeBackgroundColor": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getBadgeText": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getPopup": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getTitle": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "openPopup": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "setBadgeBackgroundColor": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setBadgeText": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setIcon": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "setPopup": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setTitle": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                }
              },
              "browsingData": {
                "remove": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "removeCache": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeCookies": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeDownloads": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeFormData": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeHistory": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeLocalStorage": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removePasswords": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removePluginData": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "settings": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "commands": {
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "contextMenus": {
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              },
              "cookies": {
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAllCookieStores": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "set": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "devtools": {
                "inspectedWindow": {
                  "eval": {
                    "minArgs": 1,
                    "maxArgs": 2,
                    "singleCallbackArg": false
                  }
                },
                "panels": {
                  "create": {
                    "minArgs": 3,
                    "maxArgs": 3,
                    "singleCallbackArg": true
                  },
                  "elements": {
                    "createSidebarPane": {
                      "minArgs": 1,
                      "maxArgs": 1
                    }
                  }
                }
              },
              "downloads": {
                "cancel": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "download": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "erase": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getFileIcon": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "open": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "pause": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeFile": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "resume": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "search": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "show": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                }
              },
              "extension": {
                "isAllowedFileSchemeAccess": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "isAllowedIncognitoAccess": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "history": {
                "addUrl": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "deleteAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "deleteRange": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "deleteUrl": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getVisits": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "search": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "i18n": {
                "detectLanguage": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAcceptLanguages": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "identity": {
                "launchWebAuthFlow": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "idle": {
                "queryState": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "management": {
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getSelf": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "setEnabled": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "uninstallSelf": {
                  "minArgs": 0,
                  "maxArgs": 1
                }
              },
              "notifications": {
                "clear": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "create": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getPermissionLevel": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              },
              "pageAction": {
                "getPopup": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getTitle": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "hide": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setIcon": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "setPopup": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "setTitle": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                },
                "show": {
                  "minArgs": 1,
                  "maxArgs": 1,
                  "fallbackToNoCallback": true
                }
              },
              "permissions": {
                "contains": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "request": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "runtime": {
                "getBackgroundPage": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getPlatformInfo": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "openOptionsPage": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "requestUpdateCheck": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "sendMessage": {
                  "minArgs": 1,
                  "maxArgs": 3
                },
                "sendNativeMessage": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "setUninstallURL": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "sessions": {
                "getDevices": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getRecentlyClosed": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "restore": {
                  "minArgs": 0,
                  "maxArgs": 1
                }
              },
              "storage": {
                "local": {
                  "clear": {
                    "minArgs": 0,
                    "maxArgs": 0
                  },
                  "get": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "getBytesInUse": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "remove": {
                    "minArgs": 1,
                    "maxArgs": 1
                  },
                  "set": {
                    "minArgs": 1,
                    "maxArgs": 1
                  }
                },
                "managed": {
                  "get": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "getBytesInUse": {
                    "minArgs": 0,
                    "maxArgs": 1
                  }
                },
                "sync": {
                  "clear": {
                    "minArgs": 0,
                    "maxArgs": 0
                  },
                  "get": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "getBytesInUse": {
                    "minArgs": 0,
                    "maxArgs": 1
                  },
                  "remove": {
                    "minArgs": 1,
                    "maxArgs": 1
                  },
                  "set": {
                    "minArgs": 1,
                    "maxArgs": 1
                  }
                }
              },
              "tabs": {
                "captureVisibleTab": {
                  "minArgs": 0,
                  "maxArgs": 2
                },
                "create": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "detectLanguage": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "discard": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "duplicate": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "executeScript": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "get": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getCurrent": {
                  "minArgs": 0,
                  "maxArgs": 0
                },
                "getZoom": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getZoomSettings": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "goBack": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "goForward": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "highlight": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "insertCSS": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "move": {
                  "minArgs": 2,
                  "maxArgs": 2
                },
                "query": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "reload": {
                  "minArgs": 0,
                  "maxArgs": 2
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "removeCSS": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "sendMessage": {
                  "minArgs": 2,
                  "maxArgs": 3
                },
                "setZoom": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "setZoomSettings": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "update": {
                  "minArgs": 1,
                  "maxArgs": 2
                }
              },
              "topSites": {
                "get": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "webNavigation": {
                "getAllFrames": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "getFrame": {
                  "minArgs": 1,
                  "maxArgs": 1
                }
              },
              "webRequest": {
                "handlerBehaviorChanged": {
                  "minArgs": 0,
                  "maxArgs": 0
                }
              },
              "windows": {
                "create": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "get": {
                  "minArgs": 1,
                  "maxArgs": 2
                },
                "getAll": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getCurrent": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "getLastFocused": {
                  "minArgs": 0,
                  "maxArgs": 1
                },
                "remove": {
                  "minArgs": 1,
                  "maxArgs": 1
                },
                "update": {
                  "minArgs": 2,
                  "maxArgs": 2
                }
              }
            };
            if (Object.keys(apiMetadata).length === 0) {
              throw new Error("api-metadata.json has not been included in browser-polyfill");
            }
            class DefaultWeakMap extends WeakMap {
              constructor(createItem, items = void 0) {
                super(items);
                this.createItem = createItem;
              }
              get(key) {
                if (!this.has(key)) {
                  this.set(key, this.createItem(key));
                }
                return super.get(key);
              }
            }
            const isThenable = (value) => {
              return value && typeof value === "object" && typeof value.then === "function";
            };
            const makeCallback = (promise, metadata) => {
              return (...callbackArgs) => {
                if (extensionAPIs.runtime.lastError) {
                  promise.reject(new Error(extensionAPIs.runtime.lastError.message));
                } else if (metadata.singleCallbackArg || callbackArgs.length <= 1 && metadata.singleCallbackArg !== false) {
                  promise.resolve(callbackArgs[0]);
                } else {
                  promise.resolve(callbackArgs);
                }
              };
            };
            const pluralizeArguments = (numArgs) => numArgs == 1 ? "argument" : "arguments";
            const wrapAsyncFunction = (name, metadata) => {
              return function asyncFunctionWrapper(target, ...args) {
                if (args.length < metadata.minArgs) {
                  throw new Error(`Expected at least ${metadata.minArgs} ${pluralizeArguments(metadata.minArgs)} for ${name}(), got ${args.length}`);
                }
                if (args.length > metadata.maxArgs) {
                  throw new Error(`Expected at most ${metadata.maxArgs} ${pluralizeArguments(metadata.maxArgs)} for ${name}(), got ${args.length}`);
                }
                return new Promise((resolve, reject) => {
                  if (metadata.fallbackToNoCallback) {
                    try {
                      target[name](...args, makeCallback({
                        resolve,
                        reject
                      }, metadata));
                    } catch (cbError) {
                      console.warn(`${name} API method doesn't seem to support the callback parameter, falling back to call it without a callback: `, cbError);
                      target[name](...args);
                      metadata.fallbackToNoCallback = false;
                      metadata.noCallback = true;
                      resolve();
                    }
                  } else if (metadata.noCallback) {
                    target[name](...args);
                    resolve();
                  } else {
                    target[name](...args, makeCallback({
                      resolve,
                      reject
                    }, metadata));
                  }
                });
              };
            };
            const wrapMethod = (target, method, wrapper) => {
              return new Proxy(method, {
                apply(targetMethod, thisObj, args) {
                  return wrapper.call(thisObj, target, ...args);
                }
              });
            };
            let hasOwnProperty = Function.call.bind(Object.prototype.hasOwnProperty);
            const wrapObject = (target, wrappers = {}, metadata = {}) => {
              let cache = /* @__PURE__ */ Object.create(null);
              let handlers = {
                has(proxyTarget2, prop) {
                  return prop in target || prop in cache;
                },
                get(proxyTarget2, prop, receiver) {
                  if (prop in cache) {
                    return cache[prop];
                  }
                  if (!(prop in target)) {
                    return void 0;
                  }
                  let value = target[prop];
                  if (typeof value === "function") {
                    if (typeof wrappers[prop] === "function") {
                      value = wrapMethod(target, target[prop], wrappers[prop]);
                    } else if (hasOwnProperty(metadata, prop)) {
                      let wrapper = wrapAsyncFunction(prop, metadata[prop]);
                      value = wrapMethod(target, target[prop], wrapper);
                    } else {
                      value = value.bind(target);
                    }
                  } else if (typeof value === "object" && value !== null && (hasOwnProperty(wrappers, prop) || hasOwnProperty(metadata, prop))) {
                    value = wrapObject(value, wrappers[prop], metadata[prop]);
                  } else if (hasOwnProperty(metadata, "*")) {
                    value = wrapObject(value, wrappers[prop], metadata["*"]);
                  } else {
                    Object.defineProperty(cache, prop, {
                      configurable: true,
                      enumerable: true,
                      get() {
                        return target[prop];
                      },
                      set(value2) {
                        target[prop] = value2;
                      }
                    });
                    return value;
                  }
                  cache[prop] = value;
                  return value;
                },
                set(proxyTarget2, prop, value, receiver) {
                  if (prop in cache) {
                    cache[prop] = value;
                  } else {
                    target[prop] = value;
                  }
                  return true;
                },
                defineProperty(proxyTarget2, prop, desc) {
                  return Reflect.defineProperty(cache, prop, desc);
                },
                deleteProperty(proxyTarget2, prop) {
                  return Reflect.deleteProperty(cache, prop);
                }
              };
              let proxyTarget = Object.create(target);
              return new Proxy(proxyTarget, handlers);
            };
            const wrapEvent = (wrapperMap) => ({
              addListener(target, listener, ...args) {
                target.addListener(wrapperMap.get(listener), ...args);
              },
              hasListener(target, listener) {
                return target.hasListener(wrapperMap.get(listener));
              },
              removeListener(target, listener) {
                target.removeListener(wrapperMap.get(listener));
              }
            });
            const onRequestFinishedWrappers = new DefaultWeakMap((listener) => {
              if (typeof listener !== "function") {
                return listener;
              }
              return function onRequestFinished(req) {
                const wrappedReq = wrapObject(req, {}, {
                  getContent: {
                    minArgs: 0,
                    maxArgs: 0
                  }
                });
                listener(wrappedReq);
              };
            });
            const onMessageWrappers = new DefaultWeakMap((listener) => {
              if (typeof listener !== "function") {
                return listener;
              }
              return function onMessage(message, sender, sendResponse) {
                let didCallSendResponse = false;
                let wrappedSendResponse;
                let sendResponsePromise = new Promise((resolve) => {
                  wrappedSendResponse = function(response) {
                    didCallSendResponse = true;
                    resolve(response);
                  };
                });
                let result;
                try {
                  result = listener(message, sender, wrappedSendResponse);
                } catch (err) {
                  result = Promise.reject(err);
                }
                const isResultThenable = result !== true && isThenable(result);
                if (result !== true && !isResultThenable && !didCallSendResponse) {
                  return false;
                }
                const sendPromisedResult = (promise) => {
                  promise.then((msg) => {
                    sendResponse(msg);
                  }, (error) => {
                    let message2;
                    if (error && (error instanceof Error || typeof error.message === "string")) {
                      message2 = error.message;
                    } else {
                      message2 = "An unexpected error occurred";
                    }
                    sendResponse({
                      __mozWebExtensionPolyfillReject__: true,
                      message: message2
                    });
                  }).catch((err) => {
                    console.error("Failed to send onMessage rejected reply", err);
                  });
                };
                if (isResultThenable) {
                  sendPromisedResult(result);
                } else {
                  sendPromisedResult(sendResponsePromise);
                }
                return true;
              };
            });
            const wrappedSendMessageCallback = ({
              reject,
              resolve
            }, reply) => {
              if (extensionAPIs.runtime.lastError) {
                if (extensionAPIs.runtime.lastError.message === CHROME_SEND_MESSAGE_CALLBACK_NO_RESPONSE_MESSAGE) {
                  resolve();
                } else {
                  reject(new Error(extensionAPIs.runtime.lastError.message));
                }
              } else if (reply && reply.__mozWebExtensionPolyfillReject__) {
                reject(new Error(reply.message));
              } else {
                resolve(reply);
              }
            };
            const wrappedSendMessage = (name, metadata, apiNamespaceObj, ...args) => {
              if (args.length < metadata.minArgs) {
                throw new Error(`Expected at least ${metadata.minArgs} ${pluralizeArguments(metadata.minArgs)} for ${name}(), got ${args.length}`);
              }
              if (args.length > metadata.maxArgs) {
                throw new Error(`Expected at most ${metadata.maxArgs} ${pluralizeArguments(metadata.maxArgs)} for ${name}(), got ${args.length}`);
              }
              return new Promise((resolve, reject) => {
                const wrappedCb = wrappedSendMessageCallback.bind(null, {
                  resolve,
                  reject
                });
                args.push(wrappedCb);
                apiNamespaceObj.sendMessage(...args);
              });
            };
            const staticWrappers = {
              devtools: {
                network: {
                  onRequestFinished: wrapEvent(onRequestFinishedWrappers)
                }
              },
              runtime: {
                onMessage: wrapEvent(onMessageWrappers),
                onMessageExternal: wrapEvent(onMessageWrappers),
                sendMessage: wrappedSendMessage.bind(null, "sendMessage", {
                  minArgs: 1,
                  maxArgs: 3
                })
              },
              tabs: {
                sendMessage: wrappedSendMessage.bind(null, "sendMessage", {
                  minArgs: 2,
                  maxArgs: 3
                })
              }
            };
            const settingMetadata = {
              clear: {
                minArgs: 1,
                maxArgs: 1
              },
              get: {
                minArgs: 1,
                maxArgs: 1
              },
              set: {
                minArgs: 1,
                maxArgs: 1
              }
            };
            apiMetadata.privacy = {
              network: {
                "*": settingMetadata
              },
              services: {
                "*": settingMetadata
              },
              websites: {
                "*": settingMetadata
              }
            };
            return wrapObject(extensionAPIs, staticWrappers, apiMetadata);
          };
          module2.exports = wrapAPIs(chrome);
        } else {
          module2.exports = globalThis.browser;
        }
      });
    }
  });

  // src/crypto/stealth.ts
  var ALPHABET = [
    "\u200B",
    "\u200C",
    "\u200D",
    "\u2060",
    // [0-3]  Zero-width (ZWSP, ZWNJ, ZWJ, WJ)
    "\u2061",
    "\u2062",
    "\u2063",
    "\u2064",
    // [4-7]  Opérateurs math invisibles
    "\uFE00",
    "\uFE01",
    "\uFE02",
    "\uFE03",
    // [8-11] VS1-VS4
    "\uFE04",
    "\uFE05",
    "\uFE06",
    "\uFE07",
    // [12-15] VS5-VS8
    "\uFE08",
    "\uFE09",
    "\uFE0A",
    "\uFE0B",
    // [16-19] VS9-VS12
    "\uFE0C",
    "\uFE0D",
    "\uFE0E",
    "\uFE0F",
    // [20-23] VS13-VS16
    "\u034F",
    // [24]   Combining Grapheme Joiner
    "\uFEFF",
    // [25]   BOM / Zero Width No-Break Space
    "\u180B",
    "\u180C",
    "\u180D",
    // [26-28] Mongolian Free Variation Selectors 1-3
    "\uFFF9",
    "\uFFFA",
    "\uFFFB"
    // [29-31] Interlinear Annotation chars
  ];
  var CHUNK_MAGIC = [81, 83, 4];
  function containsInvisiblePayload(text) {
    for (const ch of ALPHABET) if (text.includes(ch)) return true;
    return false;
  }
  var CHUNK_HEADER_LEN = CHUNK_MAGIC.length + 1 + 1 + 1 + 1;
  var CHUNK_CHECKSUM_LEN = 2;
  var CHUNK_OVERHEAD_BYTES = CHUNK_HEADER_LEN + CHUNK_CHECKSUM_LEN;
  var VS_SUPPLEMENT_BASE = 917760;
  var ALPHA256 = [
    ...ALPHABET,
    ...Array.from({ length: 224 }, (_, i) => String.fromCodePoint(VS_SUPPLEMENT_BASE + i))
  ];

  // src/crypto/pqcrypto.ts
  var enc = new TextEncoder();
  var dec = new TextDecoder();
  var BLOCK_RE = /-----BEGIN QSEAL (PUBLIC KEY|KEY|MESSAGE|MSG|SIGNED)-----[\s\S]*?-----END QSEAL \1-----/g;
  function scanForBlocks(text) {
    const out = [];
    let m;
    BLOCK_RE.lastIndex = 0;
    while (m = BLOCK_RE.exec(text)) {
      const tag = m[1];
      const kind = tag === "PUBLIC KEY" || tag === "KEY" ? "public-key" : tag === "MESSAGE" || tag === "MSG" ? "message" : "signed";
      out.push({ kind, raw: m[0], start: m.index, end: m.index + m[0].length });
    }
    return out;
  }
  function scanForSessionBlocks(text) {
    const re = /-----BEGIN QSEAL SESSION MSG-----[\s\S]*?-----END QSEAL SESSION MSG-----/g;
    const out = [];
    let m;
    while (m = re.exec(text)) {
      out.push({ kind: "message", raw: m[0], start: m.index, end: m.index + m[0].length });
    }
    return out;
  }
  function scanForSessionSignedBlocks(text) {
    const re = /-----BEGIN QSEAL SIGNED SESSION-----[\s\S]*?-----END QSEAL SIGNED SESSION-----/g;
    const out = [];
    let m;
    while (m = re.exec(text)) {
      out.push({ kind: "signed", raw: m[0], start: m.index, end: m.index + m[0].length });
    }
    return out;
  }

  // src/lib/messaging.ts
  var import_webextension_polyfill = __toESM(require_browser_polyfill(), 1);
  async function send(req) {
    try {
      return await import_webextension_polyfill.default.runtime.sendMessage(req);
    } catch (e) {
      return { ok: false, error: e.message ?? String(e) };
    }
  }
  var getSummary = () => send({ type: "get-summary" });

  // src/content/icons.ts
  var PADLOCK_BODY = "M4 7V5.5a4 4 0 1 1 8 0V7";
  var PADLOCK_SHACKLE_OPEN = "M4 7V5.5a4 4 0 1 1 7.8-1.2";
  function svg(inner, color) {
    return `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block">${inner.replace(/currentColor/g, color)}</svg>`;
  }
  var ICONS = {
    valid: {
      bg: "#16a34a",
      ring: "#15803d",
      html: svg(`<path d="${PADLOCK_BODY}" stroke="currentColor" stroke-width="1.4"/><rect x="2.5" y="7" width="11" height="7" rx="1.6" fill="currentColor"/><path d="M5.5 10.4l1.6 1.6 3.2-3.4" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`, "#ffffff")
    },
    invalid: {
      bg: "#dc2626",
      ring: "#b91c1c",
      html: svg(`<path d="${PADLOCK_BODY}" stroke="currentColor" stroke-width="1.4"/><rect x="2.5" y="7" width="11" height="7" rx="1.6" fill="currentColor"/><path d="M6 9.3l4 3.4M10 9.3l-4 3.4" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>`, "#ffffff")
    },
    unknown: {
      bg: "#6b7280",
      ring: "#4b5563",
      html: svg(`<path d="${PADLOCK_BODY}" stroke="currentColor" stroke-width="1.4"/><rect x="2.5" y="7" width="11" height="7" rx="1.6" fill="currentColor"/><text x="8" y="12.3" font-size="6.5" font-family="system-ui,sans-serif" text-anchor="middle" fill="#fff">?</text>`, "#ffffff")
    },
    locked: {
      bg: "#ea580c",
      ring: "#c2410c",
      html: svg(`<path d="${PADLOCK_BODY}" stroke="currentColor" stroke-width="1.4"/><rect x="2.5" y="7" width="11" height="7" rx="1.6" fill="currentColor"/><circle cx="8" cy="10.2" r="1" fill="#fff"/><rect x="7.55" y="10.2" width="0.9" height="2" fill="#fff"/>`, "#ffffff")
    },
    unlocked: {
      bg: "#16a34a",
      ring: "#15803d",
      html: svg(`<path d="${PADLOCK_SHACKLE_OPEN}" stroke="currentColor" stroke-width="1.4"/><rect x="2.5" y="7" width="11" height="7" rx="1.6" fill="currentColor"/><circle cx="8" cy="10.2" r="1" fill="#fff"/><rect x="7.55" y="10.2" width="0.9" height="2" fill="#fff"/>`, "#ffffff")
    },
    key: {
      bg: "#2563eb",
      ring: "#1d4ed8",
      html: svg(`<circle cx="5.5" cy="9.5" r="2.4" stroke="currentColor" stroke-width="1.3"/><path d="M7.3 7.7L13 2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><path d="M10.5 4.8l1.7 1.7M12.2 3.1l1.7 1.7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>`, "#ffffff")
    }
  };
  function iconSvgHtml(state) {
    return ICONS[state].html;
  }
  function iconBg(state) {
    return ICONS[state].bg;
  }
  function iconRing(state) {
    return ICONS[state].ring;
  }

  // src/lib/theme.ts
  var import_webextension_polyfill2 = __toESM(require_browser_polyfill(), 1);
  var STORAGE_KEY = "qseal-theme";
  var currentMode = "auto";
  var resolved = "dark";
  function prefersDarkOS() {
    try {
      return typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return true;
    }
  }
  function parseRgb(c) {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split(",").map((s) => parseFloat(s.trim()));
    if (parts.some((n) => Number.isNaN(n))) return null;
    return { r: parts[0] ?? 0, g: parts[1] ?? 0, b: parts[2] ?? 0, a: parts.length > 3 ? parts[3] : 1 };
  }
  function detectPageIsDark() {
    try {
      const candidates = [document.body, document.documentElement].filter(Boolean);
      for (const node of candidates) {
        const bg = getComputedStyle(node).backgroundColor;
        const c = parseRgb(bg);
        if (c && c.a > 0.5) {
          const luminance = (0.299 * c.r + 0.587 * c.g + 0.114 * c.b) / 255;
          return luminance < 0.5;
        }
      }
    } catch {
    }
    return prefersDarkOS();
  }
  function resolveTheme(mode, context) {
    if (mode === "light" || mode === "dark") return mode;
    return context === "page" ? detectPageIsDark() ? "dark" : "light" : prefersDarkOS() ? "dark" : "light";
  }
  async function initTheme(context) {
    try {
      let stored;
      try {
        const s = await import_webextension_polyfill2.default.storage.sync.get(STORAGE_KEY);
        stored = s[STORAGE_KEY];
      } catch {
      }
      if (!stored) {
        const l = await import_webextension_polyfill2.default.storage.local.get(STORAGE_KEY);
        stored = l[STORAGE_KEY];
      }
      if (stored === "light" || stored === "dark" || stored === "auto") currentMode = stored;
    } catch {
    }
    resolved = resolveTheme(currentMode, context);
    return resolved;
  }
  function getResolvedTheme() {
    return resolved;
  }

  // src/content/ui.ts
  var Z = 2147483647;
  var globalStyleInjected = false;
  function ensureGlobalStyle() {
    if (globalStyleInjected) return;
    globalStyleInjected = true;
    const style = document.createElement("style");
    style.setAttribute("data-qseal-global", "1");
    style.textContent = `
    @keyframes qseal-badge-pop {
      from { opacity: 0; transform: scale(.5); }
      to { opacity: 1; transform: scale(1); }
    }
  `;
    document.head.appendChild(style);
  }
  function makeBadge(state, title, onClick) {
    ensureGlobalStyle();
    const el = document.createElement("span");
    el.setAttribute("data-qseal-badge", "1");
    el.title = title;
    el.style.cssText = [
      "display:inline-flex",
      "align-items:center",
      "justify-content:center",
      "width:19px",
      "height:19px",
      "margin:0 3px",
      "border-radius:50%",
      `background:${iconBg(state)}`,
      `box-shadow:0 0 0 1px ${iconRing(state)}`,
      "cursor:pointer",
      "vertical-align:middle",
      "line-height:0",
      "user-select:none",
      "font-family:system-ui,sans-serif",
      "animation:qseal-badge-pop .18s cubic-bezier(.2,.9,.3,1)",
      "transition:transform .1s ease, box-shadow .1s ease"
    ].join(";");
    el.innerHTML = iconSvgHtml(state);
    el.addEventListener("mouseenter", () => {
      el.style.transform = "scale(1.14)";
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "scale(1)";
    });
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      onClick(ev);
    });
    return el;
  }
  var DARK_PALETTE = {
    panelBg: "#1c1f26",
    text: "#e8eaed",
    titleColor: "#fff",
    labelColor: "#9aa0a6",
    fieldBg: "#12141a",
    fieldBorder: "#333844",
    fieldBorderHover: "#4b5160",
    ghostBg: "#2a2e38",
    ghostBgHover: "#333844",
    ghostText: "#e8eaed",
    modeBg: "#12141a",
    modeBorder: "#333844",
    metaColor: "#9aa0a6",
    closeColor: "#9aa0a6",
    panelRing: "rgba(255,255,255,.06)",
    panelShadow: "rgba(0,0,0,.35)"
  };
  var LIGHT_PALETTE = {
    panelBg: "#ffffff",
    text: "#1a1d23",
    titleColor: "#111827",
    labelColor: "#6b7280",
    fieldBg: "#f3f4f6",
    fieldBorder: "#d8dce3",
    fieldBorderHover: "#b7bec9",
    ghostBg: "#eef0f3",
    ghostBgHover: "#e2e5ea",
    ghostText: "#1a1d23",
    modeBg: "#f3f4f6",
    modeBorder: "#d8dce3",
    metaColor: "#6b7280",
    closeColor: "#6b7280",
    panelRing: "rgba(0,0,0,.08)",
    panelShadow: "rgba(0,0,0,.18)"
  };
  function buildCss(palette) {
    const arrowColor = palette.labelColor.replace("#", "%23");
    return `
:host { all: initial; }
.qs-panel {
  font-family: -apple-system, system-ui, "Segoe UI", sans-serif;
  background: ${palette.panelBg};
  color: ${palette.text};
  border-radius: 10px;
  box-shadow: 0 8px 28px ${palette.panelShadow}, 0 0 0 1px ${palette.panelRing};
  padding: 12px;
  width: 280px;
  font-size: 13px;
  line-height: 1.4;
  animation: qs-pop .14s cubic-bezier(.2,.9,.3,1);
  transform-origin: top left;
}
@keyframes qs-pop {
  from { opacity: 0; transform: scale(.96) translateY(-3px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .qs-panel { animation: none; }
}
.qs-panel * { box-sizing: border-box; font-family: inherit; }
.qs-title { font-weight: 600; font-size: 12.5px; margin-bottom: 8px; display:flex; align-items:center; gap:6px; color:${palette.titleColor}; }
.qs-row { margin-bottom: 8px; }
.qs-label { font-size: 11px; color: ${palette.labelColor}; margin-bottom: 3px; text-transform: uppercase; letter-spacing: .03em; }
select.qs-select, textarea.qs-text, input.qs-select {
  width: 100%; background: ${palette.fieldBg}; color: ${palette.text}; border: 1px solid ${palette.fieldBorder};
  border-radius: 6px; padding: 6px 8px; font-size: 12.5px; outline: none;
}
select.qs-select {
  padding-right: 26px; cursor: pointer;
  appearance: none; -webkit-appearance: none; -moz-appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='${arrowColor}' stroke-width='1.4' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 9px center;
}
select.qs-select:hover { border-color: ${palette.fieldBorderHover}; }
select.qs-select:focus, textarea.qs-text:focus, input.qs-select:focus { border-color: #2563eb; }
.qs-btns { display: flex; gap: 6px; margin-top: 10px; }
button.qs-btn {
  flex: 1; padding: 7px 8px; border-radius: 6px; border: none; cursor: pointer;
  font-size: 12.5px; font-weight: 600;
}
button.qs-primary { background: #2563eb; color: #fff; }
button.qs-primary:hover { background: #1d4ed8; }
button.qs-ghost { background: ${palette.ghostBg}; color: ${palette.ghostText}; }
button.qs-ghost:hover { background: ${palette.ghostBgHover}; }
.qs-modes { display:flex; gap:5px; margin-bottom:8px; }
.qs-mode { flex:1; padding:6px 4px; text-align:center; border-radius:6px; background:${palette.modeBg}; border:1px solid ${palette.modeBorder}; cursor:pointer; font-size:11.5px; color:${palette.text}; }
.qs-mode.qs-active { background:#2563eb; border-color:#2563eb; color:#fff; }
.qs-row-ops { display:flex; gap:6px; margin-bottom:8px; }
input.qs-f-input { padding: 5px 6px; cursor: pointer; font-size: 11.5px; }
input.qs-f-input::file-selector-button {
  margin-right: 8px; padding: 5px 10px; border-radius: 5px; border: none; cursor: pointer;
  font-size: 11.5px; font-weight: 600; background: ${palette.ghostBg}; color: ${palette.ghostText};
}
input.qs-f-input::file-selector-button:hover { background: ${palette.ghostBgHover}; }
input.qs-f-input::-webkit-file-upload-button {
  margin-right: 8px; padding: 5px 10px; border-radius: 5px; border: none; cursor: pointer;
  font-size: 11.5px; font-weight: 600; background: ${palette.ghostBg}; color: ${palette.ghostText};
}
.qs-row-ops .qs-recipient-item { flex:1; }
.qs-plain { white-space: pre-wrap; word-break: break-word; background:${palette.fieldBg}; border-radius:6px; padding:8px; max-height:160px; overflow:auto; }
.qs-meta { color:${palette.metaColor}; font-size:11px; margin-top:6px; }
.qs-close { margin-left:auto; cursor:pointer; color:${palette.closeColor}; font-size:15px; }
.qs-recipient-list {
  max-height: 132px; overflow-y: auto; background: ${palette.fieldBg}; border: 1px solid ${palette.fieldBorder};
  border-radius: 6px; padding: 2px;
}
.qs-recipient-item {
  display: flex; align-items: center; gap: 7px; padding: 5px 6px; border-radius: 4px; cursor: pointer; font-size: 12px;
}
.qs-recipient-item:hover { background: ${palette.ghostBgHover}; }
.qs-recipient-item input[type="checkbox"] {
  appearance: none; -webkit-appearance: none; -moz-appearance: none;
  flex-shrink: 0; width: 15px; height: 15px; border-radius: 4px;
  border: 1.5px solid ${palette.fieldBorder}; background: ${palette.fieldBg};
  cursor: pointer; margin: 0; position: relative;
  transition: background .1s ease, border-color .1s ease;
}
.qs-recipient-item input[type="checkbox"]:hover { border-color: #2563eb; }
.qs-recipient-item input[type="checkbox"]:checked {
  background-color: #2563eb; border-color: #2563eb;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='8' viewBox='0 0 10 8'%3E%3Cpath d='M1 4l3 3 5-6' stroke='white' stroke-width='1.7' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: center;
}
.qs-recipient-item input[type="checkbox"]:focus-visible { outline: 2px solid #2563eb; outline-offset: 1px; }
.qs-recipient-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.qs-recipient-tag { font-size: 9.5px; color: ${palette.labelColor}; background: ${palette.modeBg}; border-radius: 4px; padding: 1px 5px; flex-shrink: 0; }
`;
  }
  function currentPalette() {
    return getResolvedTheme() === "light" ? LIGHT_PALETTE : DARK_PALETTE;
  }
  function openPanel(anchor, build) {
    closeAllPanels();
    const host = document.createElement("div");
    host.setAttribute("data-qseal-panel-host", "1");
    host.style.cssText = `position:fixed; z-index:${Z}; top:0; left:0;`;
    document.documentElement.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = buildCss(currentPalette());
    shadow.appendChild(style);
    const wrap = document.createElement("div");
    wrap.className = "qs-panel";
    shadow.appendChild(wrap);
    const close = () => {
      host.remove();
      document.removeEventListener("mousedown", onOutside, true);
      document.removeEventListener("keydown", onEsc, true);
    };
    const onOutside = (e) => {
      if (!host.contains(e.target)) close();
    };
    const onEsc = (e) => {
      if (e.key === "Escape") close();
    };
    setTimeout(() => {
      document.addEventListener("mousedown", onOutside, true);
      document.addEventListener("keydown", onEsc, true);
    }, 0);
    build(wrap, close);
    position(host, anchor);
    activePanel = { root: shadow, host, close };
    return activePanel;
  }
  var activePanel = null;
  function closeAllPanels() {
    document.querySelectorAll("[data-qseal-panel-host]").forEach((n) => n.remove());
    activePanel = null;
  }
  function position(host, anchor) {
    const pad = 8;
    let x, y;
    if (anchor instanceof HTMLElement) {
      const r = anchor.getBoundingClientRect();
      x = r.left;
      y = r.bottom + pad;
    } else {
      x = anchor.x;
      y = anchor.y + pad;
    }
    const width = 280;
    if (x + width + pad > window.innerWidth) x = window.innerWidth - width - pad;
    if (x < pad) x = pad;
    if (y + 260 > window.innerHeight) y = Math.max(pad, y - 260 - pad * 4);
    host.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  }

  // src/i18n/index.ts
  var import_webextension_polyfill3 = __toESM(require_browser_polyfill(), 1);

  // src/i18n/strings.ts
  var LANGS = [
    { code: "fr", name: "Fran\xE7ais" },
    { code: "en", name: "English" },
    { code: "es", name: "Espa\xF1ol" },
    { code: "de", name: "Deutsch" },
    { code: "pt", name: "Portugu\xEAs" }
  ];
  var DEFAULT_LANG = "fr";
  var STRINGS = {
    fr: {
      appName: "QSeal",
      appTagline: "Chiffrement & signature post-quantique",
      // popup
      popupIdentityLabel: "Mon identit\xE9",
      popupCopyKey: "Copier ma cl\xE9 publique",
      popupCopyKeyDone: "Copi\xE9 \u2713",
      popupNewIdentity: "+ Nouvelle",
      popupImportLabel: "Importer une cl\xE9 re\xE7ue",
      popupImportPlaceholder: "Collez ici un bloc -----BEGIN QSEAL KEY-----\u2026",
      popupImportBtn: "Importer",
      popupImportOk: "Cl\xE9 import\xE9e ({keyId}).",
      popupImportErr: "Bloc invalide.",
      popupContactsLabel: "Contacts enregistr\xE9s",
      popupContactsEmpty: "Aucun contact pour l'instant. Les cl\xE9s publiques d\xE9tect\xE9es sur les pages appara\xEEtront ici.",
      popupOpenOptions: "Gestion compl\xE8te des cl\xE9s \u2192",
      promptNewIdentity: "Nom de cette identit\xE9 (ex: perso, travail...)",
      promptNewIdentityDefault: "Nouvelle identit\xE9",
      // options
      optSubtitle: "Chiffrement et signature post-quantique locaux \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Langue",
      optThemeLabel: "Th\xE8me",
      themeLight: "Clair",
      themeDark: "Sombre",
      themeAuto: "Automatique",
      optSettingsTitle: "R\xE9glages",
      optLangDesc: "Langue de l'interface : popup, cette page, et les panneaux affich\xE9s sur les sites web.",
      optThemeDesc: "Clair, sombre, ou automatique \u2014 en mode automatique, l'interface sur les pages web suit le th\xE8me r\xE9el du site visit\xE9.",
      tabSettings: "R\xE9glages",
      tabKeys: "Cl\xE9s",
      tabBackup: "Sauvegarde",
      tabAbout: "\xC0 propos",
      optIdentitiesTitle: "Mes identit\xE9s",
      optNewIdentity: "+ G\xE9n\xE9rer une identit\xE9",
      optCopyKey: "Copier la cl\xE9 publique",
      optCopyKeyDone: "Copi\xE9 \u2713",
      optRemove: "Supprimer",
      optRemoveIdentityConfirm: "Supprimer cette identit\xE9 ? Les messages qui vous ont \xE9t\xE9 chiffr\xE9s avec deviendront illisibles.",
      optImportTitle: "Importer une cl\xE9 publique",
      optImportPlaceholder: "Collez ici un bloc -----BEGIN QSEAL KEY-----\u2026",
      optImportBtn: "Importer",
      optImportOk: "Cl\xE9 import\xE9e ({keyId}).",
      optImportErr: "Bloc invalide.",
      optContactsTitle: "Contacts (cl\xE9s publiques connues)",
      optContactsHint: "Synchronis\xE9s automatiquement entre vos appareils via la synchronisation de votre navigateur (donn\xE9es publiques uniquement \u2014 jamais de cl\xE9 priv\xE9e).",
      optContactsEmpty: "Aucun contact enregistr\xE9. Les cl\xE9s publiques d\xE9tect\xE9es automatiquement sur les pages web, ou import\xE9es ci-dessus, appara\xEEtront ici.",
      optAliasSeenAs: "aussi vu comme :",
      optBackupTitle: "Sauvegarde & transfert entre appareils",
      optBackupHint: "Les contacts se synchronisent seuls (ci-dessus). Vos identit\xE9s (cl\xE9s priv\xE9es) restent volontairement locales \xE0 cet appareil \u2014 pour les transporter ailleurs, exportez une sauvegarde chiffr\xE9e par mot de passe et importez-la sur l'autre appareil. Rien n'est envoy\xE9 nulle part par QSeal : c'est un bloc de texte que vous d\xE9placez vous-m\xEAme.",
      optBackupPassPlaceholder: "Mot de passe de la sauvegarde",
      optBackupExportBtn: "Exporter une sauvegarde chiffr\xE9e",
      optBackupOutPlaceholder: "Le bloc de sauvegarde appara\xEEtra ici apr\xE8s export\u2026",
      optBackupImportBtn: "Importer une sauvegarde",
      optBackupInPlaceholder: "Collez ici un bloc -----BEGIN QSEAL BACKUP-----\u2026",
      optBackupTooShort: "Mot de passe trop court (4 caract\xE8res minimum).",
      optBackupGenerating: "G\xE9n\xE9ration en cours (Argon2id, peut prendre quelques secondes)\u2026",
      optBackupExportOk: "Sauvegarde g\xE9n\xE9r\xE9e. Copiez ce bloc vers votre autre appareil.",
      optBackupExportErr: "\xC9chec de l'export.",
      optBackupDecrypting: "D\xE9chiffrement en cours\u2026",
      optBackupImportOk: "Sauvegarde import\xE9e : {identities} identit\xE9(s) et {contacts} contact(s) ajout\xE9s.",
      optBackupImportErr: "\xC9chec de l'import.",
      optAboutTitle: "\xC0 propos",
      optAboutText: "Tout se passe en local dans votre navigateur : aucune donn\xE9e, cl\xE9 ou message ne quitte votre appareil. Chiffrement hybride ML-KEM-768 + AES-256-GCM, signatures ML-DSA-65 (standards post-quantiques NIST FIPS 203/204). Projet personnel non audit\xE9 \u2014 \xE0 ne pas utiliser seul pour des enjeux critiques.",
      // content script — badges/panels
      badgeNewKey: "Nouvelle cl\xE9 d\xE9tect\xE9e \u2014 {name}",
      badgeKnownKey: "Cl\xE9 publique d\xE9j\xE0 connue",
      badgeNoKey: "Message chiffr\xE9 \u2014 vous n'avez pas la cl\xE9 priv\xE9e correspondante",
      badgeCorrupt: "Message chiffr\xE9 corrompu ou alt\xE9r\xE9",
      inlineUndecrypted: "[message chiffr\xE9 \u2014 illisible]",
      badgeValidSig: "D\xE9chiffr\xE9 \u2014 signature valide",
      badgeUnknownSigner: "D\xE9chiffr\xE9 \u2014 signataire inconnu, signature non v\xE9rifiable",
      badgeInvalidSig: "D\xE9chiffr\xE9 \u2014 signature INVALIDE",
      badgeDecryptedNoSig: "D\xE9chiffr\xE9 (non sign\xE9)",
      signedValid: "Signature valide",
      signedInvalid: "Signature INVALIDE",
      signedUnknown: "Signataire inconnu \u2014 signature non v\xE9rifiable",
      panelKeyDetectedTitle: "Cl\xE9 publique d\xE9tect\xE9e",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Statut",
      panelMetaSite: "Site",
      panelStatusAdded: "ajout\xE9e au trousseau",
      panelStatusKnown: "d\xE9j\xE0 connue",
      panelAutoDetectedName: "Pseudo d\xE9tect\xE9 automatiquement : {name}",
      panelRenameHint: "Renommez ce contact dans les options de l'extension.",
      panelUnreadable: "contenu illisible sans la cl\xE9 priv\xE9e",
      panelSigner: "Signataire",
      pseudoLabel: "Pseudo associ\xE9 \xE0 cette cl\xE9",
      pseudoSaved: "Enregistr\xE9 \u2713",
      pseudoOk: "OK",
      // toolbar (panneau chiffrer/signer)
      toolbarTitle: "QSeal",
      modeEncrypt: "Chiffrer",
      modeSign: "Signer",
      modeBoth: "Chiffrer+Signer",
      panelTabMessage: "Message",
      panelTabFile: "Fichier",
      filePanelDownloadBtn: "Traiter et télécharger",
      filePanelTimestamp: "Horodater (date + empreinte signées)",
      filePanelProofOnly: "Preuve légère : empreinte seule, sans le fichier",
      filePanelTimestamped: "horodaté le {date}",
      filePanelErrNoFile: "Choisissez un fichier.",
      panelErrNoOp: "Cochez au moins Chiffrer ou Signer.",
      toolbarRecipient: "Destinataire",
      toolbarRecipientsGroup: "Destinataires (groupe)",
      toolbarSignAs: "Signer en tant que",
      toolbarNoContacts: "Aucune cl\xE9 de destinataire d\xE9tect\xE9e sur cette page pour le moment. Vous pouvez signer seul, ou coller/partager une cl\xE9 publique.",
      toolbarCopyKey: "Copier ma cl\xE9 publique",
      toolbarCopyKeyOk: "Cl\xE9 publique copi\xE9e \u2014 collez-la dans la conversation.",
      toolbarApply: "Appliquer",
      toolbarApplying: "Application\u2026",
      toolbarVisibleSig: "Signature visible (non furtive)",
      toolbarAddKeyPlaceholder: "Coller une cl\xE9 publique re\xE7ue",
      toolbarAddKeyBtn: "Ajouter",
      toolbarAddKeyOk: "Destinataire ajout\xE9.",
      toolbarAddKeyErr: "Cl\xE9 non reconnue \u2014 collez le bloc complet re\xE7u de l'autre personne.",
      toolbarNewRecipientLabel: "Destinataire ajout\xE9",
      toolbarErrEmpty: "Le champ est vide.",
      toolbarErrNoRecipient: "Choisissez un destinataire (ou passez en mode Signer).",
      toolbarErrUnknown: "Erreur inconnue.",
      toolbarWriteFailedCopied: "Ce site bloque l'\xE9criture automatique dans ce champ. R\xE9sultat copi\xE9 \u2014 collez-le avec Ctrl+V.",
      toolbarErrTooLong: "Le bloc sign\xE9/chiffr\xE9 fait {len} caract\xE8res, mais ce champ n'en accepte que {max}. R\xE9sultat copi\xE9 dans le presse-papiers \u2014 ce champ est probablement trop limit\xE9 (SMS, r\xE9seau social\u2026) pour une signature post-quantique.",
      toolbarFabTitle: "QSeal \u2014 chiffrer / signer ce champ",
      fileBadgeTitle: "Chiffrer ce fichier avant de l'envoyer",
      filePanelTitle: "Fichier(s) \u2014 nettoyer, signer, chiffrer",
      filePanelStripMeta: "Nettoyer les m\xE9tadonn\xE9es (JPEG/PNG/WebP/GIF)",
      filePanelStripped: "{n} bloc(s) de m\xE9tadonn\xE9es retir\xE9(s)",
      filePanelModeSign: "Signer uniquement",
      filePanelModeEncrypt: "Chiffrer (+ signer en option)",
      filePanelAlsoSign: "Signer aussi",
      filePanelNoContacts: "Aucun contact enregistr\xE9 \u2014 passez en mode \xAB Signer uniquement \xBB, ou ajoutez un contact dans les options QSeal.",
      filePanelApply: "Chiffrer et joindre",
      filePanelApplying: "Traitement\u2026",
      filePanelErrNoRecipient: "Choisissez au moins un destinataire.",
      filePanelErrGeneric: "Erreur\xA0: {error}",
      filePanelDone: "Fait \u2014 fichier remplac\xE9 par la version prot\xE9g\xE9e.",
      onThisSite: "sur ce site",
      stealthDetectedHint: "Cl\xE9 d\xE9tect\xE9e automatiquement, cach\xE9e dans un message (pas de bloc visible).",
      optStealthLabel: "Partage automatique invisible",
      optStealthDesc: "Quand vous activez, ajoute discr\xE8tement votre cl\xE9 publique (invisible \xE0 l'\xE9cran) au premier message envoy\xE9 sur un nouveau site, pour que les autres utilisateurs de QSeal vous d\xE9tectent automatiquement.",
      optStealthExceptionsTitle: "Exceptions par site",
      optStealthExceptionsHint: "Force le partage automatique invisible \xE0 activ\xE9 ou d\xE9sactiv\xE9 pour un site pr\xE9cis, quel que soit le r\xE9glage g\xE9n\xE9ral ci-dessus.",
      optStealthExceptionHostPlaceholder: "exemple.com",
      optStealthExceptionAdd: "Ajouter",
      optStealthExceptionsEmpty: "Aucune exception d\xE9finie.",
      stealthModeEnabled: "Activ\xE9",
      stealthModeDisabled: "D\xE9sactiv\xE9",
      optEphemeralTitle: "Cl\xE9s temporaires (partage invisible)",
      optEphemeralHint: "Une nouvelle cl\xE9 est g\xE9n\xE9r\xE9e \xE0 chaque nouveau site ou rechargement de page pour le partage invisible. Si personne n'y r\xE9pond, elle est remplac\xE9e sans \xEAtre gard\xE9e. Celles list\xE9es ici ont servi au moins une fois et sont conserv\xE9es pour pouvoir d\xE9chiffrer d'\xE9ventuelles r\xE9ponses tardives."
    },
    en: {
      appName: "QSeal",
      appTagline: "Post-quantum encryption & signing",
      popupIdentityLabel: "My identity",
      popupCopyKey: "Copy my public key",
      popupCopyKeyDone: "Copied \u2713",
      popupNewIdentity: "+ New",
      popupImportLabel: "Import a received key",
      popupImportPlaceholder: "Paste a -----BEGIN QSEAL KEY----- block here\u2026",
      popupImportBtn: "Import",
      popupImportOk: "Key imported ({keyId}).",
      popupImportErr: "Invalid block.",
      popupContactsLabel: "Saved contacts",
      popupContactsEmpty: "No contacts yet. Public keys detected on pages will show up here.",
      popupOpenOptions: "Full key management \u2192",
      promptNewIdentity: "Name for this identity (e.g. personal, work...)",
      promptNewIdentityDefault: "New identity",
      optSubtitle: "Local post-quantum encryption and signing \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Language",
      optThemeLabel: "Theme",
      themeLight: "Light",
      themeDark: "Dark",
      themeAuto: "Automatic",
      optSettingsTitle: "Settings",
      optLangDesc: "Interface language: popup, this page, and the panels shown on websites.",
      optThemeDesc: "Light, dark, or automatic \u2014 in automatic mode, the interface on web pages follows the actual theme of the site you are visiting.",
      tabSettings: "Settings",
      tabKeys: "Keys",
      tabBackup: "Backup",
      tabAbout: "About",
      optIdentitiesTitle: "My identities",
      optNewIdentity: "+ Generate an identity",
      optCopyKey: "Copy public key",
      optCopyKeyDone: "Copied \u2713",
      optRemove: "Remove",
      optRemoveIdentityConfirm: "Remove this identity? Messages encrypted for it will become unreadable.",
      optImportTitle: "Import a public key",
      optImportPlaceholder: "Paste a -----BEGIN QSEAL KEY----- block here\u2026",
      optImportBtn: "Import",
      optImportOk: "Key imported ({keyId}).",
      optImportErr: "Invalid block.",
      optContactsTitle: "Contacts (known public keys)",
      optContactsHint: "Automatically synced across your devices via your browser sync (public data only \u2014 private keys never leave this device).",
      optContactsEmpty: "No contacts yet. Public keys detected automatically on web pages, or imported above, will appear here.",
      optAliasSeenAs: "also seen as:",
      optBackupTitle: "Backup & device transfer",
      optBackupHint: "Contacts sync on their own (above). Your identities (private keys) stay local to this device on purpose \u2014 to move them elsewhere, export a password-encrypted backup and import it on the other device. QSeal never sends anything anywhere on its own: it's a text block you move yourself.",
      optBackupPassPlaceholder: "Backup password",
      optBackupExportBtn: "Export an encrypted backup",
      optBackupOutPlaceholder: "The backup block will appear here after export\u2026",
      optBackupImportBtn: "Import a backup",
      optBackupInPlaceholder: "Paste a -----BEGIN QSEAL BACKUP----- block here\u2026",
      optBackupTooShort: "Password too short (4 characters minimum).",
      optBackupGenerating: "Generating (Argon2id, may take a few seconds)\u2026",
      optBackupExportOk: "Backup generated. Copy this block to your other device.",
      optBackupExportErr: "Export failed.",
      optBackupDecrypting: "Decrypting\u2026",
      optBackupImportOk: "Backup imported: {identities} identity(ies) and {contacts} contact(s) added.",
      optBackupImportErr: "Import failed.",
      optAboutTitle: "About",
      optAboutText: "Everything happens locally in your browser: no data, key, or message ever leaves your device. Hybrid ML-KEM-768 + AES-256-GCM encryption, ML-DSA-65 signatures (NIST FIPS 203/204 post-quantum standards). Personal project, not audited \u2014 do not rely on it alone for critical stakes.",
      badgeNewKey: "New key detected \u2014 {name}",
      badgeKnownKey: "Public key already known",
      badgeNoKey: "Encrypted message \u2014 you don't have the matching private key",
      badgeCorrupt: "Encrypted message corrupted or tampered with",
      inlineUndecrypted: "[encrypted message \u2014 unreadable]",
      badgeValidSig: "Decrypted \u2014 valid signature",
      badgeUnknownSigner: "Decrypted \u2014 unknown signer, signature not verifiable",
      badgeInvalidSig: "Decrypted \u2014 INVALID signature",
      badgeDecryptedNoSig: "Decrypted (unsigned)",
      signedValid: "Valid signature",
      signedInvalid: "INVALID signature",
      signedUnknown: "Unknown signer \u2014 signature not verifiable",
      panelKeyDetectedTitle: "Public key detected",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Status",
      panelMetaSite: "Site",
      panelStatusAdded: "added to keyring",
      panelStatusKnown: "already known",
      panelAutoDetectedName: "Automatically detected name: {name}",
      panelRenameHint: "Rename this contact in the extension options.",
      panelUnreadable: "unreadable without the private key",
      panelSigner: "Signer",
      pseudoLabel: "Name linked to this key",
      pseudoSaved: "Saved \u2713",
      pseudoOk: "OK",
      toolbarTitle: "QSeal",
      modeEncrypt: "Encrypt",
      modeSign: "Sign",
      modeBoth: "Encrypt+Sign",
      panelTabMessage: "Message",
      panelTabFile: "File",
      filePanelDownloadBtn: "Process and download",
      filePanelTimestamp: "Timestamp (signed date + fingerprint)",
      filePanelProofOnly: "Lightweight proof: fingerprint only, without the file",
      filePanelTimestamped: "timestamped {date}",
      filePanelErrNoFile: "Choose a file.",
      panelErrNoOp: "Tick at least Encrypt or Sign.",
      toolbarRecipient: "Recipient",
      toolbarRecipientsGroup: "Recipients (group)",
      toolbarSignAs: "Sign as",
      toolbarNoContacts: "No recipient key detected on this page yet. You can sign alone, or paste/share a public key.",
      toolbarCopyKey: "Copy my public key",
      toolbarCopyKeyOk: "Public key copied \u2014 paste it into the conversation.",
      toolbarApply: "Apply",
      toolbarApplying: "Applying\u2026",
      toolbarVisibleSig: "Visible signature (not stealth)",
      toolbarAddKeyPlaceholder: "Paste a received public key",
      toolbarAddKeyBtn: "Add",
      toolbarAddKeyOk: "Recipient added.",
      toolbarAddKeyErr: "Key not recognized \u2014 paste the full block you received from the other person.",
      toolbarNewRecipientLabel: "Recipient added",
      toolbarErrEmpty: "The field is empty.",
      toolbarErrNoRecipient: "Choose a recipient (or switch to Sign mode).",
      toolbarErrUnknown: "Unknown error.",
      toolbarWriteFailedCopied: "This site blocks automatic writing into this field. Result copied \u2014 paste it with Ctrl+V.",
      toolbarErrTooLong: "The signed/encrypted block is {len} characters, but this field only accepts {max}. Result copied to the clipboard \u2014 this field is likely too limited (SMS, social network\u2026) for a post-quantum signature.",
      toolbarFabTitle: "QSeal \u2014 encrypt / sign this field",
      fileBadgeTitle: "Encrypt this file before sending it",
      filePanelTitle: "File(s) \u2014 clean, sign, encrypt",
      filePanelStripMeta: "Clean metadata (JPEG/PNG/WebP/GIF)",
      filePanelStripped: "{n} metadata block(s) removed",
      filePanelModeSign: "Sign only",
      filePanelModeEncrypt: "Encrypt (+ optionally sign)",
      filePanelAlsoSign: "Also sign",
      filePanelNoContacts: "No saved contact \u2014 switch to \u201CSign only\u201D, or add a contact in QSeal's options.",
      filePanelApply: "Encrypt and attach",
      filePanelApplying: "Processing\u2026",
      filePanelErrNoRecipient: "Choose at least one recipient.",
      filePanelErrGeneric: "Error: {error}",
      filePanelDone: "Done \u2014 file replaced with the protected version.",
      onThisSite: "on this site",
      stealthDetectedHint: "Key detected automatically, hidden inside a message (no visible block).",
      optStealthLabel: "Automatic invisible sharing",
      optStealthDesc: "When enabled, discreetly adds your public key (invisible on screen) to the first message you send on a new site, so other QSeal users detect you automatically.",
      optStealthExceptionsTitle: "Per-site exceptions",
      optStealthExceptionsHint: "Forces automatic invisible sharing on or off for a specific site, regardless of the general setting above.",
      optStealthExceptionHostPlaceholder: "example.com",
      optStealthExceptionAdd: "Add",
      optStealthExceptionsEmpty: "No exceptions defined.",
      stealthModeEnabled: "Enabled",
      stealthModeDisabled: "Disabled",
      optEphemeralTitle: "Temporary keys (invisible sharing)",
      optEphemeralHint: "A new key is generated for each new site or page reload for invisible sharing. If nobody replies, it is replaced without being kept. Those listed here have been used at least once and are kept so any late replies can still be decrypted."
    },
    es: {
      appName: "QSeal",
      appTagline: "Cifrado y firma post-cu\xE1nticos",
      popupIdentityLabel: "Mi identidad",
      popupCopyKey: "Copiar mi clave p\xFAblica",
      popupCopyKeyDone: "Copiado \u2713",
      popupNewIdentity: "+ Nueva",
      popupImportLabel: "Importar una clave recibida",
      popupImportPlaceholder: "Pega aqu\xED un bloque -----BEGIN QSEAL KEY-----\u2026",
      popupImportBtn: "Importar",
      popupImportOk: "Clave importada ({keyId}).",
      popupImportErr: "Bloque inv\xE1lido.",
      popupContactsLabel: "Contactos guardados",
      popupContactsEmpty: "A\xFAn no hay contactos. Las claves p\xFAblicas detectadas en las p\xE1ginas aparecer\xE1n aqu\xED.",
      popupOpenOptions: "Gesti\xF3n completa de claves \u2192",
      promptNewIdentity: "Nombre para esta identidad (ej: personal, trabajo...)",
      promptNewIdentityDefault: "Nueva identidad",
      optSubtitle: "Cifrado y firma post-cu\xE1nticos locales \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Idioma",
      optThemeLabel: "Tema",
      themeLight: "Claro",
      themeDark: "Oscuro",
      themeAuto: "Autom\xE1tico",
      optSettingsTitle: "Ajustes",
      optLangDesc: "Idioma de la interfaz: la ventana emergente, esta p\xE1gina, y los paneles mostrados en los sitios web.",
      optThemeDesc: "Claro, oscuro, o autom\xE1tico \u2014 en modo autom\xE1tico, la interfaz en las p\xE1ginas web sigue el tema real del sitio visitado.",
      tabSettings: "Ajustes",
      tabKeys: "Claves",
      tabBackup: "Copia de seguridad",
      tabAbout: "Acerca de",
      optIdentitiesTitle: "Mis identidades",
      optNewIdentity: "+ Generar una identidad",
      optCopyKey: "Copiar clave p\xFAblica",
      optCopyKeyDone: "Copiado \u2713",
      optRemove: "Eliminar",
      optRemoveIdentityConfirm: "\xBFEliminar esta identidad? Los mensajes cifrados con ella dejar\xE1n de poder leerse.",
      optImportTitle: "Importar una clave p\xFAblica",
      optImportPlaceholder: "Pega aqu\xED un bloque -----BEGIN QSEAL KEY-----\u2026",
      optImportBtn: "Importar",
      optImportOk: "Clave importada ({keyId}).",
      optImportErr: "Bloque inv\xE1lido.",
      optContactsTitle: "Contactos (claves p\xFAblicas conocidas)",
      optContactsHint: "Sincronizados autom\xE1ticamente entre tus dispositivos mediante la sincronizaci\xF3n de tu navegador (solo datos p\xFAblicos \u2014 las claves privadas nunca salen de este dispositivo).",
      optContactsEmpty: "A\xFAn no hay contactos guardados. Las claves p\xFAblicas detectadas autom\xE1ticamente en p\xE1ginas web, o importadas arriba, aparecer\xE1n aqu\xED.",
      optAliasSeenAs: "tambi\xE9n visto como:",
      optBackupTitle: "Copia de seguridad y transferencia entre dispositivos",
      optBackupHint: "Los contactos se sincronizan solos (arriba). Tus identidades (claves privadas) permanecen intencionalmente locales en este dispositivo \u2014 para llevarlas a otro, exporta una copia cifrada con contrase\xF1a e imp\xF3rtala en el otro dispositivo. QSeal nunca env\xEDa nada por su cuenta: es un bloque de texto que t\xFA mismo mueves.",
      optBackupPassPlaceholder: "Contrase\xF1a de la copia de seguridad",
      optBackupExportBtn: "Exportar una copia cifrada",
      optBackupOutPlaceholder: "El bloque de copia de seguridad aparecer\xE1 aqu\xED tras exportar\u2026",
      optBackupImportBtn: "Importar una copia de seguridad",
      optBackupInPlaceholder: "Pega aqu\xED un bloque -----BEGIN QSEAL BACKUP-----\u2026",
      optBackupTooShort: "Contrase\xF1a demasiado corta (m\xEDnimo 4 caracteres).",
      optBackupGenerating: "Generando (Argon2id, puede tardar unos segundos)\u2026",
      optBackupExportOk: "Copia de seguridad generada. Copia este bloque a tu otro dispositivo.",
      optBackupExportErr: "Fallo al exportar.",
      optBackupDecrypting: "Descifrando\u2026",
      optBackupImportOk: "Copia importada: {identities} identidad(es) y {contacts} contacto(s) a\xF1adidos.",
      optBackupImportErr: "Fallo al importar.",
      optAboutTitle: "Acerca de",
      optAboutText: "Todo ocurre localmente en tu navegador: ning\xFAn dato, clave o mensaje sale de tu dispositivo. Cifrado h\xEDbrido ML-KEM-768 + AES-256-GCM, firmas ML-DSA-65 (est\xE1ndares post-cu\xE1nticos NIST FIPS 203/204). Proyecto personal no auditado \u2014 no lo uses solo para cuestiones cr\xEDticas.",
      badgeNewKey: "Nueva clave detectada \u2014 {name}",
      badgeKnownKey: "Clave p\xFAblica ya conocida",
      badgeNoKey: "Mensaje cifrado \u2014 no tienes la clave privada correspondiente",
      badgeCorrupt: "Mensaje cifrado da\xF1ado o alterado",
      inlineUndecrypted: "[mensaje cifrado \u2014 ilegible]",
      badgeValidSig: "Descifrado \u2014 firma v\xE1lida",
      badgeUnknownSigner: "Descifrado \u2014 firmante desconocido, firma no verificable",
      badgeInvalidSig: "Descifrado \u2014 firma INV\xC1LIDA",
      badgeDecryptedNoSig: "Descifrado (sin firmar)",
      signedValid: "Firma v\xE1lida",
      signedInvalid: "Firma INV\xC1LIDA",
      signedUnknown: "Firmante desconocido \u2014 firma no verificable",
      panelKeyDetectedTitle: "Clave p\xFAblica detectada",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Estado",
      panelMetaSite: "Sitio",
      panelStatusAdded: "a\xF1adida al llavero",
      panelStatusKnown: "ya conocida",
      panelAutoDetectedName: "Nombre detectado autom\xE1ticamente: {name}",
      panelRenameHint: "Cambia el nombre de este contacto en las opciones de la extensi\xF3n.",
      panelUnreadable: "contenido ilegible sin la clave privada",
      panelSigner: "Firmante",
      pseudoLabel: "Nombre asociado a esta clave",
      pseudoSaved: "Guardado \u2713",
      pseudoOk: "OK",
      toolbarTitle: "QSeal",
      modeEncrypt: "Cifrar",
      modeSign: "Firmar",
      modeBoth: "Cifrar+Firmar",
      panelTabMessage: "Mensaje",
      panelTabFile: "Archivo",
      filePanelDownloadBtn: "Procesar y descargar",
      filePanelTimestamp: "Sellar fecha (fecha + huella firmadas)",
      filePanelProofOnly: "Prueba ligera: solo la huella, sin el archivo",
      filePanelTimestamped: "fechado el {date}",
      filePanelErrNoFile: "Elige un archivo.",
      panelErrNoOp: "Marca al menos Cifrar o Firmar.",
      toolbarRecipient: "Destinatario",
      toolbarRecipientsGroup: "Destinatarios (grupo)",
      toolbarSignAs: "Firmar como",
      toolbarNoContacts: "A\xFAn no se detect\xF3 ninguna clave de destinatario en esta p\xE1gina. Puedes firmar solo, o pegar/compartir una clave p\xFAblica.",
      toolbarCopyKey: "Copiar mi clave p\xFAblica",
      toolbarCopyKeyOk: "Clave p\xFAblica copiada \u2014 p\xE9gala en la conversaci\xF3n.",
      toolbarApply: "Aplicar",
      toolbarApplying: "Aplicando\u2026",
      toolbarVisibleSig: "Firma visible (no oculta)",
      toolbarErrEmpty: "El campo est\xE1 vac\xEDo.",
      toolbarErrNoRecipient: "Elige un destinatario (o cambia al modo Firmar).",
      toolbarErrUnknown: "Error desconocido.",
      toolbarWriteFailedCopied: "Este sitio bloquea la escritura autom\xE1tica en este campo. Resultado copiado \u2014 p\xE9galo con Ctrl+V.",
      toolbarFabTitle: "QSeal \u2014 cifrar / firmar este campo",
      onThisSite: "en este sitio",
      stealthDetectedHint: "Clave detectada autom\xE1ticamente, oculta en un mensaje (sin bloque visible).",
      optStealthLabel: "Compartir autom\xE1tico invisible",
      optStealthDesc: "Al activarlo, a\xF1ade discretamente tu clave p\xFAblica (invisible en pantalla) al primer mensaje que env\xEDes en un sitio nuevo, para que otros usuarios de QSeal te detecten autom\xE1ticamente.",
      optStealthExceptionsTitle: "Excepciones por sitio",
      optStealthExceptionsHint: "Fuerza el uso compartido autom\xE1tico invisible activado o desactivado para un sitio concreto, sin importar el ajuste general de arriba.",
      optStealthExceptionHostPlaceholder: "ejemplo.com",
      optStealthExceptionAdd: "A\xF1adir",
      optStealthExceptionsEmpty: "No hay excepciones definidas.",
      stealthModeEnabled: "Activado",
      stealthModeDisabled: "Desactivado",
      optEphemeralTitle: "Claves temporales (uso compartido invisible)",
      optEphemeralHint: "Se genera una clave nueva en cada sitio nuevo o recarga de p\xE1gina para el uso compartido invisible. Si nadie responde, se sustituye sin guardarla. Las que aparecen aqu\xED se han usado al menos una vez y se conservan para poder descifrar respuestas tard\xEDas."
    },
    de: {
      appName: "QSeal",
      appTagline: "Post-Quanten-Verschl\xFCsselung & Signatur",
      popupIdentityLabel: "Meine Identit\xE4t",
      popupCopyKey: "\xD6ffentlichen Schl\xFCssel kopieren",
      popupCopyKeyDone: "Kopiert \u2713",
      popupNewIdentity: "+ Neu",
      popupImportLabel: "Erhaltenen Schl\xFCssel importieren",
      popupImportPlaceholder: "F\xFCgen Sie hier einen -----BEGIN QSEAL KEY------Block ein\u2026",
      popupImportBtn: "Importieren",
      popupImportOk: "Schl\xFCssel importiert ({keyId}).",
      popupImportErr: "Ung\xFCltiger Block.",
      popupContactsLabel: "Gespeicherte Kontakte",
      popupContactsEmpty: "Noch keine Kontakte. Auf Seiten erkannte \xF6ffentliche Schl\xFCssel erscheinen hier.",
      popupOpenOptions: "Vollst\xE4ndige Schl\xFCsselverwaltung \u2192",
      promptNewIdentity: "Name f\xFCr diese Identit\xE4t (z. B. privat, Arbeit...)",
      promptNewIdentityDefault: "Neue Identit\xE4t",
      optSubtitle: "Lokale Post-Quanten-Verschl\xFCsselung & Signatur \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Sprache",
      optThemeLabel: "Design",
      themeLight: "Hell",
      themeDark: "Dunkel",
      themeAuto: "Automatisch",
      optSettingsTitle: "Einstellungen",
      optLangDesc: "Sprache der Oberfl\xE4che: Popup, diese Seite und die auf Webseiten angezeigten Panels.",
      optThemeDesc: "Hell, dunkel oder automatisch \u2014 im Automatikmodus folgt die Oberfl\xE4che auf Webseiten dem tats\xE4chlichen Design der besuchten Seite.",
      tabSettings: "Einstellungen",
      tabKeys: "Schl\xFCssel",
      tabBackup: "Sicherung",
      tabAbout: "\xDCber",
      optIdentitiesTitle: "Meine Identit\xE4ten",
      optNewIdentity: "+ Identit\xE4t erzeugen",
      optCopyKey: "\xD6ffentlichen Schl\xFCssel kopieren",
      optCopyKeyDone: "Kopiert \u2713",
      optRemove: "Entfernen",
      optRemoveIdentityConfirm: "Diese Identit\xE4t entfernen? Damit verschl\xFCsselte Nachrichten werden unlesbar.",
      optImportTitle: "\xD6ffentlichen Schl\xFCssel importieren",
      optImportPlaceholder: "F\xFCgen Sie hier einen -----BEGIN QSEAL KEY------Block ein\u2026",
      optImportBtn: "Importieren",
      optImportOk: "Schl\xFCssel importiert ({keyId}).",
      optImportErr: "Ung\xFCltiger Block.",
      optContactsTitle: "Kontakte (bekannte \xF6ffentliche Schl\xFCssel)",
      optContactsHint: "Automatisch zwischen Ihren Ger\xE4ten synchronisiert \xFCber die Sync-Funktion Ihres Browsers (nur \xF6ffentliche Daten \u2014 private Schl\xFCssel verlassen dieses Ger\xE4t nie).",
      optContactsEmpty: "Noch keine Kontakte gespeichert. Automatisch auf Webseiten erkannte oder oben importierte \xF6ffentliche Schl\xFCssel erscheinen hier.",
      optAliasSeenAs: "auch gesehen als:",
      optBackupTitle: "Sicherung & Ger\xE4te\xFCbertragung",
      optBackupHint: "Kontakte synchronisieren sich von selbst (oben). Ihre Identit\xE4ten (private Schl\xFCssel) bleiben absichtlich lokal auf diesem Ger\xE4t \u2014 um sie zu \xFCbertragen, exportieren Sie eine passwortverschl\xFCsselte Sicherung und importieren Sie sie auf dem anderen Ger\xE4t. QSeal sendet von sich aus nichts: es ist ein Textblock, den Sie selbst verschieben.",
      optBackupPassPlaceholder: "Passwort der Sicherung",
      optBackupExportBtn: "Verschl\xFCsselte Sicherung exportieren",
      optBackupOutPlaceholder: "Der Sicherungsblock erscheint hier nach dem Export\u2026",
      optBackupImportBtn: "Sicherung importieren",
      optBackupInPlaceholder: "F\xFCgen Sie hier einen -----BEGIN QSEAL BACKUP------Block ein\u2026",
      optBackupTooShort: "Passwort zu kurz (mindestens 4 Zeichen).",
      optBackupGenerating: "Wird erzeugt (Argon2id, kann einige Sekunden dauern)\u2026",
      optBackupExportOk: "Sicherung erstellt. Kopieren Sie diesen Block auf Ihr anderes Ger\xE4t.",
      optBackupExportErr: "Export fehlgeschlagen.",
      optBackupDecrypting: "Wird entschl\xFCsselt\u2026",
      optBackupImportOk: "Sicherung importiert: {identities} Identit\xE4t(en) und {contacts} Kontakt(e) hinzugef\xFCgt.",
      optBackupImportErr: "Import fehlgeschlagen.",
      optAboutTitle: "\xDCber",
      optAboutText: "Alles geschieht lokal in Ihrem Browser: Keine Daten, Schl\xFCssel oder Nachrichten verlassen jemals Ihr Ger\xE4t. Hybride ML-KEM-768 + AES-256-GCM-Verschl\xFCsselung, ML-DSA-65-Signaturen (NIST-FIPS-203/204-Post-Quanten-Standards). Pers\xF6nliches, nicht auditiertes Projekt \u2014 nicht allein f\xFCr kritische Zwecke verwenden.",
      badgeNewKey: "Neuer Schl\xFCssel erkannt \u2014 {name}",
      badgeKnownKey: "\xD6ffentlicher Schl\xFCssel bereits bekannt",
      badgeNoKey: "Verschl\xFCsselte Nachricht \u2014 Sie haben nicht den passenden privaten Schl\xFCssel",
      badgeCorrupt: "Verschl\xFCsselte Nachricht besch\xE4digt oder manipuliert",
      inlineUndecrypted: "[verschl\xFCsselte Nachricht \u2014 unlesbar]",
      badgeValidSig: "Entschl\xFCsselt \u2014 g\xFCltige Signatur",
      badgeUnknownSigner: "Entschl\xFCsselt \u2014 unbekannter Unterzeichner, Signatur nicht \xFCberpr\xFCfbar",
      badgeInvalidSig: "Entschl\xFCsselt \u2014 UNG\xDCLTIGE Signatur",
      badgeDecryptedNoSig: "Entschl\xFCsselt (unsigniert)",
      signedValid: "G\xFCltige Signatur",
      signedInvalid: "UNG\xDCLTIGE Signatur",
      signedUnknown: "Unbekannter Unterzeichner \u2014 Signatur nicht \xFCberpr\xFCfbar",
      panelKeyDetectedTitle: "\xD6ffentlicher Schl\xFCssel erkannt",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Status",
      panelMetaSite: "Seite",
      panelStatusAdded: "zum Schl\xFCsselbund hinzugef\xFCgt",
      panelStatusKnown: "bereits bekannt",
      panelAutoDetectedName: "Automatisch erkannter Name: {name}",
      panelRenameHint: "Benennen Sie diesen Kontakt in den Erweiterungsoptionen um.",
      panelUnreadable: "ohne privaten Schl\xFCssel unlesbar",
      panelSigner: "Unterzeichner",
      pseudoLabel: "Mit diesem Schl\xFCssel verkn\xFCpfter Name",
      pseudoSaved: "Gespeichert \u2713",
      pseudoOk: "OK",
      toolbarTitle: "QSeal",
      modeEncrypt: "Verschl\xFCsseln",
      modeSign: "Signieren",
      modeBoth: "Verschl\xFCsseln+Signieren",
      panelTabMessage: "Nachricht",
      panelTabFile: "Datei",
      filePanelDownloadBtn: "Verarbeiten und herunterladen",
      filePanelTimestamp: "Zeitstempel (signiertes Datum + Fingerabdruck)",
      filePanelProofOnly: "Leichter Nachweis: nur Fingerabdruck, ohne Datei",
      filePanelTimestamped: "Zeitstempel {date}",
      filePanelErrNoFile: "Wählen Sie eine Datei.",
      panelErrNoOp: "Aktivieren Sie mindestens Verschlüsseln oder Signieren.",
      toolbarRecipient: "Empf\xE4nger",
      toolbarRecipientsGroup: "Empf\xE4nger (Gruppe)",
      toolbarSignAs: "Signieren als",
      toolbarNoContacts: "Auf dieser Seite wurde noch kein Empf\xE4ngerschl\xFCssel erkannt. Sie k\xF6nnen allein signieren oder einen \xF6ffentlichen Schl\xFCssel einf\xFCgen/teilen.",
      toolbarCopyKey: "\xD6ffentlichen Schl\xFCssel kopieren",
      toolbarCopyKeyOk: "\xD6ffentlicher Schl\xFCssel kopiert \u2014 in die Unterhaltung einf\xFCgen.",
      toolbarApply: "Anwenden",
      toolbarApplying: "Wird angewendet\u2026",
      toolbarVisibleSig: "Sichtbare Signatur (nicht verdeckt)",
      toolbarErrEmpty: "Das Feld ist leer.",
      toolbarErrNoRecipient: "W\xE4hlen Sie einen Empf\xE4nger (oder wechseln Sie zum Signieren-Modus).",
      toolbarErrUnknown: "Unbekannter Fehler.",
      toolbarWriteFailedCopied: "Diese Seite blockiert das automatische Schreiben in dieses Feld. Ergebnis kopiert \u2014 mit Strg+V einf\xFCgen.",
      toolbarFabTitle: "QSeal \u2014 dieses Feld verschl\xFCsseln / signieren",
      onThisSite: "auf dieser Seite",
      stealthDetectedHint: "Schl\xFCssel automatisch erkannt, versteckt in einer Nachricht (kein sichtbarer Block).",
      optStealthLabel: "Automatisches unsichtbares Teilen",
      optStealthDesc: "Wenn aktiviert, wird Ihr \xF6ffentlicher Schl\xFCssel (auf dem Bildschirm unsichtbar) diskret der ersten Nachricht hinzugef\xFCgt, die Sie auf einer neuen Seite senden, damit andere QSeal-Nutzer Sie automatisch erkennen.",
      optStealthExceptionsTitle: "Ausnahmen pro Seite",
      optStealthExceptionsHint: "Erzwingt das automatische unsichtbare Teilen aktiviert oder deaktiviert f\xFCr eine bestimmte Seite, unabh\xE4ngig von der allgemeinen Einstellung oben.",
      optStealthExceptionHostPlaceholder: "beispiel.de",
      optStealthExceptionAdd: "Hinzuf\xFCgen",
      optStealthExceptionsEmpty: "Keine Ausnahmen festgelegt.",
      stealthModeEnabled: "Aktiviert",
      stealthModeDisabled: "Deaktiviert",
      optEphemeralTitle: "Tempor\xE4re Schl\xFCssel (unsichtbares Teilen)",
      optEphemeralHint: "F\xFCr jede neue Seite oder jedes Neuladen wird ein neuer Schl\xFCssel f\xFCr das unsichtbare Teilen erzeugt. Antwortet niemand, wird er ersetzt, ohne aufbewahrt zu werden. Die hier aufgef\xFChrten wurden mindestens einmal verwendet und werden aufbewahrt, damit sp\xE4te Antworten weiterhin entschl\xFCsselt werden k\xF6nnen."
    },
    pt: {
      appName: "QSeal",
      appTagline: "Cifragem e assinatura p\xF3s-qu\xE2nticas",
      popupIdentityLabel: "Minha identidade",
      popupCopyKey: "Copiar minha chave p\xFAblica",
      popupCopyKeyDone: "Copiado \u2713",
      popupNewIdentity: "+ Nova",
      popupImportLabel: "Importar uma chave recebida",
      popupImportPlaceholder: "Cole aqui um bloco -----BEGIN QSEAL KEY-----\u2026",
      popupImportBtn: "Importar",
      popupImportOk: "Chave importada ({keyId}).",
      popupImportErr: "Bloco inv\xE1lido.",
      popupContactsLabel: "Contactos guardados",
      popupContactsEmpty: "Ainda sem contactos. As chaves p\xFAblicas detetadas nas p\xE1ginas aparecer\xE3o aqui.",
      popupOpenOptions: "Gest\xE3o completa de chaves \u2192",
      promptNewIdentity: "Nome desta identidade (ex.: pessoal, trabalho...)",
      promptNewIdentityDefault: "Nova identidade",
      optSubtitle: "Cifragem e assinatura p\xF3s-qu\xE2nticas locais \u2014 ML-KEM-768 \xB7 ML-DSA-65",
      optLangLabel: "Idioma",
      optThemeLabel: "Tema",
      themeLight: "Claro",
      themeDark: "Escuro",
      themeAuto: "Autom\xE1tico",
      optSettingsTitle: "Defini\xE7\xF5es",
      optLangDesc: "Idioma da interface: popup, esta p\xE1gina, e os pain\xE9is mostrados nos sites.",
      optThemeDesc: "Claro, escuro, ou autom\xE1tico \u2014 no modo autom\xE1tico, a interface nas p\xE1ginas segue o tema real do site visitado.",
      tabSettings: "Defini\xE7\xF5es",
      tabKeys: "Chaves",
      tabBackup: "C\xF3pia de seguran\xE7a",
      tabAbout: "Sobre",
      optIdentitiesTitle: "Minhas identidades",
      optNewIdentity: "+ Gerar uma identidade",
      optCopyKey: "Copiar chave p\xFAblica",
      optCopyKeyDone: "Copiado \u2713",
      optRemove: "Remover",
      optRemoveIdentityConfirm: "Remover esta identidade? As mensagens cifradas com ela ficar\xE3o ileg\xEDveis.",
      optImportTitle: "Importar uma chave p\xFAblica",
      optImportPlaceholder: "Cole aqui um bloco -----BEGIN QSEAL KEY-----\u2026",
      optImportBtn: "Importar",
      optImportOk: "Chave importada ({keyId}).",
      optImportErr: "Bloco inv\xE1lido.",
      optContactsTitle: "Contactos (chaves p\xFAblicas conhecidas)",
      optContactsHint: "Sincronizados automaticamente entre os seus dispositivos atrav\xE9s da sincroniza\xE7\xE3o do navegador (apenas dados p\xFAblicos \u2014 as chaves privadas nunca saem deste dispositivo).",
      optContactsEmpty: "Ainda sem contactos guardados. Chaves p\xFAblicas detetadas automaticamente em p\xE1ginas, ou importadas acima, aparecer\xE3o aqui.",
      optAliasSeenAs: "tamb\xE9m visto como:",
      optBackupTitle: "C\xF3pia de seguran\xE7a e transfer\xEAncia entre dispositivos",
      optBackupHint: "Os contactos sincronizam-se sozinhos (acima). As suas identidades (chaves privadas) permanecem propositadamente locais neste dispositivo \u2014 para as levar para outro, exporte uma c\xF3pia cifrada por palavra-passe e importe-a no outro dispositivo. O QSeal nunca envia nada por conta pr\xF3pria: \xE9 um bloco de texto que voc\xEA mesmo move.",
      optBackupPassPlaceholder: "Palavra-passe da c\xF3pia de seguran\xE7a",
      optBackupExportBtn: "Exportar uma c\xF3pia cifrada",
      optBackupOutPlaceholder: "O bloco de c\xF3pia de seguran\xE7a aparecer\xE1 aqui ap\xF3s a exporta\xE7\xE3o\u2026",
      optBackupImportBtn: "Importar uma c\xF3pia de seguran\xE7a",
      optBackupInPlaceholder: "Cole aqui um bloco -----BEGIN QSEAL BACKUP-----\u2026",
      optBackupTooShort: "Palavra-passe muito curta (m\xEDnimo 4 caracteres).",
      optBackupGenerating: "A gerar (Argon2id, pode demorar alguns segundos)\u2026",
      optBackupExportOk: "C\xF3pia de seguran\xE7a gerada. Copie este bloco para o seu outro dispositivo.",
      optBackupExportErr: "Falha na exporta\xE7\xE3o.",
      optBackupDecrypting: "A decifrar\u2026",
      optBackupImportOk: "C\xF3pia importada: {identities} identidade(s) e {contacts} contacto(s) adicionados.",
      optBackupImportErr: "Falha na importa\xE7\xE3o.",
      optAboutTitle: "Sobre",
      optAboutText: "Tudo acontece localmente no seu navegador: nenhum dado, chave ou mensagem sai do seu dispositivo. Cifragem h\xEDbrida ML-KEM-768 + AES-256-GCM, assinaturas ML-DSA-65 (padr\xF5es p\xF3s-qu\xE2nticos NIST FIPS 203/204). Projeto pessoal n\xE3o auditado \u2014 n\xE3o usar sozinho para quest\xF5es cr\xEDticas.",
      badgeNewKey: "Nova chave detetada \u2014 {name}",
      badgeKnownKey: "Chave p\xFAblica j\xE1 conhecida",
      badgeNoKey: "Mensagem cifrada \u2014 n\xE3o tem a chave privada correspondente",
      badgeCorrupt: "Mensagem cifrada corrompida ou alterada",
      inlineUndecrypted: "[mensagem cifrada \u2014 ileg\xEDvel]",
      badgeValidSig: "Decifrada \u2014 assinatura v\xE1lida",
      badgeUnknownSigner: "Decifrada \u2014 signat\xE1rio desconhecido, assinatura n\xE3o verific\xE1vel",
      badgeInvalidSig: "Decifrada \u2014 assinatura INV\xC1LIDA",
      badgeDecryptedNoSig: "Decifrada (n\xE3o assinada)",
      signedValid: "Assinatura v\xE1lida",
      signedInvalid: "Assinatura INV\xC1LIDA",
      signedUnknown: "Signat\xE1rio desconhecido \u2014 assinatura n\xE3o verific\xE1vel",
      panelKeyDetectedTitle: "Chave p\xFAblica detetada",
      panelMetaKeyId: "KeyID",
      panelMetaStatus: "Estado",
      panelMetaSite: "Site",
      panelStatusAdded: "adicionada ao chaveiro",
      panelStatusKnown: "j\xE1 conhecida",
      panelAutoDetectedName: "Nome detetado automaticamente: {name}",
      panelRenameHint: "Renomeie este contacto nas op\xE7\xF5es da extens\xE3o.",
      panelUnreadable: "conte\xFAdo ileg\xEDvel sem a chave privada",
      panelSigner: "Signat\xE1rio",
      pseudoLabel: "Nome associado a esta chave",
      pseudoSaved: "Guardado \u2713",
      pseudoOk: "OK",
      toolbarTitle: "QSeal",
      modeEncrypt: "Cifrar",
      modeSign: "Assinar",
      modeBoth: "Cifrar+Assinar",
      panelTabMessage: "Mensagem",
      panelTabFile: "Ficheiro",
      filePanelDownloadBtn: "Processar e transferir",
      filePanelTimestamp: "Carimbo temporal (data + impressão assinadas)",
      filePanelProofOnly: "Prova leve: só a impressão digital, sem o ficheiro",
      filePanelTimestamped: "carimbado em {date}",
      filePanelErrNoFile: "Escolha um ficheiro.",
      panelErrNoOp: "Marque pelo menos Cifrar ou Assinar.",
      toolbarRecipient: "Destinat\xE1rio",
      toolbarRecipientsGroup: "Destinat\xE1rios (grupo)",
      toolbarSignAs: "Assinar como",
      toolbarNoContacts: "Ainda n\xE3o foi detetada nenhuma chave de destinat\xE1rio nesta p\xE1gina. Pode assinar sozinho, ou colar/partilhar uma chave p\xFAblica.",
      toolbarCopyKey: "Copiar minha chave p\xFAblica",
      toolbarCopyKeyOk: "Chave p\xFAblica copiada \u2014 cole-a na conversa.",
      toolbarApply: "Aplicar",
      toolbarApplying: "A aplicar\u2026",
      toolbarVisibleSig: "Assinatura vis\xEDvel (n\xE3o furtiva)",
      toolbarErrEmpty: "O campo est\xE1 vazio.",
      toolbarErrNoRecipient: "Escolha um destinat\xE1rio (ou mude para o modo Assinar).",
      toolbarErrUnknown: "Erro desconhecido.",
      toolbarWriteFailedCopied: "Este site bloqueia a escrita autom\xE1tica neste campo. Resultado copiado \u2014 cole com Ctrl+V.",
      toolbarFabTitle: "QSeal \u2014 cifrar / assinar este campo",
      onThisSite: "neste site",
      stealthDetectedHint: "Chave detetada automaticamente, escondida numa mensagem (sem bloco vis\xEDvel).",
      optStealthLabel: "Partilha autom\xE1tica invis\xEDvel",
      optStealthDesc: "Quando ativado, adiciona discretamente a sua chave p\xFAblica (invis\xEDvel no ecr\xE3) \xE0 primeira mensagem enviada num novo site, para que outros utilizadores do QSeal o detetem automaticamente.",
      optStealthExceptionsTitle: "Exce\xE7\xF5es por site",
      optStealthExceptionsHint: "For\xE7a a partilha autom\xE1tica invis\xEDvel ativada ou desativada para um site espec\xEDfico, independentemente da defini\xE7\xE3o geral acima.",
      optStealthExceptionHostPlaceholder: "exemplo.com",
      optStealthExceptionAdd: "Adicionar",
      optStealthExceptionsEmpty: "Nenhuma exce\xE7\xE3o definida.",
      stealthModeEnabled: "Ativado",
      stealthModeDisabled: "Desativado",
      optEphemeralTitle: "Chaves tempor\xE1rias (partilha invis\xEDvel)",
      optEphemeralHint: "\xC9 gerada uma nova chave a cada novo site ou recarregamento de p\xE1gina para a partilha invis\xEDvel. Se ningu\xE9m responder, \xE9 substitu\xEDda sem ser guardada. As listadas aqui foram usadas pelo menos uma vez e s\xE3o mantidas para permitir decifrar respostas tardias."
    }
  };

  // src/i18n/index.ts
  var current = DEFAULT_LANG;
  var initialized = false;
  function detectFromBrowser() {
    try {
      const ui = import_webextension_polyfill3.default.i18n?.getUILanguage?.() ?? (typeof navigator !== "undefined" ? navigator.language : "");
      const short = (ui || "").slice(0, 2).toLowerCase();
      if (LANGS.some((l) => l.code === short)) return short;
    } catch {
    }
    return DEFAULT_LANG;
  }
  var STORAGE_KEY2 = "qseal-lang";
  async function initI18n() {
    try {
      let stored;
      try {
        const s = await import_webextension_polyfill3.default.storage.sync.get(STORAGE_KEY2);
        stored = s[STORAGE_KEY2];
      } catch {
      }
      if (!stored) {
        const l = await import_webextension_polyfill3.default.storage.local.get(STORAGE_KEY2);
        stored = l[STORAGE_KEY2];
      }
      if (stored && LANGS.some((l) => l.code === stored)) {
        current = stored;
      } else {
        current = detectFromBrowser();
      }
    } catch {
      current = detectFromBrowser();
    }
    initialized = true;
    return current;
  }
  function t(key, vars) {
    if (!initialized) current = detectFromBrowser();
    const dict = STRINGS[current] ?? STRINGS[DEFAULT_LANG];
    let str = dict[key] ?? STRINGS[DEFAULT_LANG][key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
    return str;
  }

  // src/content/detect.ts
  var lastHash = /* @__PURE__ */ new WeakMap();
  var badgeFor = /* @__PURE__ */ new WeakMap();
  function quickHash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) | 0;
    return h + ":" + s.length;
  }
  var USERNAME_SELECTOR = [
    '[class*="username" i]',
    '[class*="user-name" i]',
    '[class*="author" i]',
    '[class*="display-name" i]',
    '[class*="displayname" i]',
    '[class*="nickname" i]',
    '[class*="handle" i]',
    '[class*="sender" i]',
    "[data-username]",
    "[data-author]",
    "[data-user]"
  ].join(",");
  function looksLikeName(text) {
    const txt = text.trim();
    if (!txt || txt.length > 40) return false;
    if (txt.includes("-----BEGIN")) return false;
    if (/^\d+$/.test(txt)) return false;
    return true;
  }
  function findNearbyUsername(el) {
    let container = el;
    for (let depth = 0; depth < 6 && container; depth++) {
      const candidates = container.querySelectorAll(USERNAME_SELECTOR);
      for (const c of Array.from(candidates)) {
        if (c === el || el.contains(c) || c.contains(el)) continue;
        const text = (c.textContent || "").trim();
        if (looksLikeName(text)) return text.slice(0, 40);
      }
      container = container.parentElement;
    }
    let sib = el.previousElementSibling;
    let hops = 0;
    while (sib && hops < 4) {
      if (["A", "STRONG", "B", "SPAN"].includes(sib.tagName)) {
        const text = (sib.textContent || "").trim();
        if (looksLikeName(text) && text.split(/\s+/).length <= 4) return text.slice(0, 40);
      }
      sib = sib.previousElementSibling;
      hops++;
    }
    return null;
  }
  function isLeafCandidate(el) {
    if (el.children.length > 0) return false;
    const text = el.textContent || "";
    if (text.indexOf("-----BEGIN QSEAL") === -1 && !containsInvisiblePayload(text)) return false;
    if (el.closest("[data-qseal-panel-host]")) return false;
    const tag = el.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT") return false;
    return true;
  }
  function collectCandidates(root) {
    const out = [];
    const check = (el) => {
      if (isLeafCandidate(el)) out.push(el);
    };
    if (root instanceof Element) {
      if (isLeafCandidate(root)) out.push(root);
      root.querySelectorAll("*").forEach(check);
    } else if (root instanceof Document || root instanceof DocumentFragment) {
      root.querySelectorAll("*").forEach(check);
    }
    return out;
  }
  function setBadge(el, badge) {
    const old = badgeFor.get(el);
    if (old) old.remove();
    el.insertAdjacentElement("afterend", badge);
    badgeFor.set(el, badge);
  }
  function meta(rows) {
    return rows.map(([k, v]) => `<div class="qs-meta"><b style="color:#c7cad1">${k}:</b> ${escapeHtml(v)}</div>`).join("");
  }
  function pseudoEditorHtml(currentLabel) {
    return `
    <div class="qs-row" style="margin-top:8px">
      <div class="qs-label">${t("pseudoLabel")}</div>
      <div style="display:flex;gap:6px">
        <input class="qs-select qs-pseudo-input" style="flex:1" value="${escapeAttr(currentLabel)}" maxlength="40" />
        <button class="qs-btn qs-primary qs-pseudo-save" style="flex:0 0 auto;padding:6px 10px">${t("pseudoOk")}</button>
      </div>
      <div class="qs-meta qs-pseudo-status"></div>
    </div>`;
  }
  function wirePseudoEditor(wrap, keyId) {
    const input = wrap.querySelector(".qs-pseudo-input");
    const btn2 = wrap.querySelector(".qs-pseudo-save");
    const status = wrap.querySelector(".qs-pseudo-status");
    if (!input || !btn2) return;
    const save = async () => {
      const label = input.value.trim();
      if (!label) return;
      await send({ type: "rename-contact", keyId, label });
      if (status) {
        status.style.color = "#4ade80";
        status.textContent = t("pseudoSaved");
        setTimeout(() => status.textContent = "", 1600);
      }
    };
    btn2.addEventListener("click", save);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") save();
    });
  }
  async function handlePublicKey(el, raw) {
    const guessedName = findNearbyUsername(el);
    const res = await send({
      type: "auto-detect-public-key",
      raw,
      host: location.hostname,
      suggestedLabel: guessedName ?? void 0
    });
    if (!res.ok || !res.data) return;
    const badgeTitle = res.data.isNew ? t("badgeNewKey", { name: guessedName ?? res.data.label }) : t("badgeKnownKey");
    const badge = makeBadge("key", badgeTitle, (ev) => {
      openPanel(ev.currentTarget, (wrap, close) => {
        wrap.innerHTML = `
        <div class="qs-title"><span>${t("panelKeyDetectedTitle")}</span><span class="qs-close">\u2715</span></div>
        ${meta([[t("panelMetaKeyId"), res.data.keyId], [t("panelMetaStatus"), res.data.isNew ? t("panelStatusAdded") : t("panelStatusKnown")], [t("panelMetaSite"), location.hostname]])}
        ${guessedName ? `<div class="qs-meta">${t("panelAutoDetectedName", { name: escapeHtml(guessedName) })}</div>` : ""}
        ${pseudoEditorHtml(res.data.label)}
      `;
        wrap.querySelector(".qs-close").addEventListener("click", close);
        wirePseudoEditor(wrap, res.data.keyId);
      });
    });
    setBadge(el, badge);
  }
  async function handleMessage(el, raw) {
    const res = await send({ type: "decrypt", raw });
    console.log("[QSeal] decrypt result:", res);
    if (!res.ok || !res.data) return;
    const d = res.data;
    let state = "unknown";
    let title = "";
    if (d.status === "no-key") {
      state = "locked";
      title = t("badgeNoKey");
      el.textContent = (el.textContent || "").replace(raw, t("inlineUndecrypted"));
    } else if (d.status === "wrong-key" || d.status === "corrupt") {
      state = "invalid";
      title = t("badgeCorrupt");
      el.textContent = (el.textContent || "").replace(raw, t("inlineUndecrypted"));
    } else if (d.status === "decrypted") {
      if (d.signerKeyId) {
        if (d.signatureValid) {
          state = "valid";
          title = t("badgeValidSig");
        } else if (d.signerKnown === false) {
          state = "unknown";
          title = t("badgeUnknownSigner");
        } else {
          state = "invalid";
          title = t("badgeInvalidSig");
        }
      } else {
        state = "unlocked";
        title = t("badgeDecryptedNoSig");
      }
      if (typeof d.plaintext === "string") {
        el.textContent = (el.textContent || "").replace(raw, d.plaintext);
      }
    }
    const badge = makeBadge(state, title, (ev) => {
      openPanel(ev.currentTarget, (wrap, close) => {
        const rows = [];
        if (d.signerKeyId) rows.push([t("panelSigner"), d.signerLabel ?? d.signerKeyId]);
        wrap.innerHTML = `
        <div class="qs-title"><span>${title}</span><span class="qs-close">\u2715</span></div>
        ${d.status === "decrypted" ? "" : `<div class="qs-plain" style="color:#9aa0a6">${t("panelUnreadable")}</div>`}
        ${meta(rows)}
        ${d.signerKeyId && d.signerKnown !== false ? pseudoEditorHtml(d.signerLabel ?? "") : ""}
      `;
        wrap.querySelector(".qs-close").addEventListener("click", close);
        if (d.signerKeyId && d.signerKnown !== false) wirePseudoEditor(wrap, d.signerKeyId);
      });
    });
    setBadge(el, badge);
  }
  async function handleSigned(el, raw) {
    const res = await send({ type: "verify", raw });
    if (!res.ok || !res.data) return;
    const d = res.data;
    const state = d.valid ? "valid" : d.signerKnown ? "invalid" : "unknown";
    const title = d.valid ? t("signedValid") : d.signerKnown ? t("signedInvalid") : t("signedUnknown");
    if (typeof d.plaintext === "string") {
      el.textContent = (el.textContent || "").replace(raw, d.plaintext);
    }
    const badge = makeBadge(state, title, (ev) => {
      openPanel(ev.currentTarget, (wrap, close) => {
        wrap.innerHTML = `
        <div class="qs-title"><span>${title}</span><span class="qs-close">\u2715</span></div>
        <div class="qs-plain">${escapeHtml(d.plaintext)}</div>
        ${meta([[t("panelSigner"), d.signerLabel ?? d.signerKeyId]])}
        ${d.signerKnown ? pseudoEditorHtml(d.signerLabel ?? "") : ""}
      `;
        wrap.querySelector(".qs-close").addEventListener("click", close);
        if (d.signerKnown) wirePseudoEditor(wrap, d.signerKeyId);
      });
    });
    setBadge(el, badge);
  }
  function escapeHtml(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }
  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, "&quot;");
  }
  async function handleStealthKey(el, text) {
    const res = await send({ type: "detect-stealth-text", text, host: location.hostname });
    if (!res.ok || !res.data) return;
    const badge = makeBadge("key", res.data.isNew ? t("badgeNewKey", { name: res.data.label }) : t("badgeKnownKey"), (ev) => {
      openPanel(ev.currentTarget, (wrap, close) => {
        wrap.innerHTML = `
        <div class="qs-title"><span>${t("panelKeyDetectedTitle")}</span><span class="qs-close">\u2715</span></div>
        ${meta([[t("panelMetaKeyId"), res.data.keyId], [t("panelMetaStatus"), res.data.isNew ? t("panelStatusAdded") : t("panelStatusKnown")], [t("panelMetaSite"), location.hostname]])}
        <div class="qs-meta">${t("stealthDetectedHint")}</div>
        ${pseudoEditorHtml(res.data.label)}
      `;
        wrap.querySelector(".qs-close").addEventListener("click", close);
        wirePseudoEditor(wrap, res.data.keyId);
      });
    });
    setBadge(el, badge);
  }
  async function handleStealthSigned(el, raw) {
    const res = await send({ type: "verify", raw });
    if (!res.ok || !res.data || res.data.format !== "stealth") return false;
    const d = res.data;
    const state = d.valid ? "valid" : d.signerKnown ? "invalid" : "unknown";
    const title = d.valid ? t("signedValid") : d.signerKnown ? t("signedInvalid") : t("signedUnknown");
    if (typeof d.plaintext === "string") {
      el.textContent = (el.textContent || "").replace(raw, d.plaintext);
    }
    const badge = makeBadge(state, title, (ev) => {
      openPanel(ev.currentTarget, (wrap, close) => {
        wrap.innerHTML = `
        <div class="qs-title"><span>${title}</span><span class="qs-close">\u2715</span></div>
        <div class="qs-plain">${escapeHtml(d.plaintext)}</div>
        ${meta([[t("panelSigner"), d.signerLabel ?? d.signerKeyId]])}
        ${d.signerKnown ? pseudoEditorHtml(d.signerLabel ?? "") : ""}
      `;
        wrap.querySelector(".qs-close").addEventListener("click", close);
        if (d.signerKnown) wirePseudoEditor(wrap, d.signerKeyId);
      });
    });
    setBadge(el, badge);
    return true;
  }
  async function handleSessionMessage(el, raw) {
    const res = await send({ type: "decrypt-session", raw });
    if (!res.ok || !res.data) return;
    const d = res.data;
    if (d.status === "no-session") return;
    if (d.status !== "ok" || typeof d.plaintext !== "string") {
      el.textContent = (el.textContent || "").replace(raw, t("inlineUndecrypted"));
      setBadge(el, makeBadge("invalid", t("badgeCorrupt"), () => {
      }));
      return;
    }
    el.textContent = (el.textContent || "").replace(raw, d.plaintext);
    const title = t("badgeDecryptedNoSig");
    const badge = makeBadge("unlocked", title, (ev) => {
      openPanel(ev.currentTarget, (wrap, close) => {
        wrap.innerHTML = `<div class="qs-title"><span>${title}</span><span class="qs-close">\u2715</span></div>
        ${meta([[t("panelSender"), d.senderKeyId ?? "?"]])}`;
        wrap.querySelector(".qs-close").addEventListener("click", close);
      });
    });
    setBadge(el, badge);
  }
  async function handleSessionSigned(el, raw) {
    const res = await send({ type: "verify-session-signed", raw });
    if (!res.ok || !res.data) return;
    const d = res.data;
    if (d.status === "no-session") return;
    const valid = d.status === "ok";
    const title = valid ? t("badgeSigValid") : t("badgeSigInvalid");
    const kind = valid ? "valid" : "invalid";
    if (d.plaintext) el.textContent = (el.textContent || "").replace(raw, d.plaintext);
    const badge = makeBadge(kind, title, (ev) => {
      openPanel(ev.currentTarget, (wrap, close) => {
        wrap.innerHTML = `<div class="qs-title"><span>${title}</span><span class="qs-close">\u2715</span></div>
        ${meta([[t("panelSigner"), d.senderKeyId ?? "?"]])}`;
        wrap.querySelector(".qs-close").addEventListener("click", close);
      });
    });
    setBadge(el, badge);
  }
  async function processElement(el, text) {
    const sessionSignedBlocks = scanForSessionSignedBlocks(text);
    if (sessionSignedBlocks.length > 0) {
      await handleSessionSigned(el, sessionSignedBlocks[0].raw);
      return;
    }
    const sessionBlocks = scanForSessionBlocks(text);
    if (sessionBlocks.length > 0) {
      await handleSessionMessage(el, sessionBlocks[0].raw);
      return;
    }
    const blocks = scanForBlocks(text);
    if (blocks.length > 0) {
      const b = blocks[0];
      if (b.kind === "public-key") await handlePublicKey(el, b.raw);
      else if (b.kind === "message") await handleMessage(el, b.raw);
      else await handleSigned(el, b.raw);
      return;
    }
    if (containsInvisiblePayload(text)) {
      const wasSig = await handleStealthSigned(el, text);
      if (!wasSig) await handleStealthKey(el, text);
    }
  }
  var scanTimer;
  var pendingRoots = /* @__PURE__ */ new Set();
  function scheduleScan(root = document.body) {
    pendingRoots.add(root);
    if (scanTimer) return;
    scanTimer = window.setTimeout(() => {
      scanTimer = void 0;
      const roots = Array.from(pendingRoots);
      pendingRoots.clear();
      for (const r of roots) {
        const candidates = collectCandidates(r);
        for (const el of candidates) {
          const text = el.textContent || "";
          const h = quickHash(text);
          if (lastHash.get(el) === h) continue;
          lastHash.set(el, h);
          void processElement(el, text);
        }
      }
    }, 400);
  }
  function startObserving() {
    if (document.body) scheduleScan(document.body);
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "characterData" && m.target.parentElement) scheduleScan(m.target.parentElement);
        else if (m.addedNodes.length) m.addedNodes.forEach((n) => scheduleScan(n));
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  }

  // src/content/toolbar.ts
  var TEXT_INPUT_TYPES = /* @__PURE__ */ new Set(["text", "search", "url", "tel", ""]);
  function isEditable(el) {
    if (!el) return false;
    if (el instanceof HTMLTextAreaElement) return true;
    if (el instanceof HTMLInputElement) return TEXT_INPUT_TYPES.has(el.type);
    if (el instanceof HTMLElement && el.isContentEditable) return true;
    return false;
  }
  function isSensitiveField(el) {
    if (!(el instanceof HTMLElement)) return false;
    if (el instanceof HTMLInputElement) {
      const type = (el.type || "").toLowerCase();
      if (type === "password" || type === "email") return true;
      const ac = (el.autocomplete || el.getAttribute("autocomplete") || "").toLowerCase();
      if (["username", "current-password", "new-password", "one-time-code", "email"].some((x) => ac.includes(x))) return true;
    }
    const name = ((el.getAttribute("name") || "") + " " + (el.id || "") + " " + (el.getAttribute("placeholder") || "") + " " + (el.getAttribute("aria-label") || "")).toLowerCase();
    if (/email|e-mail|passw|mot de passe|login|identifiant|signin|sign-in|connexion/.test(name)) return true;
    let owningForm = el.closest("form");
    if (!owningForm) {
      const labelledBy = el.getAttribute("aria-labelledby");
      if (labelledBy) {
        const labelEl = document.getElementById(labelledBy);
        if (labelEl && /email|e-mail|mot de passe|password|identifiant|login/i.test(labelEl.textContent || "")) return true;
      }
    }
    if (owningForm) {
      const hasPasswordInput = !!owningForm.querySelector('input[type="password"]');
      if (hasPasswordInput) return true;
    }
    return false;
  }
  var QS_INVISIBLE_BMP = /* @__PURE__ */ new Set([
    "\u200B",
    "\u200C",
    "\u200D",
    "\u2060",
    "\u2061",
    "\u2062",
    "\u2063",
    "\u2064",
    "\uFE00",
    "\uFE01",
    "\uFE02",
    "\uFE03",
    "\uFE04",
    "\uFE05",
    "\uFE06",
    "\uFE07",
    "\uFE08",
    "\uFE09",
    "\uFE0A",
    "\uFE0B",
    "\uFE0C",
    "\uFE0D",
    "\uFE0E",
    "\uFE0F",
    "\u034F",
    "\uFEFF",
    "\u180B",
    "\u180C",
    "\u180D",
    "\uFFF9",
    "\uFFFA",
    "\uFFFB"
  ]);
  function stripQSInvisible(text) {
    let out = "";
    for (const ch of text) {
      if (QS_INVISIBLE_BMP.has(ch)) continue;
      const cp = ch.codePointAt(0) ?? 0;
      if (cp >= 917760 && cp <= 917999) continue;
      out += ch;
    }
    return out;
  }
  function readValue(el) {
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return el.value;
    return stripQSInvisible(el.innerText);
  }
  async function writeValue(el, text) {
    const norm = (s) => s.replace(/\r\n/g, "\n").trim();
    const target = norm(text);
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) {
      const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
      setter ? setter.call(el, text) : el.value = text;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      await new Promise((r) => setTimeout(r, 20));
      return norm(readValue(el)) === target;
    }
    el.focus();
    const rawNow = () => el.innerText;
    const selectAllInEl = () => {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand("selectAll", false);
    };
    const checkSuccess = () => norm(rawNow()) === target;
    const log = (step, extra) => {
      try {
        console.debug("[QSeal] writeValue step:", step, { now: rawNow(), matches: checkSuccess(), ...extra });
      } catch {
      }
    };
    selectAllInEl();
    await new Promise((r) => setTimeout(r, 0));
    const wasEmpty = rawNow().trim().length === 0;
    if (!wasEmpty) {
      let cleared = false;
      try {
        selectAllInEl();
        document.execCommand("delete", false);
        await new Promise((r) => setTimeout(r, 30));
        cleared = rawNow().trim().length === 0;
      } catch (e) {
        log("clear via execCommand delete THREW", { error: String(e) });
      }
      if (!cleared) {
        try {
          el.textContent = "";
          el.dispatchEvent(new InputEvent("beforeinput", { bubbles: true, cancelable: true, inputType: "deleteContentBackward" }));
          el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "deleteContentBackward" }));
          await new Promise((r) => setTimeout(r, 30));
          cleared = rawNow().trim().length === 0;
        } catch (e) {
          log("clear via textContent THREW", { error: String(e) });
        }
      }
      log("clear attempt", { cleared });
      if (!cleared) {
        return false;
      }
    }
    try {
      const ok = document.execCommand("insertText", false, text);
      if (ok) {
        await new Promise((r) => setTimeout(r, 40));
        log("execCommand insertText");
        if (checkSuccess()) return true;
      }
    } catch (e) {
      log("execCommand insertText THREW", { error: String(e) });
    }
    try {
      const dt = new DataTransfer();
      dt.setData("text/plain", text);
      el.dispatchEvent(new InputEvent("beforeinput", { bubbles: true, cancelable: true, inputType: "insertFromPaste", data: text }));
      const pasteEvt = new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData: dt });
      const notPrevented = el.dispatchEvent(pasteEvt);
      if (!notPrevented) {
        await new Promise((r) => setTimeout(r, 60));
        log("synthetic paste");
        if (checkSuccess()) return true;
      }
    } catch (e) {
      log("synthetic paste THREW", { error: String(e) });
    }
    if (rawNow().trim().length > 0) {
      log("giving up: field not empty after failed insertion attempts, refusing to risk a merged result");
      return false;
    }
    el.textContent = text;
    el.dispatchEvent(new InputEvent("beforeinput", { bubbles: true, cancelable: true, inputType: "insertText", data: text }));
    el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: text }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    await new Promise((r) => setTimeout(r, 60));
    log("forced textContent replace");
    return checkSuccess();
  }
  function setFieldBusy(field, busy) {
    if (field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) {
      field.disabled = busy;
    } else if (field instanceof HTMLElement) {
      if (busy) field.dataset.qsealBusy = "1";
      else delete field.dataset.qsealBusy;
    }
  }
  var btn = null;
  var currentField = null;
  function ensureButton() {
    if (btn) return btn;
    const isLight = getResolvedTheme() === "light";
    const bg = isLight ? "#ffffff" : "#1c1f26";
    const bgHover = isLight ? "#eef0f3" : "#262a33";
    const ring = isLight ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.08)";
    const iconColor = isLight ? "#2563eb" : "#8ab4ff";
    btn = document.createElement("div");
    btn.setAttribute("data-qseal-fab", "1");
    btn.title = t("toolbarFabTitle");
    btn.style.cssText = [
      "position:fixed",
      "z-index:2147483647",
      "width:26px",
      "height:26px",
      "border-radius:8px",
      `background:${bg}`,
      `box-shadow:0 2px 10px rgba(0,0,0,.25), 0 0 0 1px ${ring}`,
      "display:none",
      "align-items:center",
      "justify-content:center",
      "cursor:pointer",
      "transition:transform .1s ease",
      "padding:0",
      "margin:0",
      "border:none"
    ].join(";");
    btn.innerHTML = `<span style="width:15px;height:15px;display:block">${iconSvgHtml("key").replace("#2563eb", iconColor)}</span>`;
    btn.addEventListener("mousedown", (e) => e.preventDefault());
    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "scale(1.08)";
      btn.style.background = bgHover;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "scale(1)";
      btn.style.background = bg;
    });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (currentField) openCryptoPanel(currentField);
    });
    document.documentElement.appendChild(btn);
    return btn;
  }
  function positionButton(field) {
    const b = ensureButton();
    const r = field.getBoundingClientRect();
    b.style.display = "flex";
    b.style.top = Math.max(4, r.top + 4) + "px";
    b.style.left = Math.min(window.innerWidth - 30, r.right - 30) + "px";
  }
  function hideButton() {
    if (btn) btn.style.display = "none";
  }
  function isSearchLikeField(el) {
    if (!(el instanceof HTMLElement)) return false;
    if (el instanceof HTMLInputElement && (el.type || "").toLowerCase() === "search") return true;
    const role = (el.getAttribute("role") || "").toLowerCase();
    if (role === "searchbox" || role === "search") return true;
    if (el.closest('[role="search"]')) return true;
    if (el.closest("search")) return true;
    const name = ((el.getAttribute("name") || "") + " " + (el.id || "") + " " + (el.getAttribute("placeholder") || "") + " " + (el.getAttribute("aria-label") || "") + " " + (el.className || "")).toLowerCase();
    if (/\brecherch|\bsearch/.test(name)) return true;
    const form = el.closest("form");
    if (form) {
      const formRole = (form.getAttribute("role") || "").toLowerCase();
      if (formRole === "search") return true;
      if (/search|recherch/i.test(form.getAttribute("action") || "")) return true;
    }
    return false;
  }
  function bytesToB64(bytes) {
    let bin = "";
    const chunk = 32768;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }
  function readFileBytes(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(new Uint8Array(reader.result));
      reader.onerror = () => reject(reader.error || new Error("read failed"));
      reader.readAsArrayBuffer(file);
    });
  }
  function detectImgFmt(bytes) {
    if (bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "jpeg";
    if (bytes.length >= 8 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71 && bytes[4] === 13 && bytes[5] === 10 && bytes[6] === 26 && bytes[7] === 10) return "png";
    if (bytes.length >= 12 && bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) return "webp";
    if (bytes.length >= 6 && bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 56 && (bytes[4] === 55 || bytes[4] === 57) && bytes[5] === 97) return "gif";
    return null;
  }
  var WEBP_META_CHUNKS = /* @__PURE__ */ new Set(["EXIF", "XMP ", "ICCP"]);
  function stripWebp(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const kept = [];
    let removed = 0;
    let i = 12;
    while (i + 8 <= bytes.length) {
      const tag = String.fromCharCode(bytes[i], bytes[i + 1], bytes[i + 2], bytes[i + 3]);
      const size = view.getUint32(i + 4, true);
      const padded = size + (size % 2);
      const end = i + 8 + padded;
      if (end > bytes.length) break;
      if (WEBP_META_CHUNKS.has(tag)) {
        removed++;
      } else {
        const chunk = bytes.slice(i, end);
        if (tag === "VP8X" && chunk.length >= 9) chunk[8] &= ~44;
        kept.push(chunk);
      }
      i = end;
    }
    if (!kept.length) return { bytes, removed: 0 };
    let payloadLen = 4;
    for (const c of kept) payloadLen += c.length;
    const out = new Uint8Array(8 + payloadLen);
    out.set([82, 73, 70, 70], 0);
    new DataView(out.buffer).setUint32(4, payloadLen, true);
    out.set([87, 69, 66, 80], 8);
    let off = 12;
    for (const c of kept) {
      out.set(c, off);
      off += c.length;
    }
    return { bytes: out, removed };
  }
  function stripGif(bytes) {
    const out = [];
    let removed = 0;
    for (let k = 0; k < 6; k++) out.push(bytes[k]);
    for (let k = 6; k < 13; k++) out.push(bytes[k]);
    let i = 13;
    const flags = bytes[10];
    if (flags & 128) {
      const gctSize = 3 * (1 << ((flags & 7) + 1));
      for (let k = i; k < i + gctSize && k < bytes.length; k++) out.push(bytes[k]);
      i += gctSize;
    }
    const skipSubBlocks = (pos) => {
      while (pos < bytes.length) {
        const len = bytes[pos];
        pos += 1 + len;
        if (len === 0) break;
      }
      return pos;
    };
    while (i < bytes.length) {
      const b = bytes[i];
      if (b === 59) {
        out.push(59);
        i++;
        break;
      }
      if (b === 33) {
        const label = bytes[i + 1];
        const end = skipSubBlocks(i + 2);
        let isLoopExt = false;
        if (label === 255 && bytes[i + 2] === 11) {
          isLoopExt = String.fromCharCode(...bytes.slice(i + 3, i + 11)) === "NETSCAPE";
        }
        if (label === 254 || label === 255 && !isLoopExt) {
          removed++;
        } else {
          for (let k = i; k < end; k++) out.push(bytes[k]);
        }
        i = end;
        continue;
      }
      if (b === 44) {
        const lctFlags = bytes[i + 9];
        let end = i + 10;
        if (lctFlags & 128) end += 3 * (1 << ((lctFlags & 7) + 1));
        end += 1;
        end = skipSubBlocks(end);
        for (let k = i; k < end; k++) out.push(bytes[k]);
        i = end;
        continue;
      }
      for (let k = i; k < bytes.length; k++) out.push(bytes[k]);
      i = bytes.length;
    }
    return { bytes: Uint8Array.from(out), removed };
  }
  var JPEG_META_MARKERS = /* @__PURE__ */ new Set([225, 237, 236, 254]);
  function stripJpeg(bytes) {
    const out = [255, 216];
    let removed = 0;
    let i = 2;
    while (i + 1 < bytes.length) {
      if (bytes[i] !== 255) {
        for (let j = i; j < bytes.length; j++) out.push(bytes[j]);
        return { bytes: Uint8Array.from(out), removed };
      }
      let markerPos = i + 1;
      while (bytes[markerPos] === 255) markerPos++;
      const marker = bytes[markerPos];
      i = markerPos + 1;
      if (marker === 216 || marker === 1 || marker >= 208 && marker <= 215) {
        out.push(255, marker);
        continue;
      }
      if (marker === 217) {
        out.push(255, marker);
        break;
      }
      if (marker === 218) {
        out.push(255, marker);
        for (let j = i; j < bytes.length; j++) out.push(bytes[j]);
        break;
      }
      if (i + 1 >= bytes.length) break;
      const len = bytes[i] << 8 | bytes[i + 1];
      const segEnd = i + len;
      if (JPEG_META_MARKERS.has(marker)) {
        removed++;
      } else {
        out.push(255, marker);
        for (let j = i; j < segEnd && j < bytes.length; j++) out.push(bytes[j]);
      }
      i = segEnd;
    }
    return { bytes: Uint8Array.from(out), removed };
  }
  var PNG_META_CHUNKS = /* @__PURE__ */ new Set(["tEXt", "zTXt", "iTXt", "eXIf", "tIME"]);
  function stripPng(bytes) {
    const out = [];
    for (const b of bytes.subarray(0, 8)) out.push(b);
    let removed = 0;
    let i = 8;
    while (i + 8 <= bytes.length) {
      const len = bytes[i] << 24 | bytes[i + 1] << 16 | bytes[i + 2] << 8 | bytes[i + 3];
      const type = String.fromCharCode(bytes[i + 4], bytes[i + 5], bytes[i + 6], bytes[i + 7]);
      const chunkEnd = i + 8 + len + 4;
      if (chunkEnd > bytes.length) {
        for (let j = i; j < bytes.length; j++) out.push(bytes[j]);
        break;
      }
      if (PNG_META_CHUNKS.has(type)) {
        removed++;
      } else {
        for (let j = i; j < chunkEnd; j++) out.push(bytes[j]);
      }
      i = chunkEnd;
      if (type === "IEND") break;
    }
    return { bytes: Uint8Array.from(out), removed };
  }
  function stripMeta(bytes) {
    const fmt = detectImgFmt(bytes);
    try {
      if (fmt === "jpeg") return { ...stripJpeg(bytes), supported: true };
      if (fmt === "png") return { ...stripPng(bytes), supported: true };
      if (fmt === "webp") return { ...stripWebp(bytes), supported: true };
      if (fmt === "gif") return { ...stripGif(bytes), supported: true };
    } catch {
      return { bytes, removed: 0, supported: false };
    }
    return { bytes, removed: 0, supported: false };
  }
  var qsealSyntheticChange = /* @__PURE__ */ new WeakSet();
  var qsealFileBadges = /* @__PURE__ */ new Map();
  function hideFileBadge(input) {
    const b = qsealFileBadges.get(input);
    if (b) b.style.display = "none";
  }
  function showFileEncryptBadge(input) {
    let b = qsealFileBadges.get(input);
    if (!b) {
      b = document.createElement("div");
      b.setAttribute("data-qseal-file-badge", "1");
      b.title = t("fileBadgeTitle");
      const isLight = getResolvedTheme() === "light";
      const bg = isLight ? "#ffffff" : "#1c1f26";
      const ring = isLight ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.08)";
      const iconColor = isLight ? "#2563eb" : "#8ab4ff";
      b.style.cssText = [
        "position:fixed",
        "z-index:2147483647",
        "width:24px",
        "height:24px",
        "border-radius:7px",
        `background:${bg}`,
        `box-shadow:0 2px 10px rgba(0,0,0,.25), 0 0 0 1px ${ring}`,
        "display:flex",
        "align-items:center",
        "justify-content:center",
        "cursor:pointer",
        "padding:0",
        "margin:0",
        "border:none"
      ].join(";");
      b.innerHTML = `<span style="width:14px;height:14px;display:block">${iconSvgHtml("key")}</span>`;
      const svgEl = b.querySelector("svg");
      if (svgEl) svgEl.style.color = iconColor;
      b.addEventListener("mousedown", (e) => e.preventDefault());
      b.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        void openFileEncryptPanel(input, b);
      });
      document.documentElement.appendChild(b);
      qsealFileBadges.set(input, b);
    }
    const r = input.getBoundingClientRect();
    const hasSize = r.width > 4 && r.height > 4;
    const anchorRect = hasSize ? r : (input.labels && input.labels[0] ? input.labels[0].getBoundingClientRect() : null);
    if (anchorRect && (anchorRect.width > 0 || anchorRect.height > 0)) {
      b.style.display = "flex";
      b.style.top = Math.max(4, anchorRect.top - 10) + "px";
      b.style.left = Math.max(4, anchorRect.right - 12) + "px";
    } else {
      b.style.display = "flex";
      b.style.top = "12px";
      b.style.right = "12px";
      b.style.left = "";
    }
  }
  async function openFileEncryptPanel(input, anchorEl) {
    const files = Array.from(input.files || []);
    if (!files.length) return;
    const summaryRes = await getSummary();
    const summary = summaryRes.data ?? { identities: [], contacts: [] };
    openPanel(anchorEl, (wrap, close) => {
      const recipientItems = summary.contacts.map((c) => `
      <label class="qs-recipient-item">
        <input type="checkbox" class="qs-file-recipient-cb" value="${c.keyId}" ${summary.contacts.length === 1 ? "checked" : ""} />
        <span class="qs-recipient-name">${escapeHtml2(c.label)}</span>
      </label>`).join("");
      wrap.innerHTML = `
      <div class="qs-title"><span>${t("filePanelTitle")}</span><span class="qs-close">\u2715</span></div>
      <div class="qs-meta" style="margin-bottom:8px">${files.map((f) => escapeHtml2(f.name)).join(", ")}</div>
      <label class="qs-recipient-item" style="margin-bottom:8px">
        <input type="checkbox" class="qs-file-strip" checked />
        <span class="qs-recipient-name">${t("filePanelStripMeta")}</span>
      </label>
      <select class="qs-file-mode" style="width:100%;margin-bottom:8px">
        <option value="sign">${t("filePanelModeSign")}</option>
        <option value="encrypt" ${summary.contacts.length ? "selected" : ""}>${t("filePanelModeEncrypt")}</option>
      </select>
      <div class="qs-file-encrypt-block" style="${summary.contacts.length ? "" : "display:none"}">
        <label class="qs-recipient-item" style="margin-bottom:8px">
          <input type="checkbox" class="qs-file-alsosign" />
          <span class="qs-recipient-name">${t("filePanelAlsoSign")}</span>
        </label>
        ${summary.contacts.length ? `<div class="qs-recipient-list">${recipientItems}</div>` : `<div class="qs-meta">${t("filePanelNoContacts")}</div>`}
      </div>
      <button class="qs-btn qs-primary qs-file-apply" style="width:100%;margin-top:10px">${t("filePanelApply")}</button>
      <div class="qs-error qs-file-status"></div>
      `;
      wrap.querySelector(".qs-close").addEventListener("click", close);
      const modeSelect = wrap.querySelector(".qs-file-mode");
      const encBlock = wrap.querySelector(".qs-file-encrypt-block");
      modeSelect.addEventListener("change", () => {
        encBlock.style.display = modeSelect.value === "encrypt" ? "" : "none";
      });
      wrap.querySelector(".qs-file-apply").addEventListener("click", async () => {
        const statusEl = wrap.querySelector(".qs-file-status");
        statusEl.textContent = "";
        const mode = modeSelect.value;
        const recipientKeyIds = mode === "encrypt" ? Array.from(wrap.querySelectorAll(".qs-file-recipient-cb:checked")).map((cb) => cb.value) : [];
        if (mode === "encrypt" && recipientKeyIds.length === 0) {
          statusEl.textContent = t("filePanelErrNoRecipient");
          return;
        }
        const applyBtn = wrap.querySelector(".qs-file-apply");
        const originalLabel = applyBtn.textContent;
        applyBtn.textContent = t("filePanelApplying");
        applyBtn.setAttribute("disabled", "true");
        try {
          const stripOn = wrap.querySelector(".qs-file-strip").checked;
          const newFiles = [];
          for (const file of files) {
            const originalBytes = await readFileBytes(file);
            const cleaned = stripOn ? stripMeta(originalBytes) : { bytes: originalBytes, supported: true };
            const envelope = { name: file.name, mime: file.type || "application/octet-stream", dataB64: bytesToB64(cleaned.bytes) };
            const plaintext = JSON.stringify(envelope);
            let result;
            if (mode === "sign") {
              result = await send({ type: "sign-plain", plaintext, stealthMode: false });
            } else {
              const alsoSign = wrap.querySelector(".qs-file-alsosign").checked;
              result = await send({ type: "encrypt", plaintext, recipientKeyIds, sign: alsoSign });
            }
            if (!result.ok || !result.data) throw new Error(result.error || "?");
            newFiles.push(new File([result.data.block], `${file.name}.qseal.txt`, { type: "text/plain" }));
          }
          const dt = new DataTransfer();
          newFiles.forEach((f) => dt.items.add(f));
          qsealSyntheticChange.add(input);
          input.files = dt.files;
          input.dispatchEvent(new Event("change", { bubbles: true }));
          input.dispatchEvent(new Event("input", { bubbles: true }));
          hideFileBadge(input);
          statusEl.style.color = "#4ade80";
          statusEl.textContent = t("filePanelDone");
          setTimeout(close, 900);
        } catch (e) {
          statusEl.style.color = "#f87171";
          statusEl.textContent = t("filePanelErrGeneric", { error: e?.message ?? String(e) });
        } finally {
          applyBtn.textContent = originalLabel;
          applyBtn.removeAttribute("disabled");
        }
      });
    });
  }
  function initFileInputs() {
    document.addEventListener("change", (e) => {
      const el = e.target;
      if (!(el instanceof HTMLInputElement) || el.type !== "file") return;
      if (qsealSyntheticChange.has(el)) {
        qsealSyntheticChange.delete(el);
        return;
      }
      if (el.files && el.files.length > 0) {
        showFileEncryptBadge(el);
      } else {
        hideFileBadge(el);
      }
    }, true);
    window.addEventListener("scroll", () => {
      qsealFileBadges.forEach((b, input) => {
        if (b.style.display !== "none") showFileEncryptBadge(input);
      });
    }, true);
  }
  var SLASH_COMMAND = "/clesp";
  function initToolbar() {
    document.addEventListener("focusin", (e) => {
      const el = e.target;
      if (isEditable(el) && !isSensitiveField(el) && !isSearchLikeField(el)) {
        currentField = el;
        positionButton(currentField);
        void maybeAttachStealthKey(currentField);
      } else if (currentField) {
        hideButton();
        currentField = null;
      }
    });
    document.addEventListener("focusout", (e) => {
      setTimeout(() => {
        if (document.activeElement !== currentField && !document.querySelector("[data-qseal-panel-host]")) {
          hideButton();
          currentField = null;
        }
      }, 150);
    });
    document.addEventListener("input", (e) => {
      const el = e.target;
      if (isEditable(el) && !isSensitiveField(el) && !isSearchLikeField(el)) {
        void maybeHandleSlashCommand(el);
      }
    });
    window.addEventListener("scroll", () => {
      if (currentField) positionButton(currentField);
    }, true);
    window.addEventListener("resize", () => {
      if (currentField) positionButton(currentField);
    });
  }
  async function maybeHandleSlashCommand(field) {
    const value = readValue(field);
    const idx = value.indexOf(SLASH_COMMAND);
    if (idx === -1) return;
    const res = await send({ type: "export-default-public-block" });
    if (!res.ok || !res.data) return;
    const current2 = readValue(field);
    const i = current2.indexOf(SLASH_COMMAND);
    if (i === -1) return;
    const replaced = current2.slice(0, i) + res.data.block + current2.slice(i + SLASH_COMMAND.length);
    void writeValue(field, replaced);
  }
  async function maybeAttachStealthKey(field) {
    if (readValue(field).length > 0) return;
    const res = await send({ type: "get-stealth-payload", host: location.hostname });
    if (!res.ok || !res.data?.payload) return;
    if (readValue(field) !== "" || document.activeElement !== field) return;
    void writeValue(field, res.data.payload);
    if (res.data.sessionId !== void 0 && res.data.index !== void 0) {
      void send({ type: "ack-stealth-payload", host: location.hostname, sessionId: res.data.sessionId, index: res.data.index, kind: res.data.kind ?? "key", recipientKeyId: res.data.recipientKeyId });
    }
  }
  async function openCryptoPanel(field) {
    const summaryRes = await getSummary();
    const summary = summaryRes.data ?? { identities: [], contacts: [], defaultKeyByHost: {} };
    const host = location.hostname;
    const hostContacts = summary.contacts.filter((c) => c.seenOnHost === host);
    const otherContacts = summary.contacts.filter((c) => c.seenOnHost !== host);
    const orderedContacts = [...hostContacts, ...otherContacts];
    const remembered = summary.defaultKeyByHost[host];
    const preselected = new Set(remembered && remembered.length ? remembered : hostContacts.map((c) => c.keyId));
    let mode = hostContacts.length ? "both" : "sign";
    openPanel(btn, (wrap, close) => {
      const recipientItems = orderedContacts.map((c) => `
      <label class="qs-recipient-item">
        <input type="checkbox" class="qs-recipient-cb" value="${c.keyId}" ${preselected.has(c.keyId) ? "checked" : ""} />
        <span class="qs-recipient-name">${escapeHtml2(c.label)}</span>
        ${c.seenOnHost === host ? `<span class="qs-recipient-tag">${escapeHtml2(t("onThisSite"))}</span>` : ""}
      </label>`).join("");
      const fileRecipientItems = orderedContacts.map((c) => `
      <label class="qs-recipient-item">
        <input type="checkbox" class="qs-f-recipient-cb" value="${c.keyId}" ${preselected.has(c.keyId) ? "checked" : ""} />
        <span class="qs-recipient-name">${escapeHtml2(c.label)}</span>
      </label>`).join("");
      const identityOptions = summary.identities.map((i) => `<option value="${i.keyId}" ${i.keyId === summary.defaultIdentityKeyId ? "selected" : ""}>${escapeHtml2(i.label)}</option>`).join("");
      const isGroup = orderedContacts.length > 1;
      wrap.innerHTML = `
      <div class="qs-title"><span>${t("toolbarTitle")}</span><span class="qs-close">\u2715</span></div>
      <div class="qs-modes qs-tabs">
        <div class="qs-mode qs-tab qs-active" data-tab="message">${t("panelTabMessage")}</div>
        <div class="qs-mode qs-tab" data-tab="file">${t("panelTabFile")}</div>
      </div>
      <div class="qs-pane" data-pane="message">
      <div class="qs-row qs-row-ops">
        <label class="qs-recipient-item" style="cursor:pointer">
          <input type="checkbox" class="qs-op-encrypt" ${hostContacts.length ? "checked" : ""} />
          <span class="qs-recipient-name">${t("modeEncrypt")}</span>
        </label>
        <label class="qs-recipient-item" style="cursor:pointer">
          <input type="checkbox" class="qs-op-sign" checked />
          <span class="qs-recipient-name">${t("modeSign")}</span>
        </label>
      </div>
      ${summary.contacts.length ? `
      <div class="qs-row qs-row-recipient">
        <div class="qs-label">${isGroup ? t("toolbarRecipientsGroup") : t("toolbarRecipient")}</div>
        <div class="qs-recipient-list">${recipientItems}</div>
      </div>` : `<div class="qs-meta" style="margin-bottom:8px">${t("toolbarNoContacts")}</div>`}
      <div class="qs-row qs-row-addrecipient">
        <div style="display:flex;gap:6px">
          <input class="qs-select qs-addkey-input" style="flex:1" placeholder="${t("toolbarAddKeyPlaceholder")}" />
          <button class="qs-btn qs-ghost qs-addkey-btn" style="flex:0 0 auto;padding:6px 10px">${t("toolbarAddKeyBtn")}</button>
        </div>
        <div class="qs-meta qs-addkey-status"></div>
      </div>
      <div class="qs-row qs-row-identity">
        <div class="qs-label">${t("toolbarSignAs")}</div>
        <select class="qs-select qs-identity">${identityOptions}</select>
      </div>
      <div class="qs-row qs-row-visiblesig" style="display:${mode === "sign" ? "block" : "none"}">
        <label class="qs-recipient-item" style="cursor:pointer">
          <input type="checkbox" class="qs-visiblesig-cb" checked />
          <span class="qs-recipient-name">${t("toolbarVisibleSig")}</span>
        </label>
      </div>
      <div class="qs-btns">
        <button class="qs-btn qs-ghost qs-copykey">${t("toolbarCopyKey")}</button>
        <button class="qs-btn qs-primary qs-apply">${t("toolbarApply")}</button>
      </div>
      <div class="qs-meta qs-error" style="color:#f87171"></div>
      </div>
      <div class="qs-pane" data-pane="file" style="display:none">
        <input type="file" class="qs-select qs-f-input" style="width:100%;margin-bottom:8px;padding:6px" />
        <label class="qs-recipient-item" style="cursor:pointer">
          <input type="checkbox" class="qs-f-strip" checked />
          <span class="qs-recipient-name">${t("filePanelStripMeta")}</span>
        </label>
        <label class="qs-recipient-item" style="cursor:pointer">
          <input type="checkbox" class="qs-f-encrypt" ${summary.contacts.length ? "checked" : ""} />
          <span class="qs-recipient-name">${t("modeEncrypt")}</span>
        </label>
        <label class="qs-recipient-item" style="cursor:pointer">
          <input type="checkbox" class="qs-f-sign" checked />
          <span class="qs-recipient-name">${t("modeSign")}</span>
        </label>
        <label class="qs-recipient-item" style="cursor:pointer">
          <input type="checkbox" class="qs-f-ts" />
          <span class="qs-recipient-name">${t("filePanelTimestamp")}</span>
        </label>
        <label class="qs-recipient-item qs-row-fproof" style="cursor:pointer;display:none;padding-left:18px">
          <input type="checkbox" class="qs-f-proof" />
          <span class="qs-recipient-name">${t("filePanelProofOnly")}</span>
        </label>
        <div class="qs-row qs-row-frecipient" style="margin-top:6px">
          ${summary.contacts.length ? `<div class="qs-label">${isGroup ? t("toolbarRecipientsGroup") : t("toolbarRecipient")}</div><div class="qs-recipient-list">${fileRecipientItems}</div>` : `<div class="qs-meta">${t("filePanelNoContacts")}</div>`}
        </div>
        <button class="qs-btn qs-primary qs-f-apply" style="width:100%;margin-top:10px">${t("filePanelDownloadBtn")}</button>
        <div class="qs-meta qs-f-status" style="color:#f87171"></div>
      </div>
    `;
      wrap.querySelector(".qs-close").addEventListener("click", close);
      const tabEls = wrap.querySelectorAll(".qs-tab");
      const paneEls = wrap.querySelectorAll(".qs-pane");
      tabEls.forEach((tab) => tab.addEventListener("click", () => {
        const name = tab.dataset.tab;
        tabEls.forEach((x) => x.classList.toggle("qs-active", x === tab));
        paneEls.forEach((p) => p.style.display = p.dataset.pane === name ? "block" : "none");
      }));
      const opEnc = wrap.querySelector(".qs-op-encrypt");
      const opSign = wrap.querySelector(".qs-op-sign");
      const syncMode = () => {
        mode = opEnc.checked && opSign.checked ? "both" : opEnc.checked ? "encrypt" : opSign.checked ? "sign" : null;
        wrap.querySelector(".qs-row-recipient")?.style.setProperty("display", opEnc.checked ? "block" : "none");
        wrap.querySelector(".qs-row-identity").style.display = opSign.checked ? "block" : "none";
        const visibleSigRow = wrap.querySelector(".qs-row-visiblesig");
        if (visibleSigRow) visibleSigRow.style.display = opSign.checked && !opEnc.checked ? "block" : "none";
      };
      opEnc.addEventListener("change", syncMode);
      opSign.addEventListener("change", syncMode);
      syncMode();
      const fEnc = wrap.querySelector(".qs-f-encrypt");
      const fSign = wrap.querySelector(".qs-f-sign");
      const syncFileMode = () => {
        const row = wrap.querySelector(".qs-row-frecipient");
        if (row) row.style.display = fEnc.checked ? "block" : "none";
      };
      const fTs = wrap.querySelector(".qs-f-ts");
      const fProof = wrap.querySelector(".qs-f-proof");
      const syncTs = () => {
        const showProof = fTs.checked && !fEnc.checked;
        wrap.querySelector(".qs-row-fproof").style.display = showProof ? "flex" : "none";
        if (!showProof) fProof.checked = false;
      };
      fTs.addEventListener("change", () => {
        if (fTs.checked) fSign.checked = true;
        syncTs();
      });
      fSign.addEventListener("change", () => {
        if (!fSign.checked) fTs.checked = false;
        syncTs();
      });
      fEnc.addEventListener("change", () => {
        syncFileMode();
        syncTs();
      });
      syncFileMode();
      syncTs();
      wrap.querySelector(".qs-f-apply").addEventListener("click", async () => {
        const statusEl = wrap.querySelector(".qs-f-status");
        statusEl.style.color = "#f87171";
        statusEl.textContent = "";
        const fileInput = wrap.querySelector(".qs-f-input");
        const file = fileInput.files && fileInput.files[0];
        if (!file) {
          statusEl.textContent = t("filePanelErrNoFile");
          return;
        }
        const stripOnly = !fEnc.checked && !fSign.checked;
        if (stripOnly && !wrap.querySelector(".qs-f-strip").checked) {
          statusEl.textContent = t("panelErrNoOp");
          return;
        }
        const recipientKeyIds = fEnc.checked ? Array.from(wrap.querySelectorAll(".qs-f-recipient-cb:checked")).map((cb) => cb.value) : [];
        if (fEnc.checked && recipientKeyIds.length === 0) {
          statusEl.textContent = t("filePanelErrNoRecipient");
          return;
        }
        const applyBtn = wrap.querySelector(".qs-f-apply");
        const originalLabel = applyBtn.textContent;
        applyBtn.textContent = t("filePanelApplying");
        applyBtn.setAttribute("disabled", "true");
        try {
          const signerKeyId = wrap.querySelector(".qs-identity")?.value;
          const originalBytes = await readFileBytes(file);
          const stripOn = wrap.querySelector(".qs-f-strip").checked;
          const tsOn = fTs.checked && fSign.checked;
          const proofOnly = tsOn && !fEnc.checked && fProof.checked;
          const cleaned = stripOn && !proofOnly ? stripMeta(originalBytes) : { bytes: originalBytes, removed: 0, supported: true };
          let envelope = { name: file.name, mime: file.type || "application/octet-stream", dataB64: bytesToB64(cleaned.bytes) };
          let tsIso = null;
          if (tsOn) {
            const h = await send({ type: "hash-sha256", dataB64: envelope.dataB64 });
            if (!h.ok || !h.data) throw new Error(h.error || "SHA-256");
            tsIso = (/* @__PURE__ */ new Date()).toISOString();
            envelope = proofOnly ? { qsealTs: 1, name: file.name, mime: envelope.mime, size: cleaned.bytes.length, sha256: h.data.hex, ts: tsIso } : { ...envelope, ts: tsIso, sha256: h.data.hex };
          }
          const plaintext = JSON.stringify(envelope);
          let blob;
          let outName;
          if (stripOnly) {
            blob = new Blob([cleaned.bytes], { type: file.type || "application/octet-stream" });
            outName = file.name.replace(/(\.[^.]+)?$/, (ext) => `.clean${ext || ""}`);
          } else {
            let result;
            if (!fEnc.checked) {
              result = await send({ type: "sign-plain", plaintext, signerKeyId, stealthMode: false });
            } else {
              result = await send({ type: "encrypt", plaintext, recipientKeyIds, sign: fSign.checked, signerKeyId });
            }
            if (!result.ok || !result.data) throw new Error(result.error || "?");
            blob = new Blob([result.data.block], { type: "text/plain" });
            outName = proofOnly ? `${file.name}.qseal-ts.txt` : `${file.name}.qseal.txt`;
          }
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = outName;
          a.style.display = "none";
          document.documentElement.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1e4);
          statusEl.style.color = "#4ade80";
          statusEl.textContent = `${outName} \u2713${cleaned.supported && cleaned.removed ? ` \u2014 ${t("filePanelStripped", { n: cleaned.removed })}` : ""}${tsIso ? ` \u2014 ${t("filePanelTimestamped", { date: new Date(tsIso).toLocaleString() })}` : ""}`;
        } catch (e) {
          statusEl.style.color = "#f87171";
          statusEl.textContent = t("filePanelErrGeneric", { error: e?.message ?? String(e) });
        } finally {
          applyBtn.textContent = originalLabel;
          applyBtn.removeAttribute("disabled");
        }
      });
      const getCheckedRecipients = () => Array.from(wrap.querySelectorAll(".qs-recipient-cb:checked")).map((cb) => cb.value);
      wrap.querySelector(".qs-addkey-btn").addEventListener("click", async () => {
        const input = wrap.querySelector(".qs-addkey-input");
        const status = wrap.querySelector(".qs-addkey-status");
        const raw = input.value.trim();
        if (!raw) return;
        status.style.color = "#9aa0a6";
        status.textContent = "\u2026";
        let addedKeyId = null;
        const viaBlock = await send({ type: "auto-detect-public-key", raw, host });
        if (viaBlock.ok && viaBlock.data) addedKeyId = viaBlock.data.keyId;
        if (!addedKeyId) {
          const viaStealth = await send({ type: "detect-stealth-text", text: raw, host });
          if (viaStealth.ok && viaStealth.data) addedKeyId = viaStealth.data.keyId;
        }
        if (!addedKeyId) {
          status.style.color = "#f87171";
          status.textContent = t("toolbarAddKeyErr");
          return;
        }
        status.style.color = "#4ade80";
        status.textContent = t("toolbarAddKeyOk");
        input.value = "";
        const recipientList = wrap.querySelector(".qs-recipient-list");
        if (recipientList && !recipientList.querySelector(`input[value="${addedKeyId}"]`)) {
          const label = document.createElement("label");
          label.className = "qs-recipient-item";
          label.innerHTML = `<input type="checkbox" class="qs-recipient-cb" value="${addedKeyId}" checked /><span class="qs-recipient-name">${escapeHtml2(t("toolbarNewRecipientLabel"))}</span>`;
          recipientList.appendChild(label);
        } else if (!recipientList) {
          const rowRecipient = document.createElement("div");
          rowRecipient.className = "qs-row qs-row-recipient";
          rowRecipient.innerHTML = `<div class="qs-label">${t("toolbarRecipient")}</div><div class="qs-recipient-list"><label class="qs-recipient-item"><input type="checkbox" class="qs-recipient-cb" value="${addedKeyId}" checked /><span class="qs-recipient-name">${escapeHtml2(t("toolbarNewRecipientLabel"))}</span></label></div>`;
          wrap.querySelector(".qs-row-addrecipient").insertAdjacentElement("beforebegin", rowRecipient);
          const noContactsMeta = wrap.querySelector(".qs-meta");
          if (noContactsMeta && noContactsMeta.textContent === t("toolbarNoContacts")) noContactsMeta.remove();
        }
      });
      wrap.querySelector(".qs-copykey").addEventListener("click", async () => {
        const idSel = wrap.querySelector(".qs-identity");
        const keyId = idSel?.value ?? summary.defaultIdentityKeyId;
        if (!keyId) return;
        const r = await send({ type: "export-identity-block", keyId });
        if (r.ok && r.data) {
          await navigator.clipboard.writeText(r.data.block);
          const errEl = wrap.querySelector(".qs-error");
          errEl.style.color = "#4ade80";
          errEl.textContent = t("toolbarCopyKeyOk");
        }
      });
      let applying = false;
      wrap.querySelector(".qs-apply").addEventListener("click", async () => {
        if (applying) return;
        const errEl = wrap.querySelector(".qs-error");
        errEl.style.color = "#f87171";
        errEl.textContent = "";
        if (!mode) {
          errEl.textContent = t("panelErrNoOp");
          return;
        }
        const plaintext = readValue(field);
        if (!plaintext.trim()) {
          errEl.textContent = t("toolbarErrEmpty");
          return;
        }
        const idSel = wrap.querySelector(".qs-identity");
        const signerKeyId = idSel?.value;
        applying = true;
        const applyBtn = wrap.querySelector(".qs-apply");
        const originalLabel = applyBtn.textContent;
        applyBtn.textContent = t("toolbarApplying");
        applyBtn.setAttribute("disabled", "true");
        setFieldBusy(field, true);
        try {
          let result;
          if (mode === "sign") {
            const recipientKeyIds = getCheckedRecipients();
            if (recipientKeyIds.length === 1) {
              const hasSession = await send({ type: "has-session", recipientKeyId: recipientKeyIds[0] });
              if (hasSession.ok && hasSession.data?.hasSession) {
                result = await send({ type: "sign-session", recipientKeyId: recipientKeyIds[0], plaintext });
              }
            }
            if (!result) {
              const visibleSigCb = wrap.querySelector(".qs-visiblesig-cb");
              const stealthMode = !(visibleSigCb && visibleSigCb.checked);
              result = await send({ type: "sign-plain", plaintext, signerKeyId, stealthMode });
            }
          } else {
            const recipientKeyIds = getCheckedRecipients();
            if (recipientKeyIds.length === 0) {
              errEl.textContent = t("toolbarErrNoRecipient");
              return;
            }
            if (recipientKeyIds.length === 1) {
              const hasSession = await send({ type: "has-session", recipientKeyId: recipientKeyIds[0] });
              if (hasSession.ok && hasSession.data?.hasSession) {
                result = await send({ type: "encrypt-session", recipientKeyId: recipientKeyIds[0], plaintext });
              }
            }
            if (!result) {
              result = await send({
                type: "encrypt",
                plaintext,
                recipientKeyIds,
                sign: mode === "both",
                signerKeyId
              });
            }
            if (result.ok) await send({ type: "set-default-recipients-for-host", host, keyIds: recipientKeyIds });
          }
          if (!result.ok || !result.data) {
            errEl.textContent = result.error || t("toolbarErrUnknown");
            return;
          }
          const maxLen = field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement ? field.maxLength : -1;
          if (maxLen != null && maxLen > 0 && result.data.block.length > maxLen) {
            try {
              await navigator.clipboard.writeText(result.data.block);
            } catch {
            }
            errEl.style.color = "#f87171";
            errEl.textContent = t("toolbarErrTooLong", { len: result.data.block.length, max: maxLen });
            return;
          }
          const wrote = await writeValue(field, result.data.block);
          if (!wrote) {
            try {
              await navigator.clipboard.writeText(result.data.block);
            } catch {
            }
            errEl.style.color = "#f87171";
            errEl.textContent = t("toolbarWriteFailedCopied");
            return;
          }
          close();
        } finally {
          applying = false;
          setFieldBusy(field, false);
          if (document.body.contains(applyBtn)) {
            applyBtn.textContent = originalLabel;
            applyBtn.removeAttribute("disabled");
          }
        }
      });
    });
  }
  function escapeHtml2(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }

  // src/content/content.ts
  async function boot() {
    try {
      await initI18n();
      await initTheme("page");
      startObserving();
      initToolbar();
      initFileInputs();
      void send({ type: "ensure-ephemeral-identity", host: location.hostname });
    } catch (e) {
      console.error("[QSeal] boot error:", e);
      startObserving();
      initToolbar();
      initFileInputs();
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      void boot();
    }, { once: true });
  } else {
    void boot();
  }
})();
