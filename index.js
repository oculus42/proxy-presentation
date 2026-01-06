console.log('🔮 JavaScript Proxies - Code Examples\n');

// ========================================
// DEMO 1: Basic Get Trap - Logging Property Access
// ========================================
console.log('=== DEMO 1: Basic Get Trap ===');
const user = {
  name: 'Alice',
  age: 25
};

const handler1 = {
  get(target, property) {
    console.log(`Accessing property: ${property}`);
    return property in target ? target[property] : 'Property not found';
  }
};

const proxyUser = new Proxy(user, handler1);
console.log(proxyUser.name);    // Logs access, returns 'Alice'
console.log(proxyUser.email);   // Returns 'Property not found'
console.log(proxyUser.age);     // Logs access, returns 25
console.log('\n');

// ========================================
// DEMO 2: Validation with Set Trap
// ========================================
console.log('=== DEMO 2: Validation with Set Trap ===');
const user2 = { name: 'Alice', age: 25 };

const handler2 = {
  set(target, property, value) {
    if (property === 'age') {
      if (typeof value !== 'number' || value < 0) {
        console.log(`❌ Error: Age must be a positive number (tried to set ${value})`);
        return false;
      }
    }
    target[property] = value;
    console.log(`✅ Successfully set ${property} = ${value}`);
    return true;
  }
};

const proxyUser2 = new Proxy(user2, handler2);
proxyUser2.age = 30;   // Works fine
proxyUser2.age = -5;   // Validation fails
proxyUser2.name = 'Bob'; // Works fine
console.log('\n');

// ========================================
// DEMO 3: Python-Style Negative Array Indexing
// ========================================
console.log('=== DEMO 3: Negative Array Indexing ===');
const negativeArray = (array) => {
  return new Proxy(array, {
    get(target, property) {
      const index = Number(property);
      if (Number.isInteger(index) && index < 0) {
        return target[target.length + index];
      }
      return target[property];
    }
  });
};

const arr = negativeArray([1, 2, 3, 4, 5]);
console.log('Array: [1, 2, 3, 4, 5]');
console.log(`arr[-1] = ${arr[-1]}`);  // 5
console.log(`arr[-2] = ${arr[-2]}`);  // 4
console.log(`arr[-5] = ${arr[-5]}`);  // 1
console.log(`arr[0] = ${arr[0]}`);    // 1
console.log('\n');

// ========================================
// DEMO 4: Function Profiling (Performance Measurement)
// ========================================
console.log('=== DEMO 4: Function Profiling ===');
function createProfiledFunction(fn, name) {
  return new Proxy(fn, {
    apply(target, thisArg, argumentsList) {
      const start = performance.now();
      const result = target.apply(thisArg, argumentsList);
      const end = performance.now();
      console.log(`⏱️  ${name} took ${(end - start).toFixed(2)}ms`);
      return result;
    }
  });
}

const slowFunction = createProfiledFunction(() => {
  let sum = 0;
  for (let i = 0; i < 1000000; i++) sum += i;
  return sum;
}, 'slowFunction');

console.log(`Result: ${slowFunction()}`);

const fastFunction = createProfiledFunction(() => {
  return 42;
}, 'fastFunction');

console.log(`Result: ${fastFunction()}`);
console.log('\n');

// ========================================
// DEMO 5: Private Properties
// ========================================
console.log('=== DEMO 5: Private Properties ===');
function createSecureObject(target) {
  return new Proxy(target, {
    get(target, property) {
      if (typeof property === 'string' && property.startsWith('_')) {
        console.log(`❌ Error: Cannot access private property: ${property}`);
        return undefined;
      }
      return target[property];
    },
    set(target, property, value) {
      if (typeof property === 'string' && property.startsWith('_')) {
        console.log(`❌ Error: Cannot set private property: ${property}`);
        return false;
      }
      target[property] = value;
      console.log(`✅ Set ${property} = ${value}`);
      return true;
    }
  });
}

const secureObj = createSecureObject({ name: 'Alice', _secret: '123' });
console.log(`secureObj.name = ${secureObj.name}`);     // Works
console.log(`secureObj._secret = ${secureObj._secret}`); // Error
secureObj.age = 25;        // Works
secureObj._password = 'test'; // Error
console.log('\n');

// ========================================
// DEMO 6: Simple Reactive System (Data Binding)
// ========================================
console.log('=== DEMO 6: Simple Reactive System ===');
function reactive(target, callback) {
  return new Proxy(target, {
    set(target, property, value) {
      const oldValue = target[property];
      target[property] = value;
      callback(property, oldValue, value);
      return true;
    }
  });
}

const state = reactive({ count: 0, name: '' }, (prop, oldVal, newVal) => {
  console.log(`🔄 ${prop} changed: ${oldVal} → ${newVal}`);
});

state.count = 1;  // Logs: "count changed: 0 → 1"
state.count = 5;  // Logs: "count changed: 1 → 5"
state.name = 'Alice'; // Logs: "name changed:  → Alice"
console.log('\n');

// ========================================
// DEMO 7: Using Reflect API with Proxy
// ========================================
console.log('=== DEMO 7: Using Reflect API ===');
const user3 = { name: 'Charlie', age: 30 };

const handler7 = {
  get(target, property, receiver) {
    console.log(`Getting ${property}`);
    return Reflect.get(target, property, receiver);
  },
  set(target, property, value, receiver) {
    console.log(`Setting ${property} to ${value}`);
    return Reflect.set(target, property, value, receiver);
  }
};

const proxyUser3 = new Proxy(user3, handler7);
console.log(proxyUser3.name);
proxyUser3.age = 31;
console.log('\n');

// ========================================
// DEMO 8: 'has' Trap - Intercepting 'in' Operator
// ========================================
console.log('=== DEMO 8: Has Trap (in operator) ===');
const obj = { name: 'Dave', _secret: 'hidden' };

const handler8 = {
  has(target, property) {
    if (typeof property === 'string' && property.startsWith('_')) {
      console.log(`⚠️  Hiding private property: ${property}`);
      return false;
    }
    return property in target;
  }
};

const proxyObj = new Proxy(obj, handler8);
console.log(`'name' in proxyObj: ${'name' in proxyObj}`);       // true
console.log(`'_secret' in proxyObj: ${'_secret' in proxyObj}`); // false (hidden)
console.log('\n');

// ========================================
// DEMO 9: Revocable Proxy
// ========================================
console.log('=== DEMO 9: Revocable Proxy ===');
const { proxy: revocableProxy, revoke } = Proxy.revocable({ name: 'Eve' }, {
  get(target, property) {
    console.log(`Accessing ${property}`);
    return target[property];
  }
});

console.log(revocableProxy.name);  // Works: "Eve"
revoke();                          // Revoke the proxy

try {
  console.log(revocableProxy.name);  // Throws TypeError
} catch (error) {
  console.log(`❌ Error after revocation: ${error.message}`);
}
console.log('\n');

// ========================================
// DEMO 10: Advanced - Observable Pattern
// ========================================
console.log('=== DEMO 10: Observable Pattern ===');
function createObservable(target) {
  const subscribers = new Map();

  const proxy = new Proxy(target, {
    set(target, property, value) {
      const oldValue = target[property];
      target[property] = value;

      // Notify subscribers
      if (subscribers.has(property)) {
        subscribers.get(property).forEach(callback => {
          callback(value, oldValue);
        });
      }

      return true;
    }
  });

  proxy.subscribe = (property, callback) => {
    if (!subscribers.has(property)) {
      subscribers.set(property, []);
    }
    subscribers.get(property).push(callback);
  };

  return proxy;
}

const observable = createObservable({ temperature: 20 });

observable.subscribe('temperature', (newVal, oldVal) => {
  console.log(`🌡️  Temperature changed from ${oldVal}°C to ${newVal}°C`);
});

observable.temperature = 25;
observable.temperature = 30;
console.log('\n');

console.log('✨ All demos completed!');

