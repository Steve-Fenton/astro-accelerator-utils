import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { Given, When, Then, After } from '@cucumber/cucumber';
import { Accelerator } from '../../index.mjs';

Given('I have a {int} second cache', function (seconds) {
    const site = { cacheMaxAge: seconds };
    const accelerator = new Accelerator(site);
    this.cache = accelerator.cache;
    this.calls = 0;
    this.func = () => {
        this.calls++;
        return this.calls;
    };
});

Given('I have another {int} second cache', function (seconds) {
    const site = { cacheMaxAge: seconds };
    const accelerator = new Accelerator(site);
    this.otherCache = accelerator.cache;
});

When('I cache an item called {string}', function (key) {
    this.cache.get(key, this.func);
});

When('I retrieve an item called {string}', function (key) {
    this.result = this.cache.get(key, this.func);
});

When('I retrieve an item called {string} from the other cache', function (key) {
    this.result = this.otherCache.get(key, this.func);
});

When('I clear the cache', function () {
    this.cache.clear();
});

Then('the cached item should be retrieved', function () {
    assert.strictEqual(this.result, 1);
});

Then('the item called {string} should be null', function (key) {
    assert.strictEqual(this.cache.getItem(key), null);
});

Then('the function should be called only once', function () {
    assert.strictEqual(this.calls, 1);
});

Then('the function should be called {int} times', function (count) {
    assert.strictEqual(this.calls, count);
});

When('I cache a falsy value called {string} twice', function (key) {
    this.falsyCalls = 0;
    const falsy = () => {
        this.falsyCalls++;
        return 0;
    };
    this.cache.get(key, falsy);
    this.result = this.cache.get(key, falsy);
});

Then('the falsy function should be called only once', function () {
    assert.strictEqual(this.result, 0);
    assert.strictEqual(this.falsyCalls, 1);
});

Given('there is a leftover cache file for {string}', function (key) {
    const folder = path.join(process.cwd(), '.cache');
    fs.mkdirSync(folder, { recursive: true });
    this.leftoverFile = path.join(folder, key + '.json');
    fs.writeFileSync(this.leftoverFile, JSON.stringify('stale value from disk'));
});

After(function () {
    if (this.leftoverFile) {
        fs.rmSync(this.leftoverFile, { force: true });
    }
});
