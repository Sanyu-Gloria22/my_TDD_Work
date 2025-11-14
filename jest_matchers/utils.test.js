const utils = require("./utils")

// EXACT EQUALITY                        
test("sum(2,2) should be 4", () => {
  expect(utils.sum(2,2)).toBe(4);
});

test("sum(2,2) should fail if expecting 5", () => {
  expect(utils.sum(2, 2)).toBe(5);
})

// toEqual
test("createUser return the correct object", () => {
  const user = utils.createUser("Gloria", 30);
  expect(user).toEqual({
    name: "Gloria",
    age: 30,
    createdAt: user.createdAt,
  });
});

test("should fail if name does not match", () => {
  const user = utils.createUser("Gloria", 30);
  expect(user).toEqual({
    name: "Job",
    age: 30,
    createdAt: user.createdAt,
  });
});

// toStrictEqual
test("toStrictEqual detects extra undefined property", () =>{
  expect({ a: 1}).toStrictEqual({ a: 1});
});

test("toSrictEqual fails when undefined property exists", () => {
  expect({ a: 1, b: undefined }).toStrictEqual({ a: 1});
});


// NEGATION (not)
test("sum(1, 1 should not be 3", () => {
  expect(utils.sum(1, 1)).not.toBe(3);
});

test("user name should not match wrong regix", () => {
  const user = utils.createUser("Gloria", 30);
  expect(user.name).not.toMatch(/Job/);
});

// TRUTHINESS MATCHERS
test("findInArray return truthy when value exists", () => {
  expect(utils.findInArray([1, 2, 3], 5)).toBeFalsy();
});

test("findInArray returns falsy when value missing", () => {
  expect(utils.findInArray([1, 2, 3], 5)).toBeFalsy();
});

test("null test", () => {
  const value = null;
  expect(value).toBeNull();
});

test("undefined test", () => {
  let result;
  expect(result).toBeUndefined();
});

test('defined test', () => {
  const user = utils.createUser('Gloria', 25);
  expect(user.name).toBeDefined();
});

// NUMBER MATCHERS
test('sum(2,3) greater than 4', () => {
  expect(utils.sum(2, 3)).toBeGreaterThan(4);
});

test('approximateDivision(10,2) less than or equal to 5', () => {
  expect(utils.approximateDivision(10, 2)).toBeLessThanOrEqual(5);
});

test('approximateDivision(0.3, 0.1) close to 3', () => {
  expect(utils.approximateDivision(0.3, 0.1)).toBeCloseTo(3);
});

// STRING MATCHERS
test('name matches pattern', () => {
  const user = utils.createUser('Glora', 30);
  expect(user.name).toMatch(/Gloria/);
});

test('string not matching', () => {
  const user = utils.createUser('Gloria', 30);
  expect(user.name).not.toMatch(/Job/);
});


// ARRAYS / ITERABLES
test('array contains a value', () => {
  const users = ['Gloria', 'Job', 'Carol'];
  expect(users).toContain('Gloria');
});

test('array does not contain a value', () => {
  const users = ['Gloria', 'Job', 'Carol'];
  expect(users).not.toContain('Livan');
});

test('Set contains value', () => {
  const set = new Set([1, 2, 3]);
  expect(set).toContain(2);
});

// EXCEPTIONS
test('parseJSON throws error when no string provided', () => {
  expect(() => utils.parseJSON()).toThrow('No JSON string provided');
});

test('parseJSON throws for invalid JSON', () => {
  expect(() => utils.parseJSON('invalid')).toThrow();
});

test('parseJSON does not throw for valid JSON', () => {
  expect(() => utils.parseJSON('{"name":"Gloria"}')).not.toThrow();
});



