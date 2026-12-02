Feature: Posts
    The Posts class retrieves and filters markdown posts from the site.

Scenario: all returns all posts
    Given I have a posts instance with mock data
    When I get all posts
    Then I should have 3 posts

Scenario: all caches results
    Given I have a posts instance with mock data
    When I get all posts multiple times
    Then the data should only be fetched once

Scenario: all returns independent copies
    Given I have a posts instance with mock data
    When I splice a post from the first all posts result
    Then the second all posts result should still have 3 posts

Scenario: root returns top-level posts when no subfolder specified
    Given I have posts at different depths
    When I get root posts without a subfolder
    Then I should have 1 post at depth 1

Scenario: root returns posts in specified subfolder
    Given I have posts in different subfolders
    When I get root posts for the "blog" subfolder
    Then I should have 2 posts from the blog area

Scenario: root handles missing url with fallback
    Given I have posts with missing urls
    When I get root posts without a subfolder
    Then I should handle the missing urls gracefully

Scenario: root handles empty subfolder parameter
    Given I have posts at different depths
    When I get root posts with empty subfolder
    Then I should have 1 post at depth 1

Scenario: posts uses default fetchAll when not provided
    Given I have a posts instance without custom fetchAll
    Then the posts instance should be initialized

Scenario: filtered returns posts matching the predicate
    Given I have a posts instance with mock data
    When I get filtered posts excluding "Page 2"
    Then I should have 2 filtered posts

Scenario: filtered memoizes results for the same predicate
    Given I have a posts instance with mock data
    When I get filtered posts with a counting predicate multiple times
    Then the counting predicate should run once per post

Scenario: filtered returns independent copies
    Given I have a posts instance with mock data
    When I splice a post from the first filtered result
    Then the second filtered result should still have 3 posts

Scenario: filtered refreshes when the posts cache is cleared
    Given I have a posts instance with mock data
    When I get filtered posts, add a post, and clear the cache
    Then the refreshed filtered result should have 4 posts
