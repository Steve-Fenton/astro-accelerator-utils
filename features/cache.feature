Feature: Cache
    The cache feature wraps a function that stores the result
    and uses the result in further calls, rather than calling
    the function again - until the cache expires.

Scenario: Standard cache use
    Given I have a 10 second cache
    And I cache an item called "standard-item"
    When I retrieve an item called "standard-item"
    Then the cached item should be retrieved
    And the function should be called only once

Scenario: Clear cache
    Given I have a 10 second cache
    When I cache an item called "clearable-item"
    And I clear the cache
    Then the item called "clearable-item" should be null

Scenario: In-memory cache is shared across cache instances
    Given I have a 10 second cache
    And I cache an item called "shared-item"
    And I have another 10 second cache
    When I retrieve an item called "shared-item" from the other cache
    Then the cached item should be retrieved
    And the function should be called only once

Scenario: Expired items are fetched again
    Given I have a 0 second cache
    And I cache an item called "expiring-item"
    When I retrieve an item called "expiring-item"
    Then the function should be called 2 times

Scenario: Expired items are not returned by getItem
    Given I have a 0 second cache
    When I cache an item called "expired-item"
    Then the item called "expired-item" should be null

Scenario: Falsy values are cached
    Given I have a 10 second cache
    When I cache a falsy value called "falsy-item" twice
    Then the falsy function should be called only once

Scenario: Leftover cache files from earlier versions are ignored
    Given there is a leftover cache file for "leftover-item"
    And I have a 10 second cache
    When I retrieve an item called "leftover-item"
    Then the cached item should be retrieved
    And the function should be called only once
