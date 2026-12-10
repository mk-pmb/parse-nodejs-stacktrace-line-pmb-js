
<!--#echo json="package.json" key="name" underline="=" -->
parse-nodejs-stacktrace-line-pmb
================================
<!--/#echo -->

<!--#echo json="package.json" key="description" -->
Parse a node.js stack trace line.
<!--/#echo -->



API
---

This module exports one function:

### parseStackLine(line)

If `line` is false-y, returns an empty string.
Otherwise, returns an object that contains these properties:

* `name`: string, default: empty.
  Usually this is the function name as defined.
* `alias`: string, default: empty.
  Usually the function name at the call site, if different from `name`.
* `path`: string, default: empty.
* `lineno`: number, default: 0.
* `column`: number, default: 0.
* `unknown`: non-empty string, default: missing.
  This property is only added if a part of `line` could not be understood,
  and it will be set to that part.
  Downstream code should treat presence of this property as parser failure.



Usage
-----

see [test/basics.mjs](test/basics.mjs).



Known issues
------------

* Needs more/better tests and docs.





<!--#toc stop="scan" -->

&nbsp;


License
-------
<!--#echo json="package.json" key="license" -->
ISC
<!--/#echo -->
