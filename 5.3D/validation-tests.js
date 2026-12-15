/**
 * SIT725 – 5.3D Validation Tests (MANDATORY TEMPLATE)
 *
 * HOW TO RUN: (Node.js 18+ is required)
 *   1. Start MongoDB
 *   2. Start your server (npm start)
 *   3. node validation-tests.js
 *
 * DO NOT MODIFY:
 *   - Output format (TEST|, SUMMARY|, COVERAGE|)
 *   - test() function signature
 *   - Exit behaviour
 *   - coverageTracker object
 *   - Logging structure
 *
 * YOU MUST:
 *   - Modify makeValidBook() to satisfy your schema rules
 *   - Add sufficient tests to meet coverage requirements
 */

const BASE_URL = process.env.BASE_URL || "http://localhost:3004";
const API_BASE = "/api/books";

// =============================
// INTERNAL STATE (DO NOT MODIFY)
// =============================

const results = [];

const coverageTracker = {
  CREATE_FAIL: 0,
  UPDATE_FAIL: 0,
  TYPE: 0,
  REQUIRED: 0,
  BOUNDARY: 0,
  LENGTH: 0,
  TEMPORAL: 0,
  UNKNOWN_CREATE: 0,
  UNKNOWN_UPDATE: 0,
  IMMUTABLE: 0,
};

// =============================
// OUTPUTS FORMAT (DO NOT MODIFY)
// =============================

function logHeader(uniqueId) {
  console.log("SIT725_VALIDATION_TESTS");
  console.log(`BASE_URL=${BASE_URL}`);
  console.log(`API_BASE=${API_BASE}`);
  console.log(`INFO|Generated uniqueId=${uniqueId}`);
}

function logResult(r) {
  console.log(
    `TEST|${r.id}|${r.name}|${r.method}|${r.path}|expected=${r.expected}|actual=${r.actual}|pass=${r.pass ? "Y" : "N"}`
  );
}

function logSummary() {
  const failed = results.filter(r => !r.pass).length;
  console.log(
    `SUMMARY|pass=${failed === 0 ? "Y" : "N"}|failed=${failed}|total=${results.length}`
  );
  return failed === 0;
}

function logCoverage() {
  console.log(
    `COVERAGE|CREATE_FAIL=${coverageTracker.CREATE_FAIL}` +
    `|UPDATE_FAIL=${coverageTracker.UPDATE_FAIL}` +
    `|TYPE=${coverageTracker.TYPE}` +
    `|REQUIRED=${coverageTracker.REQUIRED}` +
    `|BOUNDARY=${coverageTracker.BOUNDARY}` +
    `|LENGTH=${coverageTracker.LENGTH}` +
    `|TEMPORAL=${coverageTracker.TEMPORAL}` +
    `|UNKNOWN_CREATE=${coverageTracker.UNKNOWN_CREATE}` +
    `|UNKNOWN_UPDATE=${coverageTracker.UNKNOWN_UPDATE}` +
    `|IMMUTABLE=${coverageTracker.IMMUTABLE}`
  );
}

// =============================
// HTTP HELPER
// =============================

async function http(method, path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  return { status: res.status, text };
}

// =============================
// TEST REGISTRATION FUNCTION
// =============================

async function test({ id, name, method, path, expected, body, tags }) {

  const { status } = await http(method, path, body);
  const pass = status === expected;

  const result = { id, name, method, path, expected, actual: status, pass };
  results.push(result);
  logResult(result);

  // treat missing or invalid tags as []
  const safeTags = Array.isArray(tags) ? tags : [];

  safeTags.forEach(tag => {
    if (Object.prototype.hasOwnProperty.call(coverageTracker, tag)) {
      coverageTracker[tag]++;
    }
  });
}

// =============================
// STUDENT MUST MODIFY THESE
// =============================

function makeValidBook(id) {
  return {
    id,
    title: "Valid Title",
    author: "Valid Author",
    year: 2020,
    genre: "Other",
    summary: "Valid summary text that satisfies your rules.",
    price: "9.99"
  };
}

function makeValidUpdate() {
  return {
    title: "Updated Title",
    author: "Updated Author",
    year: 2021,
    genre: "Other",
    summary: "Updated summary text.",
    price: "10.50"
  };
}

// =============================
// REQUIRED BASE TESTS (DO NOT REMOVE)
// =============================

async function run() {

  const uniqueId = `b${Date.now()}`;
  logHeader(uniqueId);

  const createPath = API_BASE;
  const updatePath = (id) => `${API_BASE}/${id}`;

  // ---- T01 Valid CREATE ----
  await test({
    id: "T01",
    name: "Valid create",
    method: "POST",
    path: createPath,
    expected: 201,
    body: makeValidBook(uniqueId),
    tags: []
  });

  // ---- T02 Duplicate ID ----
  await test({
    id: "T02",
    name: "Duplicate ID",
    method: "POST",
    path: createPath,
    expected: 409,
    body: makeValidBook(uniqueId),
    tags: ["CREATE_FAIL"]
  });

  // ---- T03 Immutable ID ----
  await test({
    id: "T03",
    name: "Immutable ID on update",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), id: "b999" },
    tags: ["UPDATE_FAIL", "IMMUTABLE"]
  });

  // ---- T04 Unknown field CREATE ----
  await test({
    id: "T04",
    name: "Unknown field CREATE",
    method: "POST",
    path: createPath,
    expected: 400,
    body: { ...makeValidBook(`b${Date.now() + 1}`), hack: true },
    tags: ["CREATE_FAIL", "UNKNOWN_CREATE"]
  });

  // ---- T05 Unknown field UPDATE ----
  await test({
    id: "T05",
    name: "Unknown field UPDATE",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), hack: true },
    tags: ["UPDATE_FAIL", "UNKNOWN_UPDATE"]
  });

  // ---- T06 Missing title on create ----
  const bookWithoutTitle = makeValidBook(uniqueId);
  delete bookWithoutTitle.title;

  await test({
    id: "T06",
    name: "Missing title on create",
    method: "POST",
    path: createPath,
    expected: 400,
    body: bookWithoutTitle,
    tags: ["CREATE_FAIL", "REQUIRED"]
  });

  // ---- T07 Non-numeric year on update ----
  await test({
    id: "T07",
    name: "Non-numeric year on update",
    method: "PUT",
    path: updatePath(uniqueId),
    expected: 400,
    body: { ...makeValidUpdate(), year: "not a year" },
    tags: ["UPDATE_FAIL", "TYPE"]
  });

  // ---- T08 Year below minimum on create ----
  await test({
  id: "T08",
  name: "Year below minimum on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: { ...makeValidBook(uniqueId), year: 0 },
  tags: ["CREATE_FAIL", "BOUNDARY"]
});

// ---- T09 Title exceeds 250 characters on update ----
await test({
  id: "T09",
  name: "Title exceeds 250 characters on update",
  method: "PUT",
  path: updatePath(uniqueId),
  expected: 400,
  body: { ...makeValidUpdate(), title: "A".repeat(251) },
  tags: ["UPDATE_FAIL", "LENGTH"]
});

// ---- T10 Future publication year on create ----
await test({
  id: "T10",
  name: "Future publication year on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: {
    ...makeValidBook(uniqueId),
    year: new Date().getFullYear() + 1
  },
  tags: ["CREATE_FAIL", "TEMPORAL"]
});

// ---- T11 Negative price on update ----
await test({
  id: "T11",
  name: "Negative price on update",
  method: "PUT",
  path: updatePath(uniqueId),
  expected: 400,
  body: { ...makeValidUpdate(), price: "-0.01" },
  tags: ["UPDATE_FAIL", "BOUNDARY"]
});

// ---- T12 Fractional publication year on update ----
await test({
  id: "T12",
  name: "Fractional publication year on update",
  method: "PUT",
  path: updatePath(uniqueId),
  expected: 400,
  body: { ...makeValidUpdate(), year: 2020.5 },
  tags: ["UPDATE_FAIL", "TYPE"]
});

// ---- T13 Author exceeds 150 characters on create ----
await test({
  id: "T13",
  name: "Author exceeds 150 characters on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: {
    ...makeValidBook(uniqueId),
    author: "A".repeat(151)
  },
  tags: ["CREATE_FAIL", "LENGTH"]
});

// ---- T14 Genre exceeds 80 characters on update ----
await test({
  id: "T14",
  name: "Genre exceeds 80 characters on update",
  method: "PUT",
  path: updatePath(uniqueId),
  expected: 400,
  body: { ...makeValidUpdate(), genre: "A".repeat(81) },
  tags: ["UPDATE_FAIL", "LENGTH"]
});

// ---- T15 Summary exceeds 3000 characters on create ----
await test({
  id: "T15",
  name: "Summary exceeds 3000 characters on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: {
    ...makeValidBook(uniqueId),
    summary: "A".repeat(3001)
  },
  tags: ["CREATE_FAIL", "LENGTH"]
});


// ---- T16 Whitespace only title on update ----
await test({
  id: "T16",
  name: "Whitespace only title on update",
  method: "PUT",
  path: updatePath(uniqueId),
  expected: 400,
  body: { ...makeValidUpdate(), title: "   " },
  tags: ["UPDATE_FAIL", "REQUIRED"]
});


// ---- T17 Missing ID on create ----
const bookWithoutId = makeValidBook(uniqueId);
delete bookWithoutId.id;

await test({
  id: "T17",
  name: "Missing ID on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: bookWithoutId,
  tags: ["CREATE_FAIL", "REQUIRED"]
});

// ---- T18 Missing author on create ----
const bookWithoutAuthor = makeValidBook(uniqueId);
delete bookWithoutAuthor.author;

await test({
  id: "T18",
  name: "Missing author on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: bookWithoutAuthor,
  tags: ["CREATE_FAIL", "REQUIRED"]
});

// ---- T19 Missing year on create ----
const bookWithoutYear = makeValidBook(uniqueId);
delete bookWithoutYear.year;

await test({
  id: "T19",
  name: "Missing year on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: bookWithoutYear,
  tags: ["CREATE_FAIL", "REQUIRED"]
});


// ---- T20 Missing genre on create ----
const bookWithoutGenre = makeValidBook(uniqueId);
delete bookWithoutGenre.genre;

await test({
  id: "T20",
  name: "Missing genre on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: bookWithoutGenre,
  tags: ["CREATE_FAIL", "REQUIRED"]
});


// ---- T21 Missing summary on create ----
const bookWithoutSummary = makeValidBook(uniqueId);
delete bookWithoutSummary.summary;

await test({
  id: "T21",
  name: "Missing summary on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: bookWithoutSummary,
  tags: ["CREATE_FAIL", "REQUIRED"]
});


// ---- T22 Missing price on create ----
const bookWithoutPrice = makeValidBook(uniqueId);
delete bookWithoutPrice.price;

await test({
  id: "T22",
  name: "Missing price on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: bookWithoutPrice,
  tags: ["CREATE_FAIL", "REQUIRED"]
});


// ---- T23 Update a book that does not exist ----
await test({
  id: "T23",
  name: "Update a book that does not exist",
  method: "PUT",
  path: updatePath(`${uniqueId}-${Date.now()}`),
  expected: 404,
  body: makeValidUpdate(),
  tags: ["UPDATE_FAIL"]
});

// ---- T24 Valid update ----
await test({
  id: "T24",
  name: "Valid update",
  method: "PUT",
  path: updatePath(uniqueId),
  expected: 200,
  body: makeValidUpdate(),
  tags: []
});

// ---- T25 Client supplied currency on create ----
await test({
  id: "T25",
  name: "Client supplied currency on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: {
    ...makeValidBook(`uniqueId-${Date.now()}`),
    currency: "USD"
  },
  tags: ["CREATE_FAIL", "UNKNOWN_CREATE"]
});

// ---- T26 Non-numeric price on update ----
await test({
  id: "T26",
  name: "Non-numeric price on update",
  method: "PUT",
  path: updatePath(uniqueId),
  expected: 400,
  body: { ...makeValidUpdate(), price: "free" },
  tags: ["UPDATE_FAIL", "TYPE"]
});

// ---- T27 Infinite price on create ----
await test({
  id: "T27",
  name: "Infinite price on create",
  method: "POST",
  path: createPath,
  expected: 400,
  body: {
    ...makeValidBook(`${uniqueId}-${Date.now()}`),
    price: "Infinity"
  },
  tags: ["CREATE_FAIL", "BOUNDARY"]
});


  // =====================================
  // STUDENTS MUST ADD ADDITIONAL TESTS
  // =====================================
  //
  // Add tests covering:
  // - REQUIRED
  // - TYPE
  // - BOUNDARY
  // - LENGTH
  // - TEMPORAL
  // - UPDATE_FAIL
  //
  // Each test must include appropriate tags.
  //

  const pass = logSummary();
  logCoverage();

  process.exit(pass ? 0 : 1);
}

run().catch(err => {
  console.error("ERROR", err);
  process.exit(2);
});
