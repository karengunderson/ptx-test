var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "sec-truth-tables",
  "level": "1",
  "url": "sec-truth-tables.html",
  "type": "Section",
  "number": "1.1",
  "title": "Truth Tables",
  "body": " Truth Tables  Truth tables are a mathematical table used in logic—specifically in connection with Boolean algebra, boolean functions, and propositional calculus.  Set and . The truth table for is:   Truth table for                      0  0  1  1  1  1  1  1    0  1  1  0  1  1  1  1    1  0  0  1  1  0  0  1    1  1  0  0  0  1  0  1     "
},
{
  "id": "sec-truth-tables-4",
  "level": "2",
  "url": "sec-truth-tables.html#sec-truth-tables-4",
  "type": "Table",
  "number": "1.1.1",
  "title": "Truth table for <span class=\"process-math\">\\(w\\)<\/span>",
  "body": " Truth table for                      0  0  1  1  1  1  1  1    0  1  1  0  1  1  1  1    1  0  0  1  1  0  0  1    1  1  0  0  0  1  0  1    "
},
{
  "id": "exercises-truth-tables",
  "level": "1",
  "url": "exercises-truth-tables.html",
  "type": "Exercises",
  "number": "1.2",
  "title": "Exercises",
  "body": " Exercises   Construct a truth table for the expression .     Construct a truth table for the expression .     Truth table for               0  0  1  0  1    0  1  1  1  0    1  0  0  0  1    1  1  1  1  1     Since not all the truth values in are true, is not a tautology. Since they are not all false, it is not a contradiction. It is neither.    "
},
{
  "id": "ex-1",
  "level": "2",
  "url": "exercises-truth-tables.html#ex-1",
  "type": "Exercise",
  "number": "1.2.1",
  "title": "",
  "body": " Construct a truth table for the expression .  "
},
{
  "id": "ex-2",
  "level": "2",
  "url": "exercises-truth-tables.html#ex-2",
  "type": "Exercise",
  "number": "1.2.2",
  "title": "",
  "body": "  Construct a truth table for the expression .     Truth table for               0  0  1  0  1    0  1  1  1  0    1  0  0  0  1    1  1  1  1  1     Since not all the truth values in are true, is not a tautology. Since they are not all false, it is not a contradiction. It is neither.   "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
