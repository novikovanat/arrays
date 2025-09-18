// 1. Create a function called `customFilterUnique` that takes an array and a callback function as arguments.
//  The `customFilterUnique` function should filter the array using the callback function to determine uniqueness.
// The resulting array should contain only unique elements based on the callback's logic.
// 2. Use the `customFilterUnique` function to filter an array of objects based on a specific property and return only unique objects.

export default function (array, fn) {
  const seen = new Set();
  return array.filter((item) => {
    const key = fn(item);
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

// Example: Filter unique objects by 'id' property
const data = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 1, name: 'Alice' },
  { id: 3, name: 'Charlie' },
  { id: 2, name: 'Bob' },
];

const uniqueById = customFilterUnique(data, (item) => item.id);
console.log(uniqueById);
// Output: [ { id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }, { id: 3, name: 'Charlie' } ]
