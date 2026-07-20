(function () {
    "use strict";

    var key = "reflex360-demo-role";
    var supervisionKey = "reflex360-supervision-context";

    function getRole() {
        try { return window.sessionStorage.getItem(key) || "visitador"; } catch (error) { return "visitador"; }
    }

    function setRole(role) {
        try { window.sessionStorage.setItem(key, role); } catch (error) { /* La demo funciona sin storage. */ }
    }

    function reset() {
        try { window.sessionStorage.removeItem(key); } catch (error) { /* La demo funciona sin storage. */ }
        clearSupervisionContext();
        if (window.ReflexMockData) { window.ReflexMockData.reset(); }
    }

    function exitDemo() {
        try { window.sessionStorage.removeItem(key); } catch (error) { /* La demo funciona sin storage. */ }
        clearSupervisionContext();
    }

    function getSupervisionContext() {
        try { return window.sessionStorage.getItem(supervisionKey); } catch (error) { return null; }
    }

    function setSupervisionContext(visitadorId) {
        try { window.sessionStorage.setItem(supervisionKey, visitadorId); } catch (error) { /* La demo funciona sin storage. */ }
    }

    function clearSupervisionContext() {
        try { window.sessionStorage.removeItem(supervisionKey); } catch (error) { /* La demo funciona sin storage. */ }
    }

    window.ReflexSession = { getRole: getRole, setRole: setRole, reset: reset, exitDemo: exitDemo, getSupervisionContext: getSupervisionContext, setSupervisionContext: setSupervisionContext, clearSupervisionContext: clearSupervisionContext };
}());
